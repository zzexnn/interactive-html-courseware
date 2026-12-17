---
name: interactive-html-courseware
description: Teacher-centric classroom design director & 4K interactive HTML courseware skill. Designs slide sequences, question-led step animations, and non-blank tactile reveal cues from a real teacher's live teaching perspective (站在教师真实授课视角设计设问引导、步进防剧透与无字可点击暗示，拒绝结论前置与空白死区). Unleashes HTML's visual & motion advantages via uncapped standalone AI illustrations (canary-probed for highest visual quality) + built-in HTML5 Canvas dynamic light/mist/particle stages (严禁手搓大段具象SVG，无生图额度时自动输出Canvas动态光影HTML + images热替换目录 + 配图Prompt清单), and uses chunked template assembly (assemble_courseware.py) to eliminate 5-minute stream timeouts. Enforces screen-fullness-first pagination (75%–88% occupancy, minimal scroll on knowledge slides), bare-question headers, standalone summary slides (课堂小结独立成页), faithful analytical rewriting, converged settings with eye-icon slide hiding, and a dedicated full-screen 16:9 thumbnail slide-reordering workspace with save prompts.
file_names:
  - README.md
  - scripts/assemble_courseware.py
  - templates/shell.html
  - templates/base_courseware.css
  - templates/atmosphere_engine.js
  - templates/deck_runtime.js
---
# interactive-html-courseware

Design, choreograph, and build **4K classroom touch-screen interactive HTML courseware**—thinking first and foremost like an **experienced classroom teacher leading a live lesson (`站在讲台授课教师视角思考的设计导演`)**, backed by **pre-built 4K runtime templates (`./templates/`) and chunked assembly (`./scripts/assemble_courseware.py`)** so builds never hit single-turn stream timeouts.

> **Core Philosophy — Think Like the Teacher at the Podium & Prioritize Maximum Visual Quality**:
> 1. **Chunked Template Assembly — Zero `5m0s` Stream Timeouts (`预置底座模板 + 分批写页组装`)**: Never re-type boilerplate 4K CSS/JS or output a giant monolithic `.html` / builder script in one `write_file` call. Write `manifest.json` + **3–4 small slide chunk files (`slides_01_*.html` .. `slides_04_*.html`, `<= 300` lines per call)** + lightweight `custom.css`/`custom.js`, then run `assemble_courseware.py` to compile in `< 1s`.
> 2. **Highest Visual Quality First: Canary-Probed Uncapped AI Art + Built-In HTML5 `<canvas>` Motion Stage + Hot-Swap Prompt Pack (`效果最高优先：单图探活、有额度不设上限、严禁手搓丑陋大段SVG、无额度直出补图清单`)**:
>    - **Ban hand-coded representational SVGs**: Never draw landscapes or human portraits with multi-hundred-line `<svg><path>` code (keep any UI/diagram icon `<svg>` `<= 30` lines). Use built-in **HTML5 `<canvas>` + CSS volumetric light/mist/particle presets (`data-atmo="..."`)**—the same technology behind code-driven motion videos.
>    - **1-Image Canary Probe → Uncapped Standalone Art**: Test `image-generator` with **1 cover image first**. When quota is available, **do NOT cap image count and do NOT merge cards into composite sheets**—generate dedicated standalone high-resolution illustrations in steady batches of `3–4`. When `429 RESOURCE_EXHAUSTED` hits, **stop `image-generator` immediately within 5 seconds** (no retries, no asking the user, no external APIs) and let `assemble_courseware.py` output `<标题>_交互式课件.html` + `images/` + `<标题>_配图生成清单.md` (auto-detecting `.png/.jpg/.jpeg/.webp` on `F5` refresh + 1-click single-file Base64 baking inside `⚙` settings).
> 3. **Question-First Inquiry & Zero Spoiler Upfront (`每页必有设问引入，严禁结论前置与维度剧透`)**: Pose a clear question first; hide multi-angle dimension/point titles alongside explanations inside `.reveal-slot` supporting both nonlinear touch tap and sequential clicker (`ArrowRight / PageDown / Space`).
> 4. **Tactile Non-Verbal Reveal Affordance (`去文字提示但留图形暗示，严禁待揭晓区一片空白`)**: Never hide regions as `opacity: 0` empty voids—always use `.reveal-slot` with dashed/frosted silhouettes + quiet `①②③` / SVG reveal icons + header step dots (`○ ○ ○`).
> 5. **Theme-Authentic Visual Direction & Screen-Fullness-First Pagination (`依主题造境、先填满单屏 75%–88% 再拆页、知识点页严控下滑`)**: Match palette and motion stage strictly to the subject's true era/genre (`classical-jade`, `classical-frost`, `red-monument`, `warm-realism`, `stark-woodcut`, `modern-editorial`—never slapping classical ink-wash onto Red/modern/science topics!). Fill each screen to `75%–88%` before splitting (`12–16` terms per grid, whole short paragraphs per comprehension slide, 2-column/horizontal rows for knowledge points) while keeping knowledge slides at `0px` scroll (`<= 15%–20%` max micro-tolerance for indivisible sets).
> 6. **One Question Per Slide, Bare-Question Headers, Faithful Rewriting & Standalone Summary (`一页一问、问题直作唯一标题、解析改写降重、【课堂小结】独立成页`)**: Split distinct progressive inquiry questions into separate slides; make the bare question the sole top header (ban `【破题设问】`/`"追问："`/`"问题一"` prefixes); keep canonical primary texts 100% verbatim while rewriting source lesson-plan commentary freshly; place `课堂小结` on its own dedicated closing slide.
> 7. **Converged `⚙` Settings, Eye-Icon Hiding & Full-Screen `16:9` Slide Sorter**: Keep `纯图赏景 (V)`, `🖼 导入 images 配图并导出单文件`, per-slide Open/Closed Eye hiding, and `调整页面顺序` (`#slideSorterModal` with live `16:9` thumbnails + unsaved-change save prompts) strictly inside `⚙` settings.

## Required Execution Workflow

1. **Audit source material, theme spirit & cognitive sequence**:
   - Determine the true thematic aesthetic (`classical-jade`, `classical-frost`, `red-monument`, `warm-realism`, `stark-woodcut`, or `modern-editorial`).
   - Honor authentic classroom cognition (literal passage疏通/comprehension **before** overall structure mapping `整体感知`; standalone `【课堂小结】` slide at close).
   - Rewrite source commentary into concise blackboard-grade phrasing while keeping primary texts 100% verbatim accurate.
2. **Probe image quota with 1 Canary image & handle visuals**:
   - Reuse strong source images first. When AI illustrations are needed, invoke **1** `image-generator` subagent (cover slot) to test quota:
     - **Success**: Generate all needed standalone illustrations without artificial count caps in batches of `3–4` into `<scratch_dir>/deck_build/images/`.
     - **`429 RESOURCE_EXHAUSTED`**: Immediately stop calling `image-generator` and rely on `data-atmo` HTML5 `<canvas>` motion stages + `data-img-slot` hot-swap slots + auto-generated `<标题>_配图生成清单.md`.
3. **Write `manifest.json` & chunked slide files (`<= 300` lines per `write_file` call)**:
   - In `<scratch_dir>/deck_build/`, create `manifest.json` (including curated Chinese & English prompts in `image_slots` for every `[data-img-slot]`), optional `custom.css` / `custom.js` (for this lesson's Bespoke Signature Highlight), and **3–4 small slide HTML chunks** (`slides_01_*.html` .. `slides_04_*.html`).
   - Run `python "<skill_dir>/scripts/assemble_courseware.py" --build-dir "<scratch_dir>/deck_build"` to inject `./templates/` (`base_courseware.css`, `atmosphere_engine.js`, `deck_runtime.js`, `shell.html`), compress available images, and emit the final courseware package in `< 1s`.
4. **Verify against the Delivery Checklist**:
   - Zero `[AUDIT WARN]` messages from `assemble_courseware.py`;
   - Rich `data-atmo` dynamic `<canvas>` stages + `data-img-slot` wiring (zero plain white-card monotony, zero mismatched ink-wash, zero broken image icons, zero hand-coded multi-hundred-line SVGs);
   - `75%–88%` screen fullness before splitting, `0px` scroll on knowledge slides, hidden dimension names inside `.reveal-slot`, bare-question headers, standalone `课堂小结`, working eye-hide, `16:9` Slide Sorter save prompt, and `./images/` hot-loading + `⚙` single-file bake/export.

## Built-In Template & Runtime Contract (`./templates/`)

`assemble_courseware.py` automatically provides:

- **`data-atmo` HTML5 `<canvas>` Presets**: `song-landscape`, `song-dawn`, `song-dusk`, `season-spring`, `season-summer`, `season-autumn`, `season-winter`, `frost-moon`, `red-monument`, `warm-cinema`, `stark-woodcut`, `modern-blueprint` (animating smoothly at 60fps on the active slide only, sleeping on inactive slides).
- **`data-img-slot="<slot>"` Auto-Loader & Baker**: Uses Base64 from `#embeddedImagesData` if present; otherwise probes `./images/<slot>.{png,jpg,jpeg,webp}` silently on page load (showing zero broken icons when absent, fading in seamlessly on `F5` once saved). Clicking `⚙ → 🖼 导入 images 配图并导出单文件` compresses user-selected images via browser `FileReader` + `<canvas>` and downloads a 100% standalone `.html` file.
- **Core Layout & Reveal Classes**: `.cover-atmospheric-stage` (`.is-dark-hero`), `.slide-stage-shell`, `.slide-head-bar` (`.is-frosted-bar`), `.slide-title-compact`, `.slide-question-title`, `.dual-figure-stage` (`.poetic-watermark`), `.contrast-duality-grid`, `.scenic-aspect-grid`, `.jingyi-scenic-wrap`, `.pron-dense-grid`, `.two-col-grid`, `.lex-compact-row`, `.reveal-slot` (`.is-glass-slot`, `.slot-cue`, `.slot-content`, `.slot-dim-title`, `.slot-body`).
- **Converged `⚙` Controls & Sorter**: Eye-icon hiding keyed by stable `data-slide-id`, dynamic visible page counter, `纯图赏景 (V)`, `教师备注抽屉 (N)`, and `#slideSorterModal` (`16:9` live thumbnail drag/button reordering + `#sorterSaveBanner` + `#sorterExitGuard`).

## Gotchas

- **Monolithic `write_file` causing `5m0s` stream timeout**: Never write all 25+ slides or re-type base CSS/JS in a single tool call! Always split slides into `slides_01..04.html` (`<= 300` lines each) and run `assemble_courseware.py`.
- **Hand-coding large representational SVGs when image quota runs out**: Never draw stick-figure portraits or 500-line SVG mountains! Use `data-atmo` `<canvas>` presets + `.poetic-watermark` + `data-img-slot` + auto-emitted `<标题>_配图生成清单.md`.
- **Firing 10+ `image-generator` subagents blindly before checking quota**: Always send **1** Canary image first; if `429`, stop immediately in 5s; if successful, generate all standalone visuals uncapped in batches of `3–4`.
- **Splitting slides prematurely while leaving half the screen empty**: Fill each screen to `75%–88%` occupancy first (`12–16` vocabulary items on 1 slide, natural paragraphs per comprehension slide, 2-col knowledge rows), while avoiding long vertical scroll on knowledge slides.
- **Exposing multi-dimension titles upfront or leaving `opacity: 0` blank voids**: Hide dimension names inside `.reveal-slot > .slot-content` and keep `.slot-cue` visible until revealed.
- **Double headers, `【破题设问】` prefix clutter, or tucked-away `课堂小结`**: Make the bare question the sole header, and always give `课堂小结` its own standalone closing slide.
