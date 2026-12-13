---
name: interactive-html-courseware
description: Frontend UI, poetic artistic conception & concrete scene grounding (古诗词意境美与具象场景支撑), Eastern negative-space full-bleed backgrounds (东方留白全屏平铺背景), multi-mode selectable visual layouts (全屏铺底 / 无框羽化 / 分栏画窗 / 纯字素笺), key-slide illustration restraint (核心页点睛不泛滥), and multi-media (image / 3-play GIF / <=5s 3-play video) skill for building or upgrading 100% offline, 4K touch-screen-ready interactive HTML classroom courseware (standalone or paired beneath an upstream subject-pedagogy skill).
---
# interactive-html-courseware

Build or upgrade 100% offline, single-file interactive HTML courseware calibrated for 4K classroom touch screens and multi-resolution laptops.

> **Scope Boundary, Primary-Subordinate Override Protocol & Restraint Principle**:
> 1. **Frontend UI & Visuals Foundation (with Upstream Subject-Skill Override)**: When invoked **standalone**, this skill governs **visual design, layout, typography, genre-driven scene presence (`场景感与意境美`), targeted illustration (`配图`), and interactive presentation mechanics only**, and must **never** modify original teaching text unless the user explicitly asks. **However, when paired with an upstream subject-pedagogy skill (such as `junior-chinese-courseware` — 主从覆盖协议)**, the upstream skill's **instructional polishing, slide consolidation, genre-specific workbenches, and interactive pedagogical innovations take precedence**, while this skill provides the 4K typography ladder, zero-chrome container, multi-mode scene/background engine, and offline illustration standards (canonical textbook literary originals must remain accurate in all modes).
> 2. **Teaching Content First & Key-Slide Restraint (`突出讲解核心，重点页点睛，绝不页页塞图或喧宾夺主`)**: Scene presence and illustrations are **purposeful support (`意境与理解支撑`)** rather than filler decoration. **Never put an illustration on every slide** or repeat the same image across plain inquiry/drill pages; concentrate concrete visuals on core atmosphere/scene slides (~`30%–45%` of the deck) while letting remaining slides breathe on clean textured xuan-paper surfaces.

## When to Use

- Converting a PPT/PPTX, Google Slides deck, PDF, or lesson plan into an interactive HTML courseware (either standalone verbatim or as the 4K visual/scene/illustration foundation beneath a subject-pedagogy skill like `junior-chinese-courseware`)
- Upgrading Classical Poetry (`古诗词`) or Classical Chinese (`文言文`) courseware with immersive poetic artistic conception (`意境美`), concrete scene grounding (`具象场景支撑`), and Eastern negative-space full-bleed backgrounds (`东方留白全屏铺底`)
- Upgrading or redesigning the frontend UI, layout, typography, or genre-appropriate scene presence (`场景感与现实感`) of an existing classroom HTML slideshow for 4K smartboards, projectors, or laptops
- Refining typography scaling, full-screen chrome, visual layout mode switching (`全屏铺底 / 无框羽化 / 分栏画窗 / 纯字素笺`), overflow scrolling, or reveal interactions

## Required Execution Workflow

Follow these steps in order every time this skill runs:

1. **Audit source content & identify text genre**: Read every slide, sentence, title, note, and existing embedded image from the source material (preserving text verbatim in standalone mode, or following the upstream subject-pedagogy skill's restructured instructional flow when paired). Classify the core teaching material by **genre category** (`古诗词意境类` / `写景抒情散文与文言类` / `叙事记人类` / `议论说理类` / `说明状物类` / general).
2. **Proactively propose a Selective Scene & Multi-Mode Illustration (`核心页配图 + 版式选项`) plan before generating HTML**:
   - **Never silently skip illustrations** on imagery-rich texts (`古诗词`, `文言文`, scenic prose), **and never blindly illustrate every slide**.
   - Unless the user has already stated their exact plan or explicitly opted out ("不需要配图"), **proactively ask/confirm with the user** before building the final HTML:
     - **Selective target slides (~30%–45% key-slide cap)**: Recommend **only the core scene-bearing slides** (for `古诗词`: Cover/情境导入, Full-Poem Recitation 主舞台, and Upper/Lower Stanza or Core Imagery Appreciation 上下阕/核心意象品析页; explicitly keep pronunciation, recitation drills, literary facts, comparison tables, and plain inquiry/quiz slides as clean unillustrated xuan-paper pages) and confirm granularity (one scene per key slide vs. stanza/clause scene transitions `景随诗转`);
     - **Selectable visual layout mode (`配图呈现方式选项`)**: Present clear layout choices instead of forcing boxed side-panes:
       1. **`全屏平铺意境背景` (Recommended Default for `古诗词` & scenic pages)**: Full-screen background painting with **45%+ Eastern negative space (`东方留白构图`)** + soft directional paper-mist scrim (`字在画中而绝不压字乱眼`), plus live mode switching in settings;
       2. **`无框宣纸羽化画卷` (`Frameless Feathered Scroll`)**: Edge-to-edge unframed artwork softly dissolving into the xuan-paper background via gradient mask (zero rectangular box borders);
       3. **`独立分栏画窗` (`Left/Right or Top/Bottom Split Pane`)**: Dedicated side-by-side visual pane (suited for dense prose line-by-line translation, structural diagrams, or explicit user preference);
       4. **`纯净素笺无图` (`Pure Typography`)**: Clean theme-tinted xuan-paper typography with zero generated images.
     - **Preferred art style**: Match poem/text temperament (e.g., `宋韵留白水墨`、`苍茫边塞水墨设色`、`青绿山水`、`古典淡彩工笔`).
   - If the user opts out of illustrations, cleanly omit illustration generation and render pure xuan-paper layouts without empty placeholders.
3. **Generate offline negative-space visuals & build the single-file HTML**: For confirmed target slides, craft historically faithful, **text-free** prompts (enforcing **45%–55% directional negative space** for full-bleed/feathered modes), embed compressed Base64 assets, and wire the runtime **`配图版式切换`** control inside the corner settings popover alongside `纯图赏景`.
4. **Verify against the Delivery Checklist**: Confirm text/canonical accuracy, key-slide restraint (zero repetitive side-box spam on plain inquiry/drill pages), effortless 4K text legibility inside negative-space zones, smooth runtime layout switching, zero obstructive overlays, and 100% offline readiness.

## Core Standards

### 1. Text Fidelity & Upstream Subject-Skill Override (`主从覆盖协议`)

- **Standalone mode (default — strict verbatim preservation)**: When running standalone without an upstream subject-design skill or user edit request, preserve 100% of the original text word-for-word and punctuation-for-punctuation (titles, body copy, poems, classical passages, annotations, questions, options, analysis, answers, and slide order) without rewriting, summarizing, deleting, or fabricating copy.
- **Paired upstream subject-skill mode (`主从覆盖协议`, e.g., with `junior-chinese-courseware`)**: Defer instructional copy polishing, fragmented-slide consolidation, and subject-specific interactive highlights to the upstream subject skill, while still keeping **canonical literary originals (textbook excerpts, classical passages, poems, factual glosses)** 100% accurate.
- **No silent deletions to fit one screen**: Never drop valid teaching content to chase visual minimalism. When content is dense, rely on viewport-relative scaling and clean native vertical scrolling (Standard #4).
- **Clean UI control labels**: Keep newly added UI chrome labels concise and functional (e.g., `A- / A+`, `全屏`, `纯图赏景`, `配图版式`, `氛围动效开关`, `导入范读音频`), and never expose font names or layout jargon on student-facing buttons.

### 2. Calibrated Auto-Scaling Typography (Viewport-Relative)

Never hardcode small fixed pixel sizes that look cramped on laptops or tiny on 4K displays. Read the active stage viewport on load, `resize`, and `fullscreenchange`, and scale all text proportionally from a calibrated 4K smartboard reference (`1707x960` CSS viewport at DPR 2.25, physical `3840x2160`):

- **Baseline floor (notes, pinyin, tags, captions)**: `4.17%` of effective height (`40px` at `1707x960`)
- **Body text (analysis, tables, options)**: `4.58%` of effective height (`44px` at `1707x960`)
- **Emphasis / literary text (poems, key quotes, core questions)**: `5.83%` of effective height (`56px` at `1707x960`)
- **Slide title (when present in the source)**: `5.83%` of effective height (`56px` at `1707x960`)
- **Cover / Hero display (cover title, author name)**: `7.50%` of effective height (`72px` at `1707x960`)

Compute effective scale dynamically:

```javascript
const effH = Math.min(stageHeight, stageWidth * 0.5625);
const autoScale = Math.max(0.62, effH / 960);
const finalScale = autoScale * userScale; // userScale adjustable via A-/A+ (0.70 to 1.40)
```

Use a three-tier Chinese font stack:

- Display and headings: `"Source Han Serif SC", "Noto Serif SC", "Songti SC", "STSong", serif`
- Literary and poetry text: `"Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif`
- UI controls and analysis: `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`

### 3. Zero-Chrome Full-Bleed Layout & Merged Settings Popover

Maximize teaching content area and treat the screen as a classroom board rather than a conference talk deck:

- **De-chrome headers without deleting source titles**: Do not wrap slides in bulky fixed top title banners or invent extra section headers. Put texts, sentences, imagery, and interactive cards directly on the canvas. When the source slide already contains a title or heading, keep its exact original wording integrated cleanly into the canvas rather than discarding or rewriting it; never fabricate new titles where the source has none.
- **No permanent topbar; tuck slide outline, visual layout switcher & toggles into settings popover**: Do not reserve a persistent top toolbar strip. Place a single translucent floating settings trigger button (`⚙`) in an unobtrusive screen corner (low opacity until hovered or tapped). Clicking it opens a compact frosted-glass floating popover containing:
  - `A- / A+ / 重置自动字号`
  - `目录跳转` (slide outline/jump)
  - `配图版式切换` (`全屏铺底` / `无框羽化` / `分栏画窗` / `纯字素笺` — live CSS mode switch across illustrated slides)
  - `纯图赏景` (fades foreground text/cards out cleanly so students appreciate the unobscured full-screen scene; tap anywhere or exit pill to restore)
  - `导入范读音频` (when applicable)
  - `氛围动效开关` & `高对比投影模式`
  - `教师备注抽屉`, `更换当前画面`, `重置互动进度`, `导出离线单文件`, and `全屏切换`
  Clicking outside closes the popover immediately.
- **Hide bottom navigation/outline bar in fullscreen**: Hide any footer navigation or bottom outline strip completely in fullscreen (`:fullscreen`, `:-webkit-full-screen`, `body.is-fullscreen`). Support page navigation via keyboard arrows/Space, touch swipe left/right, and subtle low-opacity edge chevrons on the left and right edges.

### 4. Clean Overflow Scrolling (Strictly No Floating Scroll-Down Hint)

Large classroom fonts (44px body, 56px poetry) naturally cause dense slides to exceed one screen height. Never clip or shorten overflowing content, and **never obstruct the screen with scroll prompts**:

- Set the outer stage wrapper to `display: block; min-height: 0; overflow-y: auto; scroll-behavior: smooth;` and the inner slide container to `min-height: 100%; height: auto; overflow-y: visible;`.
- **Strictly forbid floating scroll-down hints**: Do **NOT** render any floating bottom pill, badge, toast, or bouncing arrow such as `↓ 下滑查看更多内容`, `向下滑动`, or `Scroll for more`. Floating scroll hints block text and artwork on classroom boards. Rely strictly on clean, unobstructed native smooth scrolling (touch swipe / mouse wheel).

### 5. Multi-Mode Visual Layout Architecture & Key-Slide Restraint (`四态配图版式 + 核心页点睛不泛滥`)

Never force every slide into a mechanical rounded side-box! Match visual placement to genre aesthetics and classroom pacing:

- **Key-Slide Restraint Rule (`配图密度克制红线：约 30%–45% 核心页点睛，严禁页页塞图`)**:
  - **Do NOT attach an illustration to every slide**, and **never recycle the same 2–3 images repeatedly across consecutive analytical slides** just to fill a side column.
  - **Illustrate ONLY core scene-bearing slides** (typically `30%–45%` of total slides):
    - Cover / poetic atmosphere opening (`封面 / 情境入境页`);
    - Full-poem or key-passage recitation stage (`全诗诵读主舞台`);
    - Core imagery / stanza scene appreciation or spatial shift pages (`上下阕意境品读 / 核心意象赏析页`).
  - **Keep the remaining `55%–70%` of slides unillustrated (`纯净素笺页`)**: Word pronunciation (`字音米字格`), recitation/cloze drills (`背诵默写闯关`), literary facts, rhetorical/wording contrast labs, multi-poem comparison tables, general inquiry syntheses, and quizzes MUST use calm, bespoke xuan-paper surfaces (`--canvas-bg`) without side-box clutter. (Author slides may optionally include one portrait softly blended on that single biography page only.)
- **Four Runtime-Switchable Visual Layout Modes (`body[data-visual-mode]` 四态支持)**:
  1. **`full-bleed` — 全屏平铺意境背景（Default for `古诗词` & Scenic Slides）**:
     - The visual scene fills `100%` of the slide viewport (`position: absolute; inset: 0; z-index: 0`) with **zero border, zero rounded box, and zero drop-shadow**.
     - **Eastern Negative-Space Alignment (`字居留白，画景通透`)**: Place the foreground poem/workbench (`z-index: 2`) inside the artwork's **45%–55% negative-space zone** (`is-space-right`, `is-space-left`, or `is-space-top`), backed by a **directional paper-mist gradient scrim (`.scene-mist-scrim`)** that blends `--canvas-bg` (`0.84–0.92` alpha) smoothly behind the typography while leaving `0.0–0.10` alpha over the concrete scenic focal side—paired with light translucent frosted xuan-paper cards (`rgba(255, 253, 249, 0.78)` + subtle `backdrop-filter: blur(8px)`) when needed so 4K text is razor-sharp without destroying full-screen immersion.
  2. **`feather-blend` — 无框宣纸羽化画卷**:
     - Artwork anchors edge-to-edge along one half of the stage (`width: 52%–58%`, zero frame/shadow) and dissolves seamlessly into the `--canvas-bg` paper surface via CSS `mask-image: linear-gradient(...)`—evoking classical ink-wash scroll mounting.
  3. **`split-pane` — 独立分栏画窗**:
     - Left/Right (`~42% : 58%`) or Top/Bottom non-overlapping split layout. Use as default **only** when dense clause-by-clause prose annotations (`文言文长段疏通`), technical schematics, or explicit user choice call for strict side-by-side separation; keep available as a runtime switch option on illustrated slides.
  4. **`text-only` — 纯净素笺模式**:
     - Hides scene layers cleanly and centers the typography workbench across the xuan-paper canvas.
- **100% offline Base64 multi-media (`Image + GIF + <= 5s Video`) with strict 3-play discipline**:
  - **Static images**: Compress to JPEG/PNG (max 1440px for full-bleed 16:9 scenes, quality ~78) and embed offline as Base64 data URIs.
  - **Animated GIFs — strictly 3 plays only (`仅播放 3 次`)**: Preserve offline as `data:image/gif;base64,...`, compute single-loop frame duration, and **freeze cleanly onto a static `<canvas>` snapshot after 3 complete plays** (provide a subtle corner `↻ 重播` button for manual 3-play re-trigger).
  - **Short videos (`.mp4 / .webm`) — `<= 5.0s` duration cap & strictly 3 plays only (`视频 ≤ 5s，仅播放 3 次`)**: Every embedded/imported clip must be **`<= 5.0s`**, must **never** carry an infinite `loop` attribute, and must **pause cleanly after 3 plays** (with manual `↻ 重播` on demand).

### 6. Classical Poetry Artistic Conception & Genre-Driven Scene Presence (`古诗词意境美专项与分文体场景感` — Subordinate to Teaching Content)

#### A. Classical Poetry Special Standard (`古诗词专项：以具象场景支撑意境美`)

Classical Chinese poetry (`绝句、律诗、词、曲`) relies on **"言有尽而意无穷 — 借具象之物象（象），造可感之画境（境），达深沉之诗心（情）"**. Every poetry courseware must actively embody poetic artistic conception (`意境美`) through concrete visual scenes rather than generic decoration or dry bullet boxes:

1. **Concrete Poetic Imagery Grounding (`具象物象还原，拒绝空泛风景贴图`)**:
   - Extract the poem's **exact concrete imagery (`核心物象群`)**, **season/time & light temperature (`时令天色与冷暖光影`)**, **spatial scale (`空间阔狭远近`)**, and **subtle human silhouette (`微小人物处境剪影`)** directly from the verses:
     - *Frontier & Martial Poetry (`边塞词诗`, e.g., 千嶂、长烟落日、孤城、羌管、霜营)*:Vast overlapping arid ridges, winding smoke against a low crimson-ochre dusk sun, shuttered rammed-earth fortress gates, transitioning to frost-silvered garrison tents and a lone sleepless figure under cold starlight.
     - *Landscape & Hermitage Poetry (`山水田园诗`)*: Misty river expanse, solitary bamboo raft, emerald peaks, temple eaves or thatched cottage half-hidden in clouds.
     - *Lyric Parting & Nostalgia Poetry (`怀人羁旅/婉约词`)*: Rain-washed courtyard steps, swaying wutong/willow branches, warm solitary window lamp against cool night mist, receding sail on horizon water.
   - Keep human figures **small and atmospheric (`5%–10%` distant silhouette or back view)** to convey poetic solitude/grandeur without turning into modern character close-ups.
2. **Mandatory Eastern Negative-Space Composition (`东方留白构图铁律 — 45%–55% 留白区`)**:
   - Every full-bleed (`16:9`) poetry illustration prompt **MUST** explicitly enforce **asymmetric Chinese painting composition (`马一角、夏半边` 虚实相生构图)**:
     - **Concrete Scenic Zone (`45%–55%` on one side)**: Concentrate mountains, fortress, pavilion, trees, boat, or sunset horizon clearly on the designated scenic side (e.g., left `45%` when text is aligned right `is-space-right`, or right `45%` when text is aligned left `is-space-left`, or lower/upper panoramic band for brief couplets).
     - **Open Poetic Negative Space (`45%–55%` on the text side)**: Compose expansive, calm negative space—drifting mist, pale sky wash, tranquil river/lake water, desert haze, snow expanse, or xuan-paper ink fade—with **low local contrast and zero busy branches/buildings** directly behind the foreground poem!
     - Pair with `.scene-mist-scrim` so the verses rest naturally inside the painting's negative space (`诗在画中留白处，画衬诗情不乱眼`).
3. **Scene Evolution Across Stanzas & Verses (`景随诗转：阕际/句际画境与光影演进`)**:
   - When a poem shifts space, time, or emotional temperature (such as **上阕写白昼/黄昏阔景 → 下阕转寒夜/孤灯内省**, or **远景群山 → 近景孤舟**), bind double-buffered full-bleed background layers (`data-media-key` + `data-cam="pull-wide|push-center|pan-right..."`) onto stanza tabs or verse triggers:
     - Stepping from upper stanza to lower stanza smoothly cross-dissolves (`900–1100ms`) both the full-bleed scene painting and subtle CSS color-temperature accents (`暖赭暮色 → 清霜冷靛`) while gently gliding focal depth.
4. **Two-Step Imagery Appreciation (`意象点染两步法：先入画境，再析诗心`)**:
   - On poetic imagery appreciation slides, render core imagery words (`意象词`) inside the poem as interactive touch tokens:
     - **Step 1 (Enter the Scene `直观入境`)**: Clicking an imagery token smoothly transitions or gently pushes the full-bleed background camera toward that concrete scene/detail (with one-tap `纯图赏景` ready if the teacher pauses to ask *"大家看这幅画面，给你什么感受？"*).
     - **Step 2 (Unfold Poetic Meaning `点亮赏析`)**: Clicking the translucent rice-paper analysis card reveals the concise progression (`意象特征 → 营造意境 → 寄托情感`) without crowding out the background vista.
5. **Whisper-Quiet Poetic Micro-Atmosphere (`克制的诗境微气韵层`)**:
   - Optionally layer ultra-low-opacity offline CSS/Canvas poetic ambience matched to the poem (e.g., sparse drifting frontier haze, faint frost motes, gentle river mist), strictly subtle, never obscuring characters, and immediately pausable via `氛围动效开关`.

#### B. Other Genre Categories (`其他文体场景感规范`)

- **Scenic & Classical Prose (`写景抒情散文与文言游记`)**: Use `full-bleed` (with negative space) on recitation/appreciation slides, and allow either `full-bleed` (wide negative-space scroll) or `split-pane` / `feather-blend` on dense clause-by-clause translation (`疏通文意`) slides, synchronizing `push / pull / pan` camera glides with spatial movement (`移步换景`).
- **Narrative & Character (`叙事记人类`)**: Ground key temporal/spatial turning points with selective scene shifts while keeping character/plot analysis workbenches crisp on xuan-paper surfaces.
- **Argumentative & Expository (`议论说理类 / 说明状物类`)**: Prefer clean editorial weighing/reasoning flow visuals or coordinated offline SVG spatial schematics (`split-pane` or centered workbench) rather than decorative landscape backgrounds.
- **Restraint Guardrails (`防喧宾夺主底线` — Mandatory Across All Genres)**:
  - **Teacher-stepped, settle-on-arrival & 3-play cap**: Camera glides trigger only on page turn or explicit teacher click/tap and settle smoothly to rest; GIFs and `<= 5s` videos stop automatically after **3 plays**.
  - **Instant quiet toggle**: Wire camera glides, GIFs, videos, and ambient motion to `氛围动效开关` in the floating settings popover (and honor `prefers-reduced-motion`).

### 7. Proactive, Selective & Negative-Space Illustration (`配图`) Workflow

- **Proactively confirm selective slides & layout mode before building**:
  - When source slides lack real scene visuals (especially `古诗词` and `文言文`), ask/confirm with the user: (1) the **selective key slides** (~`30%–45%` cap, never every slide), (2) the **visual layout mode** (recommending `全屏平铺意境背景` for `古诗词`, while offering `无框宣纸羽化` / `分栏画窗` / `不配图`), and (3) **art style**—unless the user already specified them.
  - Illustrate **only the confirmed core scene slides**; never pad remaining inquiry or exercise slides with redundant pictures.
- **Craft historically faithful, text-free, negative-space prompts (`无字 + 时代考据 + 45%+ 东方留白`)**:
  - Read the exact verses/clauses of each targeted slide or stanza.
  - Specify dynasty architecture/attire/implements accurately, enforce **pure text-free imagery** (strictly forbid Chinese characters, calligraphy, poem inscriptions, red seals, or watermarks inside the generated image), use `16:9` widescreen aspect ratio for `full-bleed` scenes, and **explicitly specify which half (`left 50%` or `right 50%`) must remain calm atmospheric negative space (mist, sky, water, pale ink wash)** matching that slide's `.is-space-left` / `.is-space-right` text placement.
- **Seamless double-buffered transitions**:
  - Cross-dissolve between two stacked `.bg-layer` elements (`opacity` `900ms ease` + `transform` `1350ms cubic-bezier(0.22, 1, 0.36, 1)`) so switching stanzas, clauses, or slides never flashes white.

### 8. Student-Facing Purity and Classroom Pacing (Presentation Mechanics Only)

- **No fabricated teacher prompts on student slides**: Never invent or display AI meta-instructions (such as "guide students to click...") on the main student screen. Preserve any source speaker notes inside the collapsed teacher-notes drawer.
- **Reveal after oral questioning (visibility only)**: Keep translations, imagery deductions, and exercise answers collapsed by default—updating the scene first on imagery/clause tap, and revealing text explanations on explicit card tap.
- **Multi-toggle reading aids**: Render rhythm slashes (`/`), rhyme/stress marks, or pinyin ruby annotations as independent combinable toggles without corrupting the base text.
- **Smartboard durability**: Wrap all `localStorage.getItem` / `JSON.parse` calls in `try/catch` so corrupted cache never breaks navigation or interactivity.

## Delivery and Verification Checklist

Before handing over any HTML courseware file, verify:

- **Text & canonical fidelity**: In standalone mode, all text matches the source verbatim; in paired upstream subject-skill mode (`主从覆盖协议`), canonical literary originals are 100% accurate and all valid teaching stages are preserved.
- **Key-slide restraint (`拒绝页页配图`)**: Illustrations appear **only** on core scene/atmosphere slides (~`30%–45%` of the deck, zero repetitive side-box spam across plain inquiry/drill pages); non-illustrated slides use clean, intentional `依文定调` xuan-paper layouts.
- **Full-bleed poetic immersion & 4-mode switchability**: For `古诗词`, illustrated slides default to **`full-bleed` 全屏平铺意境背景** with **45%+ negative space + `.scene-mist-scrim`** so foreground verses never clash with busy details (`字在画中而绝不压字乱眼`), AND `配图版式切换` (`全屏铺底 / 无框羽化 / 分栏画窗 / 纯字素笺`) + `纯图赏景` in the settings popover switch cleanly at runtime.
- **Multi-media discipline (`限播 3 次 + 视频 ≤ 5s`)**: Every GIF and video stops cleanly on a still frame after **at most 3 plays**, every video clip is **`<= 5.0s`**, camera glides settle on arrival, and `氛围动效开关` pauses all motion immediately.
- **Zero obstructive overlays & 100% offline readiness**: All visuals are embedded as offline `data:...;base64,` URIs; **zero** floating scroll-down hints (`↓ 下滑查看更多内容`), no permanent topbar, hidden footer in fullscreen, and smooth native vertical overflow scrolling when fonts are enlarged.

## Gotchas

- **Putting a boxed side-illustration on almost every slide (`页页单框拎图、审美疲劳`)**: Never slap a rounded `.visual-stage-pane` side-card onto 80%–90% of slides or reuse the same few images across inquiry/drill pages. Restrict illustrations to ~`30%–45%` core poetic/scene slides, default `古诗词` to **full-bleed background (`全屏平铺意境背景`)**, and leave analytical/exercise pages on calm xuan-paper backgrounds.
- **Full-bleed backgrounds with zero negative space (`满屏繁杂细节导致压字乱眼`)**: Generating a edge-to-edge busy landscape and dropping text straight over dark trees/buildings ruins 4K readability. Always prompt for **45%–55% directional negative space (mist, sky, water, xuan-paper wash)** on the text side AND apply a soft directional `.scene-mist-scrim`.
- **Hardcoding a single rigid image layout without user options**: Always offer layout choices (`全屏铺底` / `无框羽化` / `分栏画窗` / `不配图`) before generating HTML, and include the live `配图版式切换` toggle inside the corner `⚙` popover.
- **Generic stock scenery disconnected from the poem (`空泛套图无意境`)**: Never generate vague "ancient mountains" for every poem. Ground prompts in the poem's exact concrete imagery (`物象`), time of day (`暮色落日 vs 霜夜孤灯`), and emotional temperature (`景随诗转`).
- **Infinite-looping GIFs or >5s videos (`动图/视频无限循环抢戏`)**: Never leave an animated GIF running infinitely or put `loop` on `<video>`, and never embed videos longer than `5s`. Enforce `<= 5.0s` video duration and freeze both GIFs (`<canvas>` snapshot) and videos (`pause()`) after **3 plays**.
- **Obstructive floating scroll-down hints**: Never add bottom floating `↓ 下滑查看更多内容` pills or bouncing scroll indicators; rely strictly on native smooth scrolling.
- **Baked-in text or seals inside generated illustrations**: Always forbid Chinese characters, poem calligraphy, red stamps, or watermarks inside generated artwork so AI garbled text never pollutes the scene.
- **Flashing during stanza/clause scene switches**: Cross-fade between double-buffered `.bg-layer` elements rather than abruptly swapping a single `background-image`.
- **Flex height clipping**: Always use `display: block; overflow-y: auto` on `.stage-wrap` and `min-height: 100%; height: auto; overflow-y: visible` on `.slide-card`.
- **Portrait photo distortion**: On author biography pages, anchor vertical portraits cleanly (`object-position: center 15%`) with soft edge feathering (`mask-image`) rather than stretching or cropping faces across 16:9 containers.
