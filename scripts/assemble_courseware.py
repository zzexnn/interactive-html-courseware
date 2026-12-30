#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Shared HTML courseware renderer. Both CLIs call assemble with a project directory."""

from __future__ import annotations

import argparse
from html import escape, unescape
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import hashlib
import base64
import glob
import io
import json
import mimetypes
import re
import sys
from pathlib import Path

ENGINE_API = 3
ENGINE_VERSION = "3.1.0"
FONT_RULES = {"floor":40, "body":44, "literary":56, "question-title":48, "slide-title":56, "cover":128}
FONT_ROLE_FALLBACKS = {
    "display": '"Source Han Serif SC", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif',
    "serif": '"Source Han Serif SC", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif',
    "kai": '"Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif',
    "sans": '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',
    "pinyin": '"Microsoft YaHei", "Segoe UI", "PingFang SC", sans-serif',
}
CRAFT_KEYS = {"grain", "frame", "progress_track", "sound"}
PROGRESS_TRACK_MODES = {"none", "line", "temp"}
SUBSET_BASE_CHARS = (
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    " !?.,:;+-*/=()[]{}<>%&'\"—…·《》“”‘’、，。！？；：（）【】"
    "āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜüêńňɡɑ"
)


def check_templates():
    tpl = Path(__file__).resolve().parents[1] / "templates"
    css = (tpl / "base_courseware.css").read_text(encoding="utf-8-sig")
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    for role, px in FONT_RULES.items():
        declarations = re.findall(rf"--fs-{role}\s*:\s*([^;}}]+)", css)
        if [re.sub(r"\s+", "", x) for x in declarations] != [f"calc({px}px*var(--scale))"]:
            raise ValueError(f"模板字号 --fs-{role} 应为 {px}px 随 --scale 缩放。请恢复配套模板。")
    # The release pins all template contents, ignoring BOM and platform line endings.
    for name, expected in TEMPLATE_DIGESTS.items():
        text = (tpl / name).read_text(encoding="utf-8-sig")
        if hashlib.sha256(text.encode("utf-8")).hexdigest() != expected:
            raise ValueError(f"模板 {name} 与 {ENGINE_VERSION} 不一致。请同步配套模板，定制放入工程 custom.css 或 custom.js。")


TEMPLATE_DIGESTS = {
    "classroom_tools.js": "c6cda5f2c6a313f60c3e2cc55a8c90461887056766ea908a0fafa7684ed92f4c",
    "atmosphere_engine.js": "c314c842c157201a6816256629c9f9a3bdad2fd9b166d7ef03a02cd158bf5583",
    "base_courseware.css": "229b504f4d7c4c6eff1d63e952fc1b5c55392a6284789cc808aa8291dda571f5",
    "deck_runtime.js": "64e22947dabc5597015809da970fbddfe2105bfce6f192fd600447fce565f512",
    "layout_check.html": "8348c9ed04f43a2a4b7ae680f58a67ab4ac9d45f6cfa763c0fe40bc0eb379bf7",
    "layout_check.js": "51cc48f03e4c665698309e7dae751694621b0cfc994566b45c4ccf37655c3bcf",
    "shell.html": "4c832352a187bbfbb103f6880721c4260b49c119d1d01760d3310fc87b713189"
}

VALID_THEMES = {
    "classical-jade",
    "classical-frost",
    "red-monument",
    "warm-realism",
    "stark-woodcut",
    "modern-editorial",
}

BANNED_QUESTION_PREFIXES = (
    "【破题设问】", "【阅读任务】", "【思辨议题】", "【课堂情境】", "【合作探究】", "【核心问题】",
    "追问：", "核心追问：", "问题一：", "问题二：", "问题三：", "任务一：", "任务二：",
    "课堂设问：", "设问：",
)

BANNED_META_EYEBROW_LABELS = ("设问", "课堂设问", "问题一", "问题二", "问题三")

IMG_EXTS = (".png", ".jpg", ".jpeg", ".webp")


def build_craft_attrs(manifest: dict) -> str:
    craft = manifest.get("craft")
    if craft is None:
        return ""
    if not isinstance(craft, dict):
        raise ValueError("manifest.craft 应为 JSON 对象")
    unknown = set(craft) - CRAFT_KEYS
    if unknown:
        raise ValueError("manifest.craft 含未支持的配置项：" + ", ".join(sorted(unknown)))
    parts: list[str] = []
    if craft.get("grain"):
        parts.append('data-grain="on"')
    if craft.get("frame"):
        parts.append('data-frame="on"')
    track = craft.get("progress_track", "none")
    if track not in PROGRESS_TRACK_MODES:
        raise ValueError("manifest.craft.progress_track 仅支持 none、line 或 temp")
    if track != "none":
        parts.append(f'data-progress-track="{track}"')
    if craft.get("sound"):
        parts.append('data-sound="on"')
    return (" " + " ".join(parts)) if parts else ""


def collect_used_chars(title: str, slides_html: str) -> str:
    stripped = re.sub(r"<(?:script|style)\b[\s\S]*?</(?:script|style)>", "", slides_html, flags=re.I)
    attr_texts = re.findall(r'data-(?:title|prompt|note)="([^"]*)"', stripped)
    body_text = re.sub(r"<[^>]+>", "", stripped)
    raw = "".join([SUBSET_BASE_CHARS, title, body_text, *attr_texts])
    return "".join(sorted(set(unescape(raw))))


def build_embedded_fonts_css(build_dir: Path, manifest: dict, used_chars: str) -> str:
    fonts = manifest.get("fonts")
    if not fonts:
        return ""
    if not isinstance(fonts, list):
        raise ValueError("manifest.fonts 应为字体配置数组")
    try:
        from fontTools.ttLib import TTFont  # type: ignore
        from fontTools.subset import Options, Subsetter  # type: ignore
    except ImportError:
        print("[WARN] 未安装 fonttools，跳过离线字体子集化，已回退至系统字体栈。", file=sys.stderr)
        return ""

    try:
        import brotli  # type: ignore  # noqa: F401
        has_woff2 = True
    except ImportError:
        has_woff2 = False

    rules: list[str] = []
    role_vars: dict[str, str] = {}
    for entry in fonts:
        if not isinstance(entry, dict):
            raise ValueError("manifest.fonts 的每一项须为 JSON 对象")
        family = str(entry.get("family") or "").strip()
        rel = str(entry.get("file") or "").strip()
        if not family or not rel:
            raise ValueError("manifest.fonts 的每一项须包含 family 与 file")
        if any(ch in family for ch in ('"', "'", "\n", "\r", ";", "}", "<")):
            raise ValueError(f"字体名称不合法：{family}")
        p = Path(rel)
        font_path = p if p.is_absolute() else build_dir / p
        if not font_path.is_file() or not font_path.stat().st_size:
            raise ValueError(f"字体文件不存在或为空 {font_path}")
        weight = str(entry.get("weight") or "400").strip()
        style = str(entry.get("style") or "normal").strip()
        role = str(entry.get("role") or "").strip()
        if role and role not in FONT_ROLE_FALLBACKS:
            raise ValueError(f"不支持的字体角色 {role}，可选：{', '.join(sorted(FONT_ROLE_FALLBACKS))}")
        extra_chars = str(entry.get("extra_chars") or "")
        chars = "".join(sorted(set(used_chars + extra_chars)))

        tt = TTFont(str(font_path))
        try:
            opts = Options()
            opts.layout_features = ["*"]
            opts.name_IDs = [1, 2]
            opts.desubroutinize = True
            subsetter = Subsetter(options=opts)
            subsetter.populate(text=chars)
            subsetter.subset(tt)
            buf = io.BytesIO()
            if has_woff2:
                tt.flavor = "woff2"
                mime, fmt = "font/woff2", "woff2"
            else:
                tt.flavor = None
                mime, fmt = "font/ttf", "truetype"
            tt.save(buf)
        finally:
            tt.close()
        b64 = base64.b64encode(buf.getvalue()).decode("ascii")
        rules.append(
            f'@font-face {{ font-family: "{family}"; font-weight: {weight}; font-style: {style}; '
            f'font-display: swap; src: url("data:{mime};base64,{b64}") format("{fmt}"); }}'
        )
        if role:
            role_vars[role] = f'"{family}", {FONT_ROLE_FALLBACKS[role]}'

    if role_vars:
        decls = " ".join(f"--font-embedded-{role}: {stack};" for role, stack in role_vars.items())
        rules.append(f":root {{ {decls} }}")
    return "\n".join(rules)


def encode_image_to_data_uri(img_path: Path, max_edge: int = 1920, quality: int = 86) -> str:
    try:
        from PIL import Image  # type: ignore

        with Image.open(img_path) as im:
            w, h = im.size
            scale = min(1.0, max_edge / max(w, h))
            if scale < 1.0:
                im = im.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)
            if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
                bg = Image.new("RGB", im.size, (246, 243, 235))
                rgba = im.convert("RGBA")
                bg.paste(rgba, mask=rgba.split()[3])
                im = bg
            elif im.mode != "RGB":
                im = im.convert("RGB")
            buf = io.BytesIO()
            im.save(buf, format="JPEG", quality=quality, optimize=True)
            b64 = base64.b64encode(buf.getvalue()).decode("ascii")
            return f"data:image/jpeg;base64,{b64}"
    except ImportError:
        mime, _ = mimetypes.guess_type(str(img_path))
        mime = mime or "image/png"
        b64 = base64.b64encode(img_path.read_bytes()).decode("ascii")
        return f"data:{mime};base64,{b64}"


def encode_audio_to_data_uri(audio_path: Path) -> str:
    mime, _ = mimetypes.guess_type(str(audio_path))
    if not mime:
        ext = audio_path.suffix.lower()
        mime = {".mp3": "audio/mpeg", ".wav": "audio/wav", ".m4a": "audio/mp4", ".ogg": "audio/ogg"}.get(ext, "audio/mpeg")
    b64 = base64.b64encode(audio_path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def find_slot_image(slot: str, explicit_file: str, build_dir: Path, out_dir: Path) -> Path | None:
    candidates: list[Path] = []
    if explicit_file:
        p = Path(explicit_file)
        path = p if p.is_absolute() else build_dir / p
        if not path.is_file() or not path.stat().st_size:
            raise ValueError(f"图位 {slot} 指定的图片不存在或为空 {path}。请修正 local_file，未使用其他同名图片。")
        return path
    for base in (build_dir / "images", build_dir):
        for ext in IMG_EXTS:
            candidates.append(base / f"{slot}{ext}")
    for c in candidates:
        if c.is_file():
            if not c.stat().st_size:
                raise ValueError(f"图位 {slot} 图片为空 {c}")
            return c
    return None


def normalize_slide_ids(slides_html: str) -> tuple[str, int]:
    counter = 0

    def repl(match: re.Match[str]) -> str:
        nonlocal counter
        attrs = match.group(1)
        idx = counter
        counter += 1
        attrs = re.sub(r'\s*data-slide-id="[^"]*"', "", attrs)
        attrs = re.sub(r'\s*data-default-order="[^"]*"', "", attrs)
        return f'<section{attrs} data-slide-id="s{idx}" data-default-order="{idx}">'

    updated = re.sub(r"<section(\s+[^>]*class=\"[^\"]*slide-card[^\"]*\"[^>]*)>", repl, slides_html)
    return updated, counter


def audit_slides_html(slides_html: str) -> list[str]:
    warnings: list[str] = []
    for svg_match in re.finditer(r"<svg\b([^>]*)>[\s\S]*?</svg>", slides_html, flags=re.IGNORECASE):
        head_attrs = svg_match.group(1)
        if re.search(r"\bdata-viz\b|\bcw-viz\b", head_attrs, flags=re.IGNORECASE):
            continue
        lines = svg_match.group(0).count("\n") + 1
        if lines > 30:
            warnings.append(
                f"Found large inline <svg> ({lines} lines). Avoid hand-coding complex representational SVGs; use data-atmo Canvas presets + data-img-slot (or mark intentional data charts with data-viz)."
            )
    for q_match in re.finditer(r'class="[^"]*slide-question-title[^"]*"[^>]*>([\s\S]*?)</h\d>', slides_html):
        q_text = re.sub(r"<[^>]+>", "", q_match.group(1)).strip()
        for bad in BANNED_QUESTION_PREFIXES:
            if bad in q_text:
                warnings.append(f"Question header contains banned prefix '{bad}': {q_text}")
    bare_num_cues = re.findall(r'<span[^>]*class="[^"]*slot-cue-num[^"]*"[^>]*>\s*\d+\s*</span>', slides_html)
    if bare_num_cues:
        warnings.append(
            f"Found {len(bare_num_cues)} bare numeric .slot-cue-num badge(s) (e.g. 1/2/3). Replace with concise non-spoiler semantic prompt cues (e.g. 第一段, 朝景, 春, 第一重, 总结)."
        )
    for eb_match in re.finditer(r'class="[^"]*eyebrow-tag[^"]*"[^>]*>([\s\S]*?)</span>', slides_html):
        eb_text = re.sub(r"<[^>]+>", "", eb_match.group(1)).strip()
        if eb_text in BANNED_META_EYEBROW_LABELS:
            warnings.append(f"Found banned meta eyebrow tag '{eb_text}'. Remove mechanical question meta-labels or use discipline-authentic section phrasing.")
    for flex_match in re.finditer(r'<div[^>]*style="[^"]*display\s*:\s*flex[^"]*"[^>]*>([^<]*(?:<(?:strong|span)\b[^>]*>[^<]*</(?:strong|span)>[^<]*)+)</div>', slides_html):
        if re.search(r"[\u4e00-\u9fff]", re.sub(r"<[^>]+>", "", flex_match.group(1))):
            if re.search(r"[\u4e00-\u9fff]", re.sub(r"<(?:strong|span)\b[^>]*>.*?</(?:strong|span)>", "", flex_match.group(1))):
                warnings.append("Detected inline display:flex directly on a mixed-text container (causes misaligned Chinese characters). Keep text containers display:block and align with outer grid/flex wrappers.")
    return warnings


COMPOSITION = {"focus": "主体与焦点", "safe_area": "文字留白", "detail": "材质与痕迹", "continuity": "跨页一致性"}


def build_prompt_markdown(
    title: str,
    html_filename: str,
    all_slots: list[dict],
    embedded_slots: set[str],
) -> str:
    missing = [s for s in all_slots if s["slot"] not in embedded_slots]
    lines = [
        f"# 《{title}》课件配图清单",
        "",
        f"配图对应 [{html_filename}](./<{html_filename}>)。先核对下表中的图位和用途。",
        "",
        "1. 按需要补齐缺图，每张图使用表内文件名，可选 PNG、JPG、JPEG 或 WebP 格式。",
        "2. 将图片放在课件同级的 images 目录，刷新后查看未内嵌的图位。",
        "3. 如需替换已有图或拷贝到其他设备，请在设置中导入配图并导出单文件，离线重开核对。",
        "",
        "## 配图总览",
        "",
        "| 序号 | 保存文件名（放入 `images/`） | 所属页面 | 推荐比例 | 画面用途 | 当前状态 |",
        "| :---: | :--- | :--- | :---: | :--- | :---: |",
    ]

    for idx, item in enumerate(all_slots, 1):
        slot = item["slot"]
        status = "✅ 已内嵌" if slot in embedded_slots else "⏳ 待生成放入 `images/`"
        lines.append(
            f"| {idx} | `{slot}.png` *(或 .jpg/.webp)* | {item.get('slide_label', '-')} | `{item.get('aspect_ratio', '16:9')}` | {item.get('usage', '-')} | {status} |"
        )

    lines.extend(["", f"## 待补配图提示词（共 {len(missing)} 张）" if missing else "## 全部配图提示词", ""])

    target_list = missing if missing else all_slots
    for idx, item in enumerate(target_list, 1):
        slot = item["slot"]
        ratio = item.get("aspect_ratio", "16:9")
        slide_label = item.get("slide_label", "课件配图")
        usage = item.get("usage", "意境背景图")
        prompt_zh = item.get("prompt_zh", "").strip()
        prompt_en = item.get("prompt_en", "").strip()

        lines.extend([
            f"### {idx}. `{slot}` —— {slide_label}",
            f"- **保存路径**：`images/{slot}.png`（或 `{slot}.jpg` / `{slot}.webp`）",
            f"- **推荐宽高比**：`{ratio}`",
            f"- **画面定位**：{usage}",
            "",
        ])
        spec = item.get("composition", {})
        if spec:
            brief = "。".join(f"{label}｜{spec[key].strip()}" for key, label in COMPOSITION.items() if key in spec)
            prompt_zh = "\n".join(filter(None, [prompt_zh, brief, "画面内不绘制教学文字、答案或水印。"]))
        if prompt_zh:
            lines.extend(["**中文提示词**", "```text", prompt_zh, "```", ""])
        if prompt_en:
            lines.extend(["**英文提示词**", "```text", prompt_en, "```", ""])

    return "\n".join(lines).rstrip() + "\n"


class SceneCheck(HTMLParser):
    """Check opt-in scene markup before local assets are embedded."""
    void = set("area base br col embed hr img input link meta param source track wbr".split())

    def __init__(self):
        super().__init__()
        self.stack = []
        self.steps = []
        self.cues = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = (a.get("class") or "").split()
        parent = self.stack[-1] if self.stack else {}
        inside = parent.get("scene", False)
        if "slide-card" in classes:
            self.steps, self.cues = [], []
        if "cw-scene" in classes:
            if a.get("aria-hidden") != "true" or inside:
                raise ValueError("cw-scene 只容纳装饰画面，请设 aria-hidden=true 且不要嵌套")
            inside = True
        if "data-step" in a:
            self.steps.append(a["data-step"])
        if inside and (tag in ("button", "a", "audio", "input", "select", "textarea") or
                       "data-step" in a or "data-answer" in a):
            raise ValueError("教学内容、步骤和操作控件须放在 cw-scene 外")
        if "data-scene-at" in a:
            if not inside or not a["data-scene-at"] or "cw-scene" in classes:
                raise ValueError("data-scene-at 须在 cw-scene 内引用本页步骤")
            self.cues.append(("data-scene-at", a["data-scene-at"]))
        if "data-cw-at" in a:
            if inside or not a["data-cw-at"] or "data-step" in a or "slide-card" in classes:
                raise ValueError("data-cw-at 只能放在场景外的跟随元素上，不能同时作为步骤")
            self.cues.append(("data-cw-at", a["data-cw-at"]))
        if tag == "img" and parent.get("plane") and "data-scene-at" not in a:
            parent["still"] = True
        if "data-motion-window" in a or (tag == "video" and inside):
            if tag != "video" or not inside or not parent.get("still"):
                raise ValueError("data-motion-window 视频须在 cw-scene 的 cw-plane 内，前面须有常显静图 img")
            if not a.get("src") or "muted" not in a or "controls" in a or "autoplay" in a:
                raise ValueError("局部短片须有 src 和 muted，禁用 controls 和 autoplay")
            raw = (a.get("data-motion-window") or "").split()
            if len(raw) != 4 or not all(re.fullmatch(r"[0-9]+(?:\.[0-9]+)?", v) for v in raw):
                raise ValueError("data-motion-window 请按左、上、宽、高填写四个百分数，不含百分号")
            x, y, w, h = map(float, raw)
            if not (w > 0 and h > 0 and x + w <= 100 and y + h <= 100):
                raise ValueError("data-motion-window 超出画面或宽高为零")
        if tag not in self.void:
            self.stack.append(dict(tag=tag, scene=inside, plane=inside and "cw-plane" in classes,
                                   slide="slide-card" in classes))

    def handle_endtag(self, tag):
        for i in reversed(range(len(self.stack))):
            if self.stack[i]["tag"] == tag:
                if self.stack[i]["slide"]:
                    for attr, cue in self.cues:
                        if self.steps.count(cue) != 1:
                            raise ValueError(f"{attr}={cue} 须对应本页唯一的 data-step")
                del self.stack[i:]
                break


class LocalMedia(HTMLParser):
    """Inline static page assets without rewriting user text, scripts, or CSS."""
    fields = {"audio": {"src"}, "video": {"src", "poster"}, "source": {"src"},
              "img": {"src"}, "track": {"src"}}
    attr_re = re.compile(r"""([^\s=/>]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s>]*))?""")

    def __init__(self, base):
        super().__init__(convert_charrefs=False)
        self.base = base
        self.edits = []
        self.cache = {}

    def uri(self, source):
        if not source:
            raise ValueError("媒体地址为空，请填写本地路径")
        url = urlsplit(source)
        if url.netloc or (url.scheme and not Path(source).is_absolute()):
            raise ValueError(f"离线媒体须提供本地文件或 data URI，当前为 {source}")
        name = Path(source) if Path(source).is_absolute() else Path(unquote(url.path))
        path = self.base / name
        if not path.is_file() or not path.stat().st_size:
            raise ValueError(f"媒体文件不存在或为空 {source}")
        if path not in self.cache:
            mime = mimetypes.guess_type(path.name)[0] or ""
            mime = {".m4a":"audio/mp4", ".vtt":"text/vtt", ".m4v":"video/mp4"}.get(path.suffix.lower(), mime)
            if not (mime.startswith(("image/", "audio/", "video/")) or mime == "text/vtt"):
                raise ValueError(f"无法识别媒体格式 {source}")
            self.cache[path] = f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")
        return self.cache[path]

    def handle_starttag(self, tag, attrs):
        if tag not in self.fields:
            return
        raw = self.get_starttag_text()
        line, column = self.getpos()
        offset = self.lines[line - 1] + column
        values = dict(attrs)
        if "srcset" in values:
            raise ValueError("离线课件请将 srcset 改为单个 src，或使用图片槽位")
        if tag in ("img", "track", "source") and not values.get("src"):
            raise ValueError(f"{tag} 缺少 src")
        if not self.fields[tag].intersection(values):
            return
        for token in self.attr_re.finditer(raw, len(tag)+1):
            key = token[1].lower()
            if key not in self.fields[tag]:
                continue
            src = values.pop(key, None)
            if not src or not token[2]:
                raise ValueError(f"无效或重复的媒体属性 {tag} {key}")
            if src.lower().startswith("data:"):
                if not src.partition(",")[2].strip():
                    raise ValueError(f"{tag} 的内嵌媒体为空")
                continue
            self.edits.append((offset+token.start(2), offset+token.end(2), '"' + self.uri(src) + '"'))

    def inline(self, html):
        self.lines = [0] + [m.end() for m in re.finditer("\n", html)]
        self.feed(html)
        self.close()
        pieces, last = [], 0
        for a, b, value in self.edits:
            pieces.extend((html[last:a], value))
            last = b
        return "".join(pieces) + html[last:]


def check_extensions(extensions):
    """Trusted build-time module code, never supplied by a lesson manifest."""
    if extensions is None:
        return {}
    if not isinstance(extensions, dict) or set(extensions) - {"css", "setup", "inspect_slide"}:
        raise ValueError("扩展只支持 css、setup 和 inspect_slide")
    for key, code in extensions.items():
        tag = "style" if key == "css" else "script"
        if not isinstance(code, str) or not code.strip() or "</" + tag in code.lower():
            raise ValueError(f"扩展 {key} 为空或包含结束标签")
    return extensions


def assemble(build_dir: Path, manifest: dict, *, qa=False, always_emit_prompts=False,
             validate=None, extensions=None, publish=None) -> int:
    """Render all files first. An optional publisher can stage additional deliverables."""
    modules = check_extensions(extensions)
    check_templates()
    if not isinstance(manifest, dict):
        raise ValueError("manifest.json 应为 JSON 对象")
    if validate is None and (manifest.get("lesson_plan") or (build_dir / "lesson_plan.json").exists()):
        raise ValueError("检测到教学计划。请使用 junior-chinese-courseware 的组装入口核对教案和评分。")
    skill_root = Path(__file__).resolve().parent.parent
    tpl_dir = skill_root / "templates"

    title = manifest.get("title") or "交互式课堂课件"
    clean_title = re.sub(r"[\\/:*?\"<>|]", "_", title.strip() or "交互式课堂课件")
    deck_id = manifest.get("deck_id") or clean_title
    theme = manifest.get("theme") or "classical-jade"
    if theme not in VALID_THEMES:
        print(f"[WARN] Unknown theme '{theme}', falling back to 'classical-jade'.")
        theme = "classical-jade"

    out_dir = (build_dir / (manifest.get("output_dir") or "dist")).resolve()
    out_html_name = manifest.get("output_html") or f"{clean_title}_交互式课件.html"
    prompt_doc_name = manifest.get("prompt_doc") or f"{clean_title}_配图生成清单.md"

    # Collect slide chunks in order
    slide_files: list[Path] = []
    if manifest.get("slides_files"):
        for rel in manifest["slides_files"]:
            p = Path(rel) if Path(rel).is_absolute() else build_dir / rel
            if not p.is_file():
                print(f"[ERROR] Slide chunk missing: {p}", file=sys.stderr)
                return 1
            slide_files.append(p)
    else:
        pattern = manifest.get("slides_glob") or "slides_*.html"
        slide_files = [Path(p) for p in sorted(glob.glob(str(build_dir / pattern)))]

    if not slide_files:
        print(f"[ERROR] No slide HTML chunk files found in {build_dir}", file=sys.stderr)
        return 1

    raw_slides = "\n\n".join(p.read_text(encoding="utf-8-sig") for p in slide_files)
    slides_html, slide_count = normalize_slide_ids(raw_slides)

    if not slide_count:
        raise ValueError("没有有效页面，未写入输出文件")
    warnings = audit_slides_html(slides_html)
    if validate is not None:
        validate(slides_html, slide_count, warnings)

    if re.search(r"cw-scene|data-motion-window|data-scene-at|data-cw-at", slides_html, re.I):
        scenes = SceneCheck()
        scenes.feed(slides_html)
        scenes.close()
    slides_html = LocalMedia(build_dir).inline(slides_html)

    # Custom CSS / JS
    custom_css_path = build_dir / (manifest.get("custom_css") or "custom.css")
    custom_js_path = build_dir / (manifest.get("custom_js") or "custom.js")
    custom_css = custom_css_path.read_text(encoding="utf-8-sig") if custom_css_path.is_file() else ""
    custom_js = custom_js_path.read_text(encoding="utf-8-sig") if custom_js_path.is_file() else ""

    # Optional cross-page audio
    audio_attr = ""
    audio_rel = manifest.get("audio_file") or ""
    if audio_rel:
        ap = Path(audio_rel) if Path(audio_rel).is_absolute() else build_dir / audio_rel
        if not ap.is_file() or not ap.stat().st_size:
            raise ValueError(f"未找到声明的音频或文件为空 {ap}")
        audio_attr = f' src="{encode_audio_to_data_uri(ap)}"'

    # Process image slots & ensure every HTML data-img-slot is accounted for
    image_slots: list[dict] = list(manifest.get("image_slots") or [])
    known_slots = set()
    for item in image_slots:
        if not isinstance(item, dict) or not isinstance(item.get("slot"), str) or not item["slot"].strip():
            raise ValueError("image_slots 的每个图位须有名称")
        if item["slot"] in known_slots:
            raise ValueError(f"重复配置图位 {item['slot']}，请合并为一项")
        spec = item.get("composition", {})
        if not isinstance(spec, dict) or any(k not in COMPOSITION or not isinstance(v, str) or
                                            not v.strip() for k, v in spec.items()):
            raise ValueError("图位 composition 须用非空字符串描述 " + ", ".join(COMPOSITION))
        known_slots.add(item["slot"])
    for slot_match in re.finditer(r'data-img-slot="([^"]+)"', slides_html):
        s_name = slot_match.group(1).strip()
        if s_name and s_name not in known_slots:
            known_slots.add(s_name)
            image_slots.append({
                "slot": s_name,
                "slide_label": "课件插画槽位",
                "usage": "页面主题意境配图",
                "aspect_ratio": "16:9",
                "prompt_zh": f"契合《{clean_title}》主题意境的高清艺术插画（槽位：{s_name}），无文字无水印",
                "prompt_en": f"High-resolution thematic illustration for {clean_title} ({s_name}), no text, no watermark",
            })

    embedded_map: dict[str, str] = {}
    for item in image_slots:
        slot = item["slot"]
        found = find_slot_image(slot, item.get("local_file", ""), build_dir, out_dir)
        if found:
            try:
                embedded_map[slot] = encode_image_to_data_uri(found)
            except (OSError, ValueError) as exc:
                raise ValueError(f"图位 {slot} 无法读取图片 {found}，请核对文件格式和内容") from exc

    missing_slots = [item for item in image_slots if item["slot"] not in embedded_map]

    # Optional craft flags & subsetted offline fonts
    craft_attrs = build_craft_attrs(manifest)
    used_chars = collect_used_chars(title, slides_html)
    embedded_fonts_css = build_embedded_fonts_css(build_dir, manifest, used_chars)

    # Assemble final HTML from templates
    shell = (tpl_dir / "shell.html").read_text(encoding="utf-8-sig")
    base_css = (tpl_dir / "base_courseware.css").read_text(encoding="utf-8-sig")
    atmo_js = (tpl_dir / "atmosphere_engine.js").read_text(encoding="utf-8-sig")
    runtime_js = "\n".join((tpl_dir / name).read_text(encoding="utf-8-sig")
                           for name in ("classroom_tools.js", "deck_runtime.js"))

    for style in [custom_css, *re.findall(r"<style\b[^>]*>(.*?)</style>", raw_slides, re.I | re.S),
                  *[item[1] for item in re.findall(r"""\sstyle\s*=\s*(["'])(.*?)\1""", raw_slides, re.I | re.S)]]:
        if re.search(r"(?:^|[;{])\s*--(?:scale|stage-(?:w|h|scale|x|y)|fs-[\w-]+)\s*:", re.sub(r"/\*.*?\*/","",style,flags=re.S)):
            raise ValueError("请勿覆盖统一缩放或字号变量。使用模板字号，对超长内容分步或拆页。")
    if qa:
        wrapper = (tpl_dir / "layout_check.html").read_text(encoding="utf-8-sig")
        checks = (tpl_dir / "layout_check.js").read_text(encoding="utf-8-sig")

    # Keep classroom settings only for this version of the actual lesson.
    revision = hashlib.sha256(ENGINE_VERSION.encode("ascii"))
    for part in (title, theme, craft_attrs, embedded_fonts_css, slides_html, custom_css, custom_js, audio_attr):
        revision.update(part.encode("utf-8"))
        revision.update(b"\0")
    # Slot images are stored separately from the slide markup. Hash the delivered
    # data in slot order so a changed picture invalidates only this deck's state.
    for slot, uri in sorted(embedded_map.items()):
        revision.update(b"image\0" + slot.encode("utf-8") + b"\0")
        revision.update(uri.encode("ascii"))
        revision.update(b"\0")
    # Expand placeholders in the shell only. Literal braces in lesson text or custom code survive.
    fields = {
        "REVISION": revision.hexdigest()[:24], "TITLE": escape(title), "THEME": theme, "DECK_ID": escape(deck_id),
        "CRAFT_ATTRS": craft_attrs, "EMBEDDED_FONTS_CSS": embedded_fonts_css,
        "AUDIO_SRC_ATTR": audio_attr, "BASE_CSS": base_css, "CUSTOM_CSS": custom_css,
        "SLIDES_HTML": slides_html,
        "PERIODS": escape(json.dumps(manifest.get("block_periods") or {}, ensure_ascii=False)),
        "EMBEDDED_IMAGES_JSON": json.dumps(embedded_map, ensure_ascii=False).replace("<", "\\u003c"),
        "ATMO_JS": atmo_js, "RUNTIME_JS": runtime_js, "CUSTOM_JS": custom_js,
    }
    fields.update(MODULE_CSS=modules.get("css", ""), MODULE_JS=modules.get("setup", ""),
                  QA_HEAD="", QA_SCRIPT="")

    def render(**overrides):
        values = {**fields, **overrides}
        return re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: values[m[1]], shell)

    out_html_path = (out_dir / out_html_name).resolve()
    files = {out_html_path: render()}

    def include(path, content):
        path = path.resolve()
        if path in files:
            raise ValueError(f"多个输出使用同一路径 {path}")
        files[path] = content

    prompt_doc_path = None
    if missing_slots or always_emit_prompts:
        prompt_doc_path = out_dir / prompt_doc_name
        include(prompt_doc_path, build_prompt_markdown(clean_title, out_html_name, image_slots, set(embedded_map)))
    qa_path = build_dir / "layout_check.html"
    if qa:
        probe = ("async function inspectModuleSlide(slide, label, deck, issues, steps) {\n" +
                 modules.get("inspect_slide", "") + "\n}\n")
        preview = render(
            QA_HEAD="<style>*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}</style>",
            RUNTIME_JS="window.__cwStatic=true;\n" + runtime_js,
            QA_SCRIPT="<script>" + probe + checks + "</script>")
        payload = json.dumps(preview, ensure_ascii=False).replace("<", "\\u003c")
        include(qa_path, wrapper.replace("{{PREVIEW_JSON}}", payload))
    elif qa_path.is_file():
        print("[WARN] 本轮没有生成投屏检查页，旧检查页不能用于本次验收。", file=sys.stderr)

    if prompt_doc_path:
        (out_dir / "images").mkdir(parents=True, exist_ok=True)
    if publish is None:
        for path, text in files.items():
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
    else:
        publish(out_html_path, files)
    print(f"[OK] Assembled {slide_count} slides -> {out_html_path}")
    print(f"[OK] Image slots: {len(embedded_map)}/{len(image_slots)} embedded Base64, {len(missing_slots)} pending in ./images/")
    if prompt_doc_path:
        print(f"[OK] Generated prompt guide: {prompt_doc_path}")
    if qa:
        print(f"[QA] Open in browser to run checks: {qa_path}")

    for w in warnings:
        print(f"[AUDIT WARN] {w}")

    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Assemble chunked 4K interactive HTML courseware.")
    parser.add_argument("--build-dir", required=True, help="Directory containing manifest.json and slide HTML chunks.")
    parser.add_argument("--manifest", default="manifest.json", help="Manifest filename inside build-dir (default: manifest.json).")
    parser.add_argument("--always-emit-prompts", action="store_true", help="Always emit prompt markdown even if all images are embedded.")
    parser.add_argument("--qa", action="store_true", help="Build a separate browser layout check page for this lesson.")
    args = parser.parse_args()

    build_dir = Path(args.build_dir).resolve()
    manifest_path = Path(args.manifest) if Path(args.manifest).is_absolute() else build_dir / args.manifest
    if not manifest_path.is_file():
        print(f"[ERROR] Manifest not found: {manifest_path}", file=sys.stderr)
        return 1

    manifest = json.loads(manifest_path.read_text(encoding="utf-8-sig"))
    return assemble(build_dir, manifest, qa=args.qa, always_emit_prompts=args.always_emit_prompts)


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        raise SystemExit(1)
