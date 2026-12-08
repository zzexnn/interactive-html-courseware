---
name: interactive-html-courseware
description: Frontend UI, proactive illustration (配图), and presentation skill for building or upgrading 100% offline, 4K touch-screen-ready interactive HTML classroom courseware (from PPT/PPTX/PDF/lesson plans or existing HTML slides). Proactively checks for missing visuals—especially on Classical Chinese (文言文), poetry (古诗词), and literary slides—and asks the user to confirm targeted offline background illustrations per slide, per sentence, or per animation step. Strictly modifies visual layout, typography, styling, imagery, and frontend interactions only—never alters, rewrites, summarizes, expands, or deletes the original text content unless explicitly requested.
---
# interactive-html-courseware

Build or upgrade 100% offline, single-file interactive HTML courseware calibrated for 4K classroom touch screens and multi-resolution laptops.

> **Scope Boundary (Frontend UI & Visuals Only)**: This skill governs **visual design, layout, typography, targeted illustration (`配图`), and interactive presentation mechanics only**. It must **never** modify the original teaching text unless the user explicitly asks to edit content.

## When to Use

- Converting a PPT/PPTX, Google Slides deck, PDF, or lesson plan into an interactive HTML courseware while preserving all original text verbatim
- Upgrading or redesigning the frontend UI, layout, typography, or interactive pacing of an existing classroom HTML slideshow for 4K smartboards, projectors, or laptops
- Adding targeted illustrations (`配图`) for specific slides, Classical Chinese (`文言文`) / poetry (`古诗词`) scenes, individual sentences within a slide, or animation/reveal steps based on the slide's existing text
- Refining typography scaling, full-screen chrome, overflow scrolling, or reveal interactions without altering lesson copy

## Required Execution Workflow

Follow these steps in order every time this skill runs:

1. **Audit source content verbatim**: Read every slide, sentence, title, note, and existing embedded image from the source material without rewriting, summarizing, or dropping any text.
2. **Proactively check & confirm illustrations (`配图`) before generating HTML**:
   - **Never silently skip illustrations** just because the user did not explicitly type the word "配图".
   - Inspect whether slides lack real imagery—especially **文言文 (Classical Chinese)**, **古诗词 (Classical Poetry)**, literary reading/scene appreciation pages, and author pages.
   - Unless the user has already stated their exact illustration plan or explicitly opted out ("不需要配图"), **proactively ask the user** before building the final HTML:
     - Whether to generate illustrations (`配图`) and which slides to illustrate (propose a concrete recommended list of slides based on the content);
     - For multi-sentence / multi-scene slides (e.g., 文言文分句赏析、古诗名句页), whether to use **one background per slide** or **separate backgrounds per sentence / animation step**;
     - Preferred art style (e.g., 国风水墨、古典工笔、电影写实).
3. **Generate offline visuals & build the single-file HTML**: Generate the user-confirmed illustrations as clean, text-free Base64 JPEG backgrounds, then assemble the interactive HTML strictly following all Core Standards below.
4. **Verify against the Delivery Checklist**: Confirm verbatim text fidelity, confirmed illustrations embedded and switching cleanly, zero obstructive overlays, and 100% offline readiness.

## Core Standards

### 1. Strict Text Fidelity (Frontend-Only Rule — Highest Priority)

This rule takes precedence over every aesthetic or layout preference below:

- **Verbatim preservation**: Preserve 100% of the original text word-for-word and punctuation-for-punctuation—including titles, body copy, poems, classical passages, source annotations/pinyin, questions, options, analysis, answers, citations, and slide order.
- **No rewriting, polishing, summarizing, or expanding**: Never paraphrase, "improve wording", condense long paragraphs to look cleaner, translate, or fabricate extra commentary, biographical copy, examples, or answers not present in the source material.
- **No silent deletions**: Never drop original text to fit one screen or chase visual minimalism. When source content is dense, rely on viewport-relative scaling and clean native vertical scrolling (Standard #4) instead of cutting text.
- **Minimal UI control labels only**: Never inject decorative slogans, invented slide titles/subtitles, or explanatory fluff. Limit newly added text strictly to minimal functional UI controls (e.g., `A- / A+`, `全屏`, `纯图赏景`).
- **Explicit override only**: Edit, add, or remove teaching text only when the user explicitly requests specific content changes.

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

### 3. Zero-Chrome Full-Bleed Layout

Maximize teaching content area and treat the screen as a classroom board rather than a conference talk deck:

- **De-chrome headers without deleting source titles**: Do not wrap slides in bulky fixed top title banners or invent extra section headers. Put texts, sentences, imagery, and interactive cards directly on the canvas. When the source slide already contains a title or heading, keep its exact original wording integrated cleanly into the canvas rather than discarding or rewriting it; never fabricate new titles where the source has none.
- **No permanent topbar; tuck slide outline into settings popover**: Do not reserve a persistent top toolbar strip. Place a single translucent floating settings trigger button in an unobtrusive screen corner (low opacity until hovered or tapped). Clicking it opens a compact frosted-glass floating popover containing `A- / A+ / Reset Auto`, slide outline/jump (`目录跳转`), high-contrast projector mode, teacher notes drawer, pure-image view toggle, custom background image loader, progress reset, offline single-file export, and fullscreen toggle. Clicking outside closes it immediately.
- **Hide bottom navigation/outline bar in fullscreen**: Hide any footer navigation or bottom outline strip completely in fullscreen (`:fullscreen`, `:-webkit-full-screen`, `body.is-fullscreen`). Keep the main presentation canvas unobstructed; support page navigation via keyboard arrows/Space, touch swipe left/right, and subtle low-opacity edge chevrons on the left and right edges.

### 4. Clean Overflow Scrolling (Strictly No Floating Scroll-Down Hint)

Large classroom fonts (44px body, 56px poetry) naturally cause dense slides to exceed one screen height. Never clip or shorten overflowing content, and **never obstruct the screen with scroll prompts**:

- Set the outer stage wrapper to `display: block; min-height: 0; overflow-y: auto; scroll-behavior: smooth;` and the inner slide container to `min-height: 100%; height: auto; overflow-y: visible;`.
- **Strictly forbid floating scroll-down hints**: Do **NOT** render any floating bottom pill, badge, toast, or bouncing arrow such as `↓ 下滑查看更多内容`, `向下滑动`, or `Scroll for more`. Floating scroll hints block text and artwork on classroom boards. Rely strictly on clean, unobstructed native smooth scrolling (touch swipe / mouse wheel).

### 5. Immersive Offline Visuals and Artwork Visibility

All visual treatments below are presentation containers for the existing source text—never rewrite, abridge, or invent extra captions or descriptions to fill a layout:

- **100% offline Base64 images**: Extract real high-resolution images directly from the source PPT/PPTX or generate targeted offline artwork (Standard #6), compress to JPEG (max 1280px, quality ~75), and embed directly into the single HTML file as Base64 data URIs. Never leave empty image maps, broken URLs, or abstract SVG substitutes.
- **Dynamic imagery backgrounds**: On poetry, Classical Chinese (`文言文`), or reading appreciation slides, clicking existing imagery terms or sentences from the source text switches the full-screen background scene immediately.
- **Keep backgrounds visible**: Use light directional gradient scrims, translucent frosted-glass text panels, and compact docked reveal cards instead of heavy opaque boxes, plus a one-tap pure-scene toggle (`纯图赏景`) to hide text overlays.
- **Editorial special layouts**:
  - Author/biography slides: Keynote-style layout presenting the original biography text on the left and a real portrait photo blended seamlessly into the right 48% using a left-edge `mask-image` gradient (avoid stretching or harsh cropping).
  - Historical context slides: Dedicated horizontal interactive timeline with glowing progress track and clickable milestone nodes populated strictly from the source dates and descriptions.

### 6. Proactive & Targeted Illustration (`配图`) Workflow

Illustrations are a first-class part of classroom courseware—**especially for Classical Chinese (`文言文`), Classical Poetry (`古诗词`), and literary reading slides where visual scenes help students understand archaic imagery and context**:

- **Proactively ask before building (never silently omit)**:
  - Whenever converting or upgrading a courseware whose slides lack real visual artwork (especially `文言文` / `古诗词` / scene-heavy pages), **always proactively ask the user** whether they want illustrations (`配图`) generated, listing recommended target slides and asking about granularity (whole-slide vs. per-sentence/per-step) and preferred art style—unless the user already gave explicit illustration instructions or opted out.
  - Once confirmed, illustrate **only the specific slides, sections, sentences, or animation steps chosen by the user** (e.g., "给第 3 页配图", "给所有文言文场景页配图", "给这一页里的三句话分别配图"). Never overwrite existing images on unselected slides unless explicitly requested.
- **Read exact slide content to craft historically & culturally faithful prompts**:
  - Inspect the exact verbatim text of each targeted slide—or each targeted sentence/clause/animation step—directly from the courseware file.
  - Compose an image generation prompt faithful to that specific text's era, setting, architecture, attire, natural scenery, imagery, mood, and user-specified art style (e.g., Chinese ink-wash `国风水墨`, classical gongbi `古典工笔`, painterly landscape, or cinematic realism—avoiding modern anachronisms on `文言文` and `古诗词` slides).
  - Always generate **clean, text-free visuals** (explicitly forbid text, Chinese characters, calligraphy, labels, or watermarks inside the image) so generated art never clashes with the HTML text overlay. Use `16:9` aspect ratio by default for full-bleed backgrounds.
- **Support multi-sentence and per-animation-step illustrations**:
  - When a single slide contains multiple sentences, clauses, imagery blocks, or sequential animation/reveal steps (very common in `文言文` sentence-by-sentence breakdown or `古诗词` imagery slides) and the user requests distinct illustrations for them, generate a dedicated image for **each** specified sentence or animation step.
  - Attach lightweight interactive bindings (`data-bg-key` or animation-step index) directly onto the existing verbatim sentences or step triggers—never alter, reword, or split the original copy in a way that changes wording or punctuation.
  - Switching/clicking a sentence or advancing to the next animation step smoothly cross-fades the background to that sentence's or step's generated image (using layered `opacity` transitions of ~400–600ms to prevent flashing).
- **Default placement as background image**:
  - By default, bind every generated illustration as the **full-bleed background image** of its target slide (slide-level) or target animation step / active sentence state (sentence/step-level), compressed to JPEG (max 1280px, quality ~75) and embedded offline as a Base64 `data:image/jpeg;base64,...` URI.
  - Only place a generated illustration as an inline/split figure instead of a background if the user explicitly requests non-background placement.
  - Pair every background illustration with a subtle directional scrim or frosted-glass text container so foreground typography remains crisp at 4K, while ensuring the `纯图赏景` toggle lets teachers view the unobstructed background artwork at any time.

### 7. Student-Facing Purity and Classroom Pacing (Presentation Mechanics Only)

- **No fabricated teacher prompts on student slides**: Never invent or display AI meta-instructions (such as "guide students to click...") on the main student screen. If the source deck includes speaker notes or teacher scripts, preserve them verbatim inside the collapsed teacher-notes drawer rather than rewriting or discarding them.
- **Reveal after oral questioning (visibility only)**: On imagery analysis, guided questioning, and exercise slides, control display state by keeping explanations and answers collapsed by default—clicking an imagery term switches only the visual scene, and clicking the reveal card animates the exact original analysis in after discussion.
- **Multi-toggle reading aids**: When the source material includes (or the user explicitly requests) rhythm slashes, pinyin ruby annotations, or tone/emotion cues, render them as independent combinable toggles without altering the underlying base text.
- **Smartboard durability**: Wrap all `localStorage.getItem` / `JSON.parse` calls in `try/catch` so corrupted cache never breaks navigation or interactivity.

## Delivery and Verification Checklist

Before handing over any HTML courseware file, verify:

- **Text fidelity**: All visible, revealable, and drawer text matches the original source material verbatim—zero unrequested rewrites, summaries, fabrications, or deletions.
- **Proactive illustration (`配图`) check**: Either the user explicitly opted out / the source already had full high-resolution visuals, OR every user-confirmed slide and requested sentence/animation step (especially `文言文` and `古诗词` scene slides) has its own real embedded `data:image/...;base64,` background image, switches smoothly without flashing, leaves unselected slides untouched, and preserves legible foreground text contrast.
- Every referenced background image key has a real embedded `data:image/...;base64,` payload and the file renders 100% offline.
- **Zero obstructive overlays**: No floating bottom scroll-down hint (`↓ 下滑查看更多内容` or bouncing arrow), no permanent topbar, and no bottom navigation/outline bar visible in fullscreen; the floating settings popover (with slide outline/jump tucked inside) opens and closes cleanly.
- Enlarging fonts triggers clean native vertical scrolling without clipping text and without rendering any floating scroll-hint overlay.
- If delivering via Google Drive without a local disk bridge, upload as a non-converted raw file (never let Google Docs strip `<style>` and `<script>` tags) and verify file size and extension before sharing.

## Gotchas

- **Silently skipping illustrations (`配图`)**: Never assume the user does not want illustrations simply because they didn't mention the word "配图". Especially for `文言文`, `古诗词`, and text-only decks, proactively ask the user and propose a targeted slide/sentence illustration plan before generating the final HTML.
- **Obstructive floating scroll-down hints**: Never add bottom floating `↓ 下滑查看更多内容` pills or bouncing scroll indicators; they cover bottom lines of text and ruin full-bleed visuals on classroom touch screens. Use clean native overflow scrolling instead.
- **Shortening or rewriting text to fit a layout**: Treating visual minimalism as permission to trim, paraphrase, or "polish" original lesson copy violates teaching fidelity (especially in literature, poetry, and exercises). Never alter source wording to reduce density—use calibrated typography scaling and vertical overflow scrolling instead.
- **Inventing slide titles or instructional fluff**: Adding unrequested section headers, subtitles, or coaching prompts pollutes the source material. Keep added strings strictly limited to minimal UI control labels.
- **Baked-in text inside generated illustrations**: Image models often paint garbled Chinese characters or captions when prompted with poetry or classical Chinese quotes. Always prompt for pure, text-free scenery/illustrations so the image serves cleanly as a background under the real HTML text.
- **Flashing during per-sentence/per-step background switches**: Abruptly replacing a single element's `background-image` causes visible flicker on large classroom screens. Cross-fade between stacked background layers (using pre-embedded Base64 URIs and CSS `opacity` transitions) for seamless switching.
- **Flex height clipping**: Putting `display: flex` on `.stage-wrap` with `overflow: hidden` on `.slide-card` silently clips enlarged text instead of scrolling. Always use `display: block; overflow-y: auto` on the wrapper and `height: auto; overflow-y: visible` on the slide.
- **Google Drive HTML conversion**: Uploading HTML with `mime_type: text/html` via Drive API auto-converts it into a Google Doc and strips all CSS and JavaScript. Keep raw `.html` files on local disk or upload with a non-converted MIME type when Drive delivery is required.
- **Portrait photo distortion**: Placing a vertical author portrait into a full-width `object-fit: cover` container crops off the face on 16:9 screens. Anchor portrait photos to the right 45% to 50% with `object-position: center 15%` and a soft horizontal `mask-image` fade.
