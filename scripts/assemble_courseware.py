#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Chunked 4K Interactive HTML Courseware Assembler & Missing-Image Prompt Packager.

Eliminates monolithic single-turn generation timeouts by stitching:
  - Pre-built 4K base CSS + HTML5 <canvas> atmosphere engine + classroom runtime JS
  - Batched slide fragments (slides_01_*.html, slides_02_*.html, ...)
  - Optional lesson-specific custom.css & custom.js
  - Available images (compressed & Base64-embedded) OR automatic `images/` folder
    + `<title>_配图生成清单.md` when image generation quota is exhausted.
"""

from __future__ import annotations

import argparse
import base64
import glob
import io
import json
import mimetypes
import os
import re
import sys
from pathlib import Path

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
    except Exception:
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
        candidates.append(p if p.is_absolute() else build_dir / p)
    for base in (build_dir / "images", build_dir, out_dir / "images"):
        for ext in IMG_EXTS:
            candidates.append(base / f"{slot}{ext}")
    for c in candidates:
        if c.is_file():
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
    for svg_match in re.finditer(r"<svg\b[\s\S]*?</svg>", slides_html, flags=re.IGNORECASE):
        lines = svg_match.group(0).count("\n") + 1
        if lines > 35:
            warnings.append(
                f"Found large inline <svg> ({lines} lines). Avoid hand-coding complex representational SVGs; use data-atmo Canvas presets + data-img-slot instead."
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


def build_prompt_markdown(
    title: str,
    html_filename: str,
    all_slots: list[dict],
    embedded_slots: set[str],
) -> str:
    missing = [s for s in all_slots if s["slot"] not in embedded_slots]
    lines = [
        f"# 《{title}》课件配图生成清单与热替换指南",
        "",
        f"> 当前课件 [`{html_filename}`](./{html_filename}) 已启用 **HTML5 `<canvas>` 动态光影意境舞台**，即使暂未放入图片也可直接流畅授课（无任何裂图图标）。",
        "> 如需补齐高清插画以达到最佳视觉效果，请按以下三步操作：",
        "",
        "## 一、补图与生效方式（免改代码、免转格式）",
        "",
        "1. **生成图片**：复制下方每张配图对应的 **中文 Prompt** 或 **英文 Prompt**，在任意生图工具（即梦、豆包、Midjourney、Nano Banana 等）中按推荐比例生成图片。",
        "2. **保存到 `images/` 文件夹**：将下载的图片按指定的 **保存文件名** 放入与 HTML 同级的 `images/` 文件夹内（**`.png` / `.jpg` / `.jpeg` / `.webp` 后缀均可自动识别**，无需手动转换图片格式，例如 `cover_pavilion.png` 或 `cover_pavilion.jpg` 均可）。",
        "3. **刷新生效或导出单文件**：",
        "   - **本机直接授课**：回到浏览器按 `F5` 刷新，高清配图将自动替换默认背景；",
        "   - **打包单个 `.html` 拷入 U 盘**：点击课件右下角 `⚙` 设置 → **`🖼 导入 images 配图并导出单文件`**，框选 `images/` 中的全部图片，浏览器会自动压缩并将所有图片转成 Base64 焊入单个离线 HTML 文件中下载。",
        "",
        "---",
        "",
        "## 二、全课配图总览表",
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

    lines.extend(["", "---", "", f"## 三、待生成配图详细 Prompt（共 {len(missing)} 张）", ""])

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
        if prompt_zh:
            lines.extend(["**中文生图 Prompt（可直接复制）：**", "```text", prompt_zh, "```", ""])
        if prompt_en:
            lines.extend(["**English Prompt (for Midjourney / Flux / Nano Banana):**", "```text", prompt_en, "```", ""])

    return "\n".join(lines).rstrip() + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description="Assemble chunked 4K interactive HTML courseware.")
    parser.add_argument("--build-dir", required=True, help="Directory containing manifest.json and slide HTML chunks.")
    parser.add_argument("--manifest", default="manifest.json", help="Manifest filename inside build-dir (default: manifest.json).")
    parser.add_argument("--always-emit-prompts", action="store_true", help="Always emit prompt markdown even if all images are embedded.")
    args = parser.parse_args()

    build_dir = Path(args.build_dir).resolve()
    manifest_path = Path(args.manifest) if Path(args.manifest).is_absolute() else build_dir / args.manifest
    if not manifest_path.is_file():
        print(f"[ERROR] Manifest not found: {manifest_path}", file=sys.stderr)
        return 1

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    skill_root = Path(__file__).resolve().parent.parent
    tpl_dir = skill_root / "templates"

    title = manifest.get("title") or "交互式课堂课件"
    clean_title = re.sub(r"[\\/:*?\"<>|]", "_", title.split("·")[0].strip() or title)
    deck_id = manifest.get("deck_id") or clean_title
    theme = manifest.get("theme") or "classical-jade"
    if theme not in VALID_THEMES:
        print(f"[WARN] Unknown theme '{theme}', falling back to 'classical-jade'.")
        theme = "classical-jade"

    out_dir = Path(manifest.get("output_dir") or (build_dir / "dist")).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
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

    raw_slides = "\n\n".join(p.read_text(encoding="utf-8") for p in slide_files)
    slides_html, slide_count = normalize_slide_ids(raw_slides)

    # Custom CSS / JS
    custom_css_path = build_dir / (manifest.get("custom_css") or "custom.css")
    custom_js_path = build_dir / (manifest.get("custom_js") or "custom.js")
    custom_css = custom_css_path.read_text(encoding="utf-8") if custom_css_path.is_file() else ""
    custom_js = custom_js_path.read_text(encoding="utf-8") if custom_js_path.is_file() else ""

    # Optional cross-page audio
    audio_attr = ""
    audio_rel = manifest.get("audio_file") or ""
    if audio_rel:
        ap = Path(audio_rel) if Path(audio_rel).is_absolute() else build_dir / audio_rel
        if ap.is_file():
            audio_attr = f' src="{encode_audio_to_data_uri(ap)}"'

    # Process image slots & ensure every HTML data-img-slot is accounted for
    image_slots: list[dict] = list(manifest.get("image_slots") or [])
    known_slots = {item["slot"] for item in image_slots if "slot" in item}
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
            embedded_map[slot] = encode_image_to_data_uri(found)

    missing_slots = [item for item in image_slots if item["slot"] not in embedded_map]

    # Assemble final HTML from templates
    shell = (tpl_dir / "shell.html").read_text(encoding="utf-8")
    base_css = (tpl_dir / "base_courseware.css").read_text(encoding="utf-8")
    atmo_js = (tpl_dir / "atmosphere_engine.js").read_text(encoding="utf-8")
    runtime_js = (tpl_dir / "deck_runtime.js").read_text(encoding="utf-8")

    final_html = (
        shell.replace("{{TITLE}}", title)
        .replace("{{THEME}}", theme)
        .replace("{{DECK_ID}}", deck_id)
        .replace("{{AUDIO_SRC_ATTR}}", audio_attr)
        .replace("{{BASE_CSS}}", base_css)
        .replace("{{CUSTOM_CSS}}", custom_css)
        .replace("{{SLIDES_HTML}}", slides_html)
        .replace("{{EMBEDDED_IMAGES_JSON}}", json.dumps(embedded_map, ensure_ascii=False))
        .replace("{{ATMO_JS}}", atmo_js)
        .replace("{{RUNTIME_JS}}", runtime_js)
        .replace("{{CUSTOM_JS}}", custom_js)
    )

    out_html_path = out_dir / out_html_name
    out_html_path.write_text(final_html, encoding="utf-8")

    print(f"[OK] Assembled {slide_count} slides -> {out_html_path} ({len(final_html) // 1024} KB)")
    print(f"[OK] Image slots: {len(embedded_map)}/{len(image_slots)} embedded Base64, {len(missing_slots)} pending in ./images/")

    if missing_slots or args.always_emit_prompts:
        images_dir = out_dir / "images"
        images_dir.mkdir(parents=True, exist_ok=True)
        prompt_md = build_prompt_markdown(clean_title, out_html_name, image_slots, set(embedded_map.keys()))
        prompt_doc_path = out_dir / prompt_doc_name
        prompt_doc_path.write_text(prompt_md, encoding="utf-8")
        print(f"[OK] Created hot-swap folder: {images_dir}")
        print(f"[OK] Generated prompt guide:  {prompt_doc_path}")

    for w in audit_slides_html(slides_html):
        print(f"[AUDIT WARN] {w}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
