---
name: interactive-html-courseware
description: Build 100% offline, 4K touch-screen-ready interactive HTML classroom courseware (including converting PPT/PPTX/PDF/lesson plans into interactive HTML slides). Use whenever the user asks to create, convert, upgrade, or redesign an interactive HTML courseware, classroom web slideshow, or smartboard teaching deck.
---
# interactive-html-courseware

Build 100% offline, single-file interactive HTML courseware calibrated for 4K classroom touch screens and multi-resolution laptops.

## When to Use

- Converting a PPT/PPTX, Google Slides deck, PDF, or lesson plan into an interactive HTML courseware
- Designing or revising a classroom HTML slideshow for 4K smartboards, projectors, or laptops
- Refining typography scaling, full-screen chrome, overflow scrolling, or interactive reveal pacing in HTML courseware

## Core Standards

### 1. Calibrated Auto-Scaling Typography (Viewport-Relative)

Never hardcode small fixed pixel sizes that look cramped on laptops or tiny on 4K displays. Read the active stage viewport on load, `resize`, and `fullscreenchange`, and scale all text proportionally from a calibrated 4K smartboard reference (`1707x960` CSS viewport at DPR 2.25, physical `3840x2160`):

- **Baseline floor (notes, pinyin, tags, captions)**: `4.17%` of effective height (`40px` at `1707x960`)
- **Body text (analysis, tables, options)**: `4.58%` of effective height (`44px` at `1707x960`)
- **Emphasis / literary text (poems, key quotes, core questions)**: `5.83%` of effective height (`56px` at `1707x960`)
- **Slide title (only on rare pages that need one)**: `5.83%` of effective height (`56px` at `1707x960`)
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

### 2. Zero-Chrome Full-Bleed Layout

Maximize teaching content area and treat the screen as a classroom board rather than a conference talk deck:

- **Minimize slide titles**: Skip fixed top title banners and section headers on most teaching slides. Put texts, sentences, imagery, and interactive cards directly on the canvas; reserve titles only for covers, major unit transitions, or essential structural dividers.
- **No permanent topbar**: Do not reserve a persistent top toolbar strip. Place a single translucent floating settings trigger button in an unobtrusive screen corner (low opacity until hovered or tapped). Clicking it opens a compact frosted-glass floating popover containing `A- / A+ / Reset Auto`, slide outline/jump, high-contrast projector mode, teacher notes drawer, pure-image view toggle, custom background image loader, progress reset, offline single-file export, and fullscreen toggle. Clicking outside closes it immediately.
- **No bottom navigation bar in fullscreen**: Hide any footer navigation completely in fullscreen (`:fullscreen`, `:-webkit-full-screen`, `body.is-fullscreen`). Support page navigation via keyboard arrows/Space, touch swipe left/right, and subtle low-opacity edge chevrons on the left and right edges.

### 3. Overflow Scrolling and Scroll-Down Hint

Large classroom fonts (44px body, 56px poetry) naturally cause dense slides to exceed one screen height. Never clip overflowing content:

- Set the outer stage wrapper to `display: block; min-height: 0; overflow-y: auto; scroll-behavior: smooth;` and the inner slide container to `min-height: 100%; height: auto; overflow-y: visible;`.
- Monitor overflow via `ResizeObserver`, `scroll`, `resize`, and `fullscreenchange`.
- Whenever `scrollHeight - clientHeight > 10` and the user has not reached the bottom, show a clickable floating pill at bottom-center (`↓ 下滑查看更多内容`) with a subtle bounce animation that smoothly scrolls down ~70% of viewport height on tap and fades out at the bottom.

### 4. Immersive Offline Visuals and Artwork Visibility

- **100% offline Base64 images**: Extract real high-resolution images directly from the source PPT/PPTX (or pre-generate realistic artwork), compress to JPEG (max 1280px, quality ~75), and embed directly into the single HTML file as Base64 data URIs. Never leave empty image maps, solid-color fallbacks, or abstract SVG substitutes.
- **Dynamic imagery backgrounds**: On poetry or reading appreciation slides, clicking different imagery terms switches the full-screen background scene immediately.
- **Keep backgrounds visible**: Use light directional gradient scrims, translucent frosted-glass text panels, and compact docked reveal cards instead of heavy opaque boxes, plus a one-tap pure-scene toggle (`纯图赏景`) to hide text overlays.
- **Editorial special layouts**:
  - Author/biography slides: Keynote-style layout with bold typography on the left and a real portrait photo blended seamlessly into the right 48% using a left-edge `mask-image` gradient (avoid stretching or harsh cropping).
  - Historical context slides: Dedicated horizontal interactive timeline with glowing progress track and clickable milestone nodes.

### 5. Student-Facing Purity and Classroom Pacing

- **Zero teacher prompts on student slides**: Never display teacher meta-instructions (such as "guide students to click...") on the main screen. Store all teacher scripts and pacing cues inside the collapsed teacher-notes drawer.
- **Reveal after oral questioning**: On imagery analysis, guided questioning, and exercise slides, keep explanations and answers hidden by default. Clicking an imagery term switches only the visual scene; clicking the reveal card animates the analysis in after discussion.
- **Multi-toggle reading aids**: Keep rhythm slashes, pinyin ruby annotations, and tone/emotion cues as independent combinable toggles.
- **Smartboard durability**: Wrap all `localStorage.getItem` / `JSON.parse` calls in `try/catch` so corrupted cache never breaks navigation or interactivity.

## Delivery and Verification Checklist

Before handing over any HTML courseware file, verify:

- Every referenced background image key has a real embedded `data:image/...;base64,` payload and the file renders 100% offline.
- No permanent topbar or fullscreen footer steals vertical space; the floating settings popover opens and closes cleanly.
- Enlarging fonts causes smooth vertical scrolling and displays the floating scroll-down hint until scrolled to the bottom.
- If delivering via Google Drive without a local disk bridge, upload as a non-converted raw file (never let Google Docs strip `<style>` and `<script>` tags) and verify file size and extension before sharing.

## Gotchas

- **Flex height clipping**: Putting `display: flex` on `.stage-wrap` with `overflow: hidden` on `.slide-card` silently clips enlarged text instead of scrolling. Always use `display: block; overflow-y: auto` on the wrapper and `height: auto; overflow-y: visible` on the slide.
- **Google Drive HTML conversion**: Uploading HTML with `mime_type: text/html` via Drive API auto-converts it into a Google Doc and strips all CSS and JavaScript. Keep raw `.html` files on local disk or upload with a non-converted MIME type when Drive delivery is required.
- **Portrait photo distortion**: Placing a vertical author portrait into a full-width `object-fit: cover` container crops off the face on 16:9 screens. Anchor portrait photos to the right 45% to 50% with `object-position: center 15%` and a soft horizontal `mask-image` fade.
