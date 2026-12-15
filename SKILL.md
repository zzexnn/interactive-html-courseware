---
name: interactive-html-courseware
description: Teacher-centric classroom design director & 4K offline HTML courseware skill. Designs slide sequences, spatial hierarchy, and step-by-step classroom animations from a real teacher's live teaching perspective rather than dumping content (站在教师真实授课视角设计环节、排布与课堂步进动画，拒绝罗列讲稿), enforces single-screen pagination over vertical scrolling (换页优于下滑), pure minimalist covers (封面极简无杂讯), compact slide titles & quiet micro-tags (弱化页标题与功能标签), eye-icon slide hiding in settings (设置面板眼睛闭眼藏页), single-focus text stages, and at least one bespoke content-born interactive highlight per lesson.
---
# interactive-html-courseware

Design, choreograph, and build 100% offline, single-file interactive HTML classroom courseware calibrated for 4K touch screens and multi-resolution laptops—thinking first and foremost like an **experienced classroom teacher leading a live lesson (`站在讲台授课教师视角思考的设计导演`)**, never a content-dumping webpage builder or rigid template stamper.

> **Core Philosophy — Think Like the Teacher at the Podium (`一切从老师真实讲课出发`)**:
> 1. **Teacher-Centric Instructional Choreography (`最核心灵魂：从教师授课视角设计内容、排布与课堂动画，绝不平铺罗列讲解`)**: A courseware is a **live teaching instrument**, not a self-study answer sheet. Never dump paragraphs of lecture notes or pre-exposed conclusions onto the screen at once. Design every slide around how a teacher actually asks, guides, pauses for student thinking, and reveals takeaways step by step (`立文本靶子 → 设提问抓手 → 课堂步进显隐/圈画引导动画 → 凝练板书级结论`).
> 2. **Single-Screen Pagination Over Vertical Scrolling (`一屏一幕，换页优于下滑`)**: Teachers standing at an 86-inch touch board or holding a wireless clicker should **turn pages, not drag scrollbars**. Choreograph every slide (including revealed answers/translations) to fit cleanly inside one `16:9` screen (`<= 100vh` at `100%` scale); split multi-paragraph passages or multi-layer explanations into sequential flip-page slides rather than stacking content downward.
> 3. **Minimalist Cover, Retreating Slide Titles & Quiet Functional Tags (`封面极简纯粹、页标题不抢主画面、功能标签微缩内敛`)**:
>    - **Cover**: Show **only Lesson Title + Author/Source**—strictly zero `"4K 讲解"`, `"多屏互动"`, textbook unit badges, slogans, or `"开始学习"` buttons.
>    - **Slide Titles**: Keep interior headings compact (`32px–38px` single-line, top bar `<= 10%–12%` height) so `85%–90%` of the stage belongs to core teaching content.
>    - **Functional Tags & Prompts**: Keep utility switches (e.g., rhythm `/`, pinyin, audio, reveal toggles on initial reading slides and all later slides) and hints small (`22px–28px`), muted, and quiet—never oversized banners or heavy stamps.
> 4. **Single Cognitive Focus, Anti-Tab-Piling & Bespoke Signature Highlight (`重文处纯粹留白、严禁左图右标签堆砌、每课必有原创形式亮点`)**: Keep initial full-text reading, pause-marking (`/`), pronunciation, wording labs, and synthesis slides **100% centered pure text without pointless side images**; reserve full-bleed negative-space scenes strictly for genuine imagery immersion; ban "side-image + multi-tab dump"; and invent **at least 1 bespoke content-born interactive highlight** per lesson.
> 5. **Flexible Classroom Control & Upstream Override (`设置面板“闭眼”藏页与主从覆盖协议`)**: Provide an **open/closed eye toggle** next to every slide in the `⚙` settings outline so teachers can hide any page they choose to skip, while honoring verbatim preservation (standalone) or upstream subject-pedagogy restructuring (paired mode, e.g. `junior-chinese-courseware`).

## When to Use

- Converting a PPT/PPTX, Google Slides deck, PDF, Word worksheet, or Markdown lesson plan into a 4K touch-screen interactive HTML courseware (standalone or paired beneath a subject-pedagogy skill like `junior-chinese-courseware`)
- Restructuring lecture-heavy or scrolling-heavy slides into teacher-friendly classroom pacing with step-by-step pedagogical animations, single-screen pagination, minimalist covers, and bespoke interactive highlights
- Refining 4K viewport typography hierarchy, eye-icon slide hiding in `⚙` settings, runtime visual mode switching, or offline Base64 media playback guardrails

## Required Execution Workflow

Follow these steps in order every time this skill runs:

1. **Audit source material through a teacher's eyes (`以授课视角拆解学情与课堂节奏`)**:
   - Read every slide/section, canonical text, annotation, and media asset.
   - Ask for each segment: *"How will the teacher actually teach this 3–5 minute beat in class? What stays on screen as the visual anchor, what question prompts student discussion, and in what step order should clues, markups, and conclusions appear?"*
2. **Choreograph Slide Pagination, Step Animations & Bespoke Highlight (`编排分幕换页、步进动画与专属亮点`)**:
   - **Enforce single-screen capacity (`换页不下滑`)**: Estimate vertical height at `1707×960` (`4K` CSS reference). Whenever a long text, multi-paragraph translation, or multi-angle analysis risks exceeding one screen, **split it into clean sequential slides** instead of stacking downward.
   - **Plan classroom step-by-step animations (`设计课堂步进与焦点引导动画`)**: Map `data-step` beats on analytical/inquiry slides so wireless presenter clickers (`→` / `PageDown` / `Space`) and touch taps reveal questions → textual clues/markups → concise takeaways in natural teaching order.
   - **Invent the Bespoke Signature Highlight (`构思本课专属形式亮点`)**: Derive at least **1 novel interactive mechanic** directly from this lesson's unique literary/logical tension (Standard #5).
   - **Confirm selective scene visuals (when warranted)**: Unless already specified, briefly confirm only the few slides where concrete visual scenery genuinely unlocks comprehension (explicitly **excluding** initial full-poem/full-text pause & pronunciation slides, factual cards, and drills), layout modes (`全屏留白融景 / 无框宣纸羽化 / 独立分栏对照 / 纯净素笺无图`), and art style.
3. **Generate offline assets & build teacher-ready HTML**: Craft a pure minimalist cover, compact single-row slide headers, low-profile functional micro-tags, dual clicker+touch step animations, the custom Signature Highlight, and `⚙` settings with per-slide **eye-icon hide toggles**.
4. **Verify against the Delivery Checklist**: Audit zero `100%`-scale vertical overflow, minimalist cover purity, restrained headers & micro-tags, working closed-eye slide skipping, step-reveal pacing, bespoke Signature Highlight, and 100% offline execution.

## Core Standards

### 1. Teacher-Centric Instructional Choreography: Content, Layout & Classroom Animation (`最核心标准：站在教师授课角度设计内容、排布与动画`)

Never build a courseware by mechanically formatting explanation paragraphs into boxes (`严禁把教案解析直接平铺罗列上屏`). Design every slide for **live teacher-student interaction**:

- **Content Setting (`课件内容的设置：屏幕放“靶子、抓手与板书”，讲稿留给老师口述`)**:
  - **Screen vs. Voice division**: Student-facing slides carry three crisp layers—**(1) Anchor (`文本/素材靶子`)**: the exact verse, classical sentence, contrast pair, or phenomenon to observe; **(2) Inquiry Scaffold (`思维抓手`)**: a clear, focused question or observation angle that sparks student thinking; **(3) Blackboard-Grade Takeaway (`板书式点睛结论`)**: concise, structured keywords/phrases revealed *after* discussion. Move wordy transitional speeches, full-paragraph explanations, and teaching reminders into the collapsible `教师备注抽屉`.
  - **Never spoil the punchline upfront (`绝不开屏直接亮出底牌`)**: If a slide's goal is analyzing why a word is brilliant, summarizing character traits, or deducing an essay's thesis, **keep conclusions hidden on initial slide entry** so the teacher can question students first instead of reading pre-printed answers off the board.
- **Spatial Arrangement (`课件画面的排布：锚点稳固、主次分明、顺应课堂视线`)**:
  - **Stable primary anchor**: Keep the original literary text, focal sentence, or core diagram steadily positioned in the dominant visual zone (`C位或主栏`) while clues, underlines, marginalia, and takeaways unfold around or beside it—students must always see the original text while discussing it, without jarring layout shifts.
  - **Logic-driven geometry over flat grids (`按教学逻辑排布，拒绝平铺罗列卡片墙`)**: Never dump 4–6 homogeneous text boxes in a flat grid when the teacher is actually teaching a **progression (`层进`), contrast (`正反对照`), causal chain (`因果推导`), or part-to-whole synthesis (`分—总收束`)**. Let the visual layout directly mirror the reasoning path.
- **Classroom Pedagogical Animation (`课件动画：服务于讲课推进的“课堂步进与焦点引导”，拒绝花哨炫技`)**:
  - **Dual Clicker + Touch Step Choreography (`翻页笔顺次步进 + 触屏点选双通道`)**:
    - Structure multi-beat explanations using ordered `data-step` stages (`Step 1` show focal sentence / inquiry → `Step 2` animate keyword highlight / wavy underline / `/` pause mark / relational arrow → `Step 3` crystallize concise takeaway).
    - **Wireless presenter clicker friendly**: Pressing `ArrowRight`, `PageDown`, or `Space` advances the **next unrevealed teaching step** on the current slide (`240–360ms` crisp ease-out transition); once all steps on the current slide are revealed, the next press smoothly turns to the next visible slide (`ArrowLeft` / `PageUp` steps back or returns to the previous slide).
    - **Touch-screen nonlinear friendly**: Tapping any individual masked card, word token, or step node directly on the smartboard **immediately reveals/toggles that item** in any order (matching real classrooms where a student may spot Point 3 before Point 1!), while edge `‹ / ›` buttons and the `⚙` outline always allow instant whole-slide switching without forcing the teacher to click through remaining steps.
  - **Meaningful Focus Motion Only**: Use animation strictly to guide student eyes—such as softly dimming non-focal sentences while spotlighting the active clause, drawing emphasis marks (`着重号 / 波浪线 / 对照连线`) in sync with explanation, or smoothly morphing a before/after wording experiment. **Ban** gratuitous spinning, bouncing, or infinite-loop distractions.

### 2. Single-Screen Viewport Budget — Paginate Over Vertical Scrolling (`一屏一幕：严控纵向溢出，用换页代替不停下滑`)

- **Design for `0px` Vertical Scroll at `100%` Scale (`默认字号下严禁靠下滑塞内容`)**:
  - Plan every slide's vertical budget against the `1707×960` (`16:9`) reference stage so that **both its initial state AND its fully revealed state** (with translations, inline glosses, or step conclusions opened) fit comfortably within `100vh` without scrolling.
- **When Content Is Rich, Turn It into Clean Sequential Pages (`内容多就拆页换幕，绝不往页面下方硬堆`)**:
  - **Long classical prose or multi-stanza texts**: Split full-text reading/pause-marking and sentence-by-sentence translation across **2–4 sequential slides by natural paragraphs or sense-groups** (e.g., `全文朗读（一）/（二）`, `疏通文意 · 第一段 / 第二段`). Because root-level `<audio>` persists uninterrupted across slide turns, flipping a page is effortless whereas scrolling a 2.5-screen essay mid-recitation breaks classroom rhythm.
  - **Multi-part explanations**: Never stack `[Author Bio Card] + [Thought Style Card] + [Interactive Timeline]` or `[4-5 Stacked QA Blocks]` vertically onto one tall scrolling slide—give distinct teaching modules their own spacious, single-screen slides.
- **Overflow Scroll as Zoom Fallback Only**: Keep `overflow-y: auto; scroll-behavior: smooth;` on `.stage-wrap` **solely as an emergency safety net** when a teacher manually enlarges text to `125%–140%` (`A+`), **never** as a layout strategy at `userScale = 1.0`. **Strictly forbid** any floating `↓ 下滑查看更多内容` pill, toast, or arrow.

### 3. Minimalist Cover, Retreating Slide Titles & Quiet Functional Micro-Tags (`极简封面、弱化页标题、微缩功能标签`)

- **Pure Minimalist Cover (`封面极简直接铁律 —— 严禁无关杂讯`)**:
  - A cover slide must stay **clean, simple, direct, and dignified**, containing **ONLY**:
    1. **Lesson Title (`课题名称`)**;
    2. **Author / Dynasty or Source (`〔朝代〕作者` 或出处；若原课题无作者则仅放课题)**. *(Only retain a short official subtitle if explicitly part of the canonical title.)*
  - **Strictly BANNED on covers (`封面绝对禁止出现的内容`)**:
    - **Zero tech/product brag labels**: Never write `"4K 讲解"`, `"4K 超清"`, `"多屏互动"`, `"交互式课件"`, `"AI 智慧课堂"`, `"触控离线版"`, etc.;
    - **Zero textbook catalog banners or genre stamps**: No `"统编教材 · 九年级下册 · 第X课"`, `"新课标核心素养"`, or decorative category seals (`"北宋豪放词代表作"`);
    - **Zero AI slogans, spoilers, or lead-in paragraphs**: No summary couplets, no thematic spoiler diagrams on the cover, and no opening speeches;
    - **Zero web-app CTA buttons**: No `"开始学习 →"` or `"入画赏读 →"` buttons on the cover.
- **Retreating Interior Slide Titles (`每一页标题绝不侵占主画面：顶栏总高 <= 10%–12%`)**:
  - On content slides, **the teaching material is the protagonist, NOT the slide title**.
  - Size interior slide titles modestly at **`calc(32px * var(--scale))` to `calc(38px * var(--scale))`** (single-line, crisp `4–10` characters), or reduce them to a subtle `24px–28px` corner eyebrow—or **omit the header altogether** on self-evident stages (such as full-poem reading or poetic scene appreciation) so the text owns the full canvas.
  - **Single-row compact header rule**: Combine the concise slide title (left) and any page-level micro-controls (right) onto **one slim horizontal row** (`margin-bottom: calc(12px~18px * var(--scale))`), preserving **`85%–90%` of the viewport height** for main explanation content. **Never** stack `[Utility Row] + [Kicker] + [56px Multi-line Title] + [Prompt Subtitle]`!
- **Small, Low-Profile Functional Tags & Operation Hints (`功能页的功能性标签与提示必须做小、做淡、不抢眼`)**:
  - Whether on an initial classical prose/poetry reading & rhythm-marking slide (`初读全文/画节奏页`) or on any later translation, close-reading, or drill slide, **functional badges, utility switches (`节奏 /`, `注音`, `♪ 范读`, `译文`, `全部揭晓`), legends, and micro-hints must stay small and unobtrusive**:
    - Use compact sizing **`calc(22px * var(--scale))` to `calc(28px * var(--scale))`**, slim height (`34px–42px * var(--scale)`), muted ink (`var(--ink-muted)`), subtle `1px` hairline borders, and transparent/low-tint fills—**never** giant `40px` solid buttons, heavy red seal stamps, or bright banners that overpower the lesson text.
    - **Eliminate big operation-prompt banners**: Never place large prompt bars explaining obvious mechanics (e.g., `"提示：点击上方按钮显示断句节奏与难字注音，点击重点词查看释义"`). Keep button labels self-explanatory (`节奏 /` · `注音` · `译文`); if an auxiliary color legend is tied to an optional toggle, keep it hidden (`display: none`) until toggled on, and render it at `22px–25px`.

### 4. Design Autonomy, Single Cognitive Focus & Anti-Tab-Piling (`自主版式编排：重文页纯文字留白，严禁左图右堆砌`)

- **Single Cognitive Focus — Know When NOT to Add an Image (`重文处绝不硬配图`)**:
  - **Keep 100% image-free & spaciously centered (`纯文字大格局主场`)** on:
    1. **Initial full-poem / full-text reading, title parsing (`解题`), pronunciation check, rhythm/pause slash marking (`/`), and rhyme/stress calibration**: Let the literary text span cleanly across the stage so every character and `/` slash is effortless to read—**never** park an illustration on one side to squeeze the text into half a screen!
    2. **Word/character drills, historical/biographical cards, wording-comparison labs, structural synthesis diagrams, multi-text comparison tables, and recitation cloze**.
- **Strictly Ban "Side-Image + Tab-Dump" Layouts (`严禁“左图右无限标签堆砌”`)**:
  - **Never** cram a question bar + 4–5 tabs + nested click-to-reveal boxes + bottom collapsible drawers onto one slide (especially never beside an image). Limit standard tab bars to **at most 1–2 slides** across the entire deck, and vary spatial compositions across consecutive slides (`连续页面构图不克隆`).
- **Classical Poetry Artistic Conception & Selective Full-Bleed Scenes (`精选意境页全屏留白融景`)**:
  - Introduce `16:9` scene artwork **only** where concrete imagery genuinely unlocks poetic/spatial immersion; compose with **`50%+` open Eastern negative space** and zero baked-in text/watermarks, keeping foreground copy light inside the negative space (`60%+` artwork breathing openly) with live **`配图版式切换`** (`全屏铺底 / 无框羽化 / 分栏画窗 / 纯字素笺`) + **`纯图赏景`** in `⚙` settings.
  - Embed all media offline as Base64; **cap animated GIFs and `<= 5.0s` videos at 3 plays max** before freezing cleanly (`<canvas>` snapshot / `video.pause()`), with manual `↻ 重播` and `氛围动效开关`.

### 5. Mandatory Bespoke Signature Highlight (`硬性限制：每课必有至少 1 处因文而生的原创形式亮点`)

Every courseware **must** feature **at least ONE (1–2 optimal) bespoke, formally novel interactive highlight** custom-crafted for *this* lesson's core pedagogical tension:

- **Baseline utilities do NOT count**: Ordinary click-to-reveal boxes, standard tabs, basic cloze blanks, inline word glosses, and plain static grids are everyday utilities, **not** a Signature Highlight.
- **Pedagogy-First Originality (`因学设创，十课十巧思`)**:
  1. Pinpoint the single concept, contrast, spatial/temporal shift, sensory interplay, or wording nuance (`炼字 / 立意转折 / 论证权衡`) that students find hardest to grasp from static text alone;
  2. Invent an intuitive, touch-and-click-ready HTML/CSS/SVG/Canvas interaction (`pointer` events with `touch-action: none` + quick-select buttons for the teacher at the podium) that lets the teacher *demonstrate and manipulate* that tension live on the 4K board;
  3. **Strict anti-cloning rule**: Never copy a showcase widget from an unrelated lesson as a universal template.

### 6. Calibrated 4K Auto-Scaling Typography Ladder (Content vs. Chrome Separation)

Scale proportionally from a 4K smartboard reference (`1707x960` CSS viewport at DPR 2.25, physical `3840x2160`) on load, `resize`, and `fullscreenchange`:

```javascript
const effH = Math.min(stageHeight, stageWidth * 0.5625);
const autoScale = Math.max(0.62, effH / 960);
const finalScale = autoScale * userScale; // userScale adjustable via A-/A+ (0.70 to 1.40)
```

Separate **UI Chrome / Headers** from **Student-Read Teaching Content** so functional tags and page titles never crowd out the lesson:

- **Functional micro-chrome (utility switches, section micro-tags, legends, subtle hints)**: `calc(22px * var(--scale))` – `calc(28px * var(--scale))` *(quiet, low-contrast, exempt from the 40px teaching-text floor)*
- **Compact interior slide title (`内页单行标题`)**: `calc(32px * var(--scale))` – `calc(38px * var(--scale))` *(single-line, header row `<= 10%–12%` height)*
- **Teaching baseline floor (student-read notes, pinyin, inline word glosses, table captions)**: `calc(40px * var(--scale))` (`4.17%` of `960px`)
- **Teaching body text (translations, analytical takeaways, options)**: `calc(44px * var(--scale))` (`4.58%` of `960px`)
- **Core literary / focal text (poems, classical passages, core inquiry quotes)**: `calc(54px * var(--scale))` – `calc(64px * var(--scale))` (`56px` standard—the true stage protagonist)
- **Minimalist cover display title**: `calc(72px * var(--scale))` – `calc(88px * var(--scale))`

Font stack:
- Display & classical originals: `"Source Han Serif SC", "Noto Serif SC", "Songti SC", "STSong", serif`
- Translations, appreciation & marginalia: `"Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif`
- UI controls & modern analysis: `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`

### 7. Zero-Chrome Container, `88%–92%` Widescreen Width & Eye-Icon Slide Hiding (`设置界面“闭眼”隐藏本页机制`)

- **Corner `⚙` Settings Popover with Per-Slide Eye Visibility Toggle (`目录旁“眼睛”图标点击闭眼隐藏页面`)**:
  - Keep the stage free of permanent topbars; tuck `A- / A+ / 自动字号`, `目录跳转与页面显隐`, `配图版式切换`, `纯图赏景`, `♪ 导入范读音频`, `氛围动效开关`, `高对比投影模式`, `教师备注抽屉`, `更换当前画面`, `重置互动进度`, `导出离线单文件`, and `全屏切换` into a compact corner `⚙` popover, and hide any bottom page indicator in fullscreen.
  - **Mandatory Slide Hide/Show Eye Button (`教师可选隐藏不讲页面`)**:
    - In the `⚙` settings slide outline list (`目录列表`), place an intuitive **Eye Toggle Button** right beside every slide row:
      - **Open Eye (`睁眼 SVG` — visible, default)**: Slide participates normally in class.
      - **Closed Eye (`闭眼 SVG` — hidden / skipped)**: Clicking the eye closes it (`闭眼状态`, `aria-pressed="true"`), dims that row in the outline (`opacity: 0.50` + subtle `已隐藏` state cue) to clearly remind the teacher this page is hidden, and excludes the slide from classroom playback.
    - **Seamless skipping & safety rules**:
      1. Prev/Next buttons, wireless clicker/keyboard keys (`ArrowLeft/Right`, `PageUp/Down`, `Space`), and touch swipes **automatically skip all closed-eye slides**;
      2. Dynamic slide counters (`当前页 / 总页数`) recalculate over **visible slides only** so students never see skipped page numbers;
      3. **At least 1 visible slide guard**: Never allow closing the eye on the last remaining visible slide; if the teacher closes the eye of the *currently displayed* slide, immediately switch to the next (or nearest) visible slide;
      4. Persist hidden slide indices in `localStorage` (`try/catch`) and serialize current hidden states into the file generated by `导出离线单文件` so pre-class preparation carries over to any classroom computer.
- **Full `16:9` Widescreen Utilization (`版心占宽 88%–92%`)**:
  - Use `padding-inline: clamp(36px, 4.8vw, 88px)` with `width: 100%` stage containers. **Strictly forbid** web-blog `max-width: 1100px–1400px` or height-coupled `calc(1360px * var(--scale))` width caps that leave `~30%` dead side margins.
- **Text Fidelity & Upstream Override (`主从覆盖协议`)**:
  - Standalone mode preserves original source text 100% verbatim; paired mode (e.g., beneath `junior-chinese-courseware`) follows the upstream subject skill's pedagogical restructuring while keeping canonical literary originals and standard glosses 100% accurate. Never expose AI meta-prompts on student slides.

## Delivery and Verification Checklist

Before handing over any HTML courseware file, verify:

- **Teacher-centric lesson flow & step animations**: Slides follow an authentic classroom inquiry rhythm (`立靶 → 设问 → 步进点拨 → 板书凝练`) rather than listing static explanation paragraphs; `ArrowRight`/`PageDown`/`Space` steps cleanly through `data-step` beats before advancing slides, while direct touch taps also work nonlinearly.
- **Zero vertical scrolling at `100%` scale (`换页不下滑`)**: At `1707×960` (`userScale = 1.0`), every slide fits within `100vh` both initially and after revealing hidden translations/steps; dense multi-part content is cleanly split across sequential slides.
- **Pure minimalist cover**: Cover displays **only Lesson Title + Author/Source**—zero `"4K 讲解"`, `"多屏互动"`, textbook catalog tags, slogans/spoilers, or `"开始学习"` buttons.
- **Restrained headers & quiet functional micro-tags**: Interior slide titles stay compact (`32px–38px` single-line, top bar `<= 10%–12%` height) without squeezing main content; functional switches (rhythm `/`, pinyin, audio, reveal toggles) and hints stay small (`22px–28px`), quiet, and free of oversized instruction banners.
- **Settings eye-icon slide hiding (`闭眼藏页`)**: Every slide in the `⚙` outline has a working open/closed eye button; closing an eye displays the closed-eye icon, marks the row as hidden, skips that slide during navigation, updates visible page numbering, and persists cleanly.
- **Single cognitive focus, anti-piling & Signature Highlight**: Initial reading/pause slides are 100% pure centered text; zero "side-image + tab-dump" crowding; at least **1 bespoke content-born Signature Highlight**; `40px` floor honored for student-read teaching text; GIF/`<=5s` video capped at 3 plays; 100% offline single-file HTML.

## Gotchas

- **Listing explanations like a static study sheet (`把教案解析平铺罗列，老师没法提问互动`)**: Dumping full-paragraph explanations and visible conclusions onto a slide turns the teacher into a teleprompter reader. Keep only the text anchor + inquiry cue visible first, and reveal concise blackboard-grade takeaways step by step via clicker/touch choreography.
- **Stacking content downward and forcing vertical scrolling (`把内容全往下面堆，讲课时不停下滑`)**: Never stack bio + style + timeline or an entire multi-paragraph classical prose onto one tall scrolling page. Split into crisp single-screen flip-page slides (`<= 100vh`) instead.
- **Oversized functional tags, giant prompt banners, or `56px` page titles (`功能标签与页标题喧宾夺主`)**: Applying the `40px` teaching floor to toolbar pills or `56px` to interior slide titles eats `30%+` of the viewport! Keep functional switches/tags at `22px–28px` (zero verbose `"点击上方按钮..."` banners) and interior titles at `32px–38px` on a single slim row.
- **Cluttered "poster/brochure" covers (`封面上写“4K讲解”“多屏互动”或塞满口号导语`)**: Strip covers down to **Title + Author/Source only**—simple, calm, and direct.
- **Missing or broken slide-hide eye button**: Teachers frequently adjust pacing across different classes; every outline item in `⚙` must have an open/closed eye SVG toggle that truly skips hidden slides during clicker/button/swipe navigation without leaving awkward page-number gaps.
- **Pointless side images on reading slides, "left-image + right-tabs" piling, or narrow `max-width` side gutters**: Keep full-poem/full-text reading & `/` pause slides 100% centered pure text; unpack multi-topic tabs into separate varied slides; span `88%–92%` of the `16:9` screen width.
