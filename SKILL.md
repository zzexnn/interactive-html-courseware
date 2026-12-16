---
name: interactive-html-courseware
description: Teacher-centric classroom design director & 4K offline HTML courseware skill. Designs slide sequences, question-led step animations, and non-blank tactile reveal cues from a real teacher's live teaching perspective (站在教师真实授课视角设计设问引导、步进防剧透与无字可点击暗示，拒绝结论前置与空白死区), enforces one-question-per-slide pagination (一页一问、换页优于下滑与页内分页), question-as-sole-title minimalism without prefix tags (问题直接作标题，禁堆砌四字标签与追问前缀), standalone summary slides (课堂小结独立成页), faithful analytical rewriting (解析忠于原意适度改写降重), settings-only global utilities with eye-icon slide hiding (全局控件入设置、眼睛闭眼藏页), and a dedicated full-screen thumbnail slide-reordering workspace with save prompts (独立缩略图调序界面与保存提醒).
---
# interactive-html-courseware

Design, choreograph, and build 100% offline, single-file interactive HTML classroom courseware calibrated for 4K touch screens and multi-resolution laptops—thinking first and foremost like an **experienced classroom teacher leading a live lesson (`站在讲台授课教师视角思考的设计导演`)**, never a content-dumping webpage builder or rigid template stamper.

> **Core Philosophy — Think Like the Teacher at the Podium (`一切从老师真实讲课出发`)**:
> 1. **Question-First Inquiry & Zero Spoiler Upfront (`每页必有设问引入，严禁结论前置与维度剧透`)**: A courseware is a **live heuristic teaching instrument**, not an answer sheet. Every knowledge explanation, text analysis, comparative inquiry, and theme distillation slide must **pose a clear question first**, leave thinking room, and reveal takeaways step by step. For multi-angle inquiries (`从哪几个方面体现……`), **hide the dimension/point titles themselves by default** alongside their explanations, revealing them one by one (and supporting nonlinear tap-to-open in whichever order students answer).
> 2. **Tactile Non-Verbal Reveal Affordance — Never Leave Hidden Zones Blank (`去文字提示但留图形暗示，严禁待揭晓区一片空白`)**: Strip verbose instruction banners, **but never turn unrevealed regions into `opacity: 0` empty voids**! Any hidden card, multi-point slot, annotation zone, or collapsed box must display a **subtle masked container silhouette + quiet icon/index cue** (e.g., soft dashed/frosted slot with `①②③` + delicate tap/reveal SVG icon) so a teacher opening the deck for the first time immediately knows *where* hidden content lives and *how many* items can be clicked—without spoiling a single word.
> 3. **One Question Per Slide & Standalone Summary Slide (`一页一问拆页呈现，【课堂小结】独立成页`)**: Choreograph every slide inside one `16:9` screen (`<= 100vh` at `100%` scale). If a topic has two progressive core questions, **split them into two separate slides**—never cram multi-stage sub-pagination or `"重看设问 / 返回上一步"` buttons inside one slide. Place **Classroom Summary & Theme Elevation (`课堂小结与主旨升华`)** on its own **dedicated standalone closing slide**, presented clearly and directly upon turning to it—never tucked inside a collapsed bar at the bottom of a drill/recitation slide.
> 4. **Extreme Verbal Minimalism — Question Directly as Title (`问题直接作唯一标题，严禁修饰标签与啰嗦前缀`)**: When a slide centers on a classroom question, make **that bare question itself the sole top title** (or centered focal question). **Strictly ban** stacking `[Generic Title Row] + [Question Banner]`, and **strictly ban** prefixing questions with mechanical tags or labels like `【破题设问】`, `【阅读任务】`, `【思辨议题】`, `【课堂情境】`, `"追问："`, `"核心追问："`, or `"问题一 / 问题二"`. Keep top prompts 100% aligned with the main stage.
> 5. **Faithful Analytical Rewriting (`忠于原意，适度改写降重`)**: Keep canonical primary texts, citations, formulas, and standard glosses **100% verbatim accurate**, while reorganizing and re-expressing analytical commentary, inquiry takeaways, and closing remarks from source lesson plans or old PPTs into crisp, original classroom language rather than copying word-for-word.
> 6. **Settings-Only Global Controls, Eye-Icon Hiding & Dedicated Thumbnail Slide Sorter (`全局辅助入设置、闭眼藏页、独立全屏缩略图调整顺序界面`)**: Converge non-core global utilities (such as `纯图赏景` and visual layout switchers) strictly inside the bottom-right `⚙` settings popover and hotkeys—never scattering them across content slides. Provide **per-slide Open/Closed Eye hide toggles** in `⚙` settings AND a **`调整页面顺序` entry** that opens a **dedicated full-screen `16:9` thumbnail sorting workspace** with drag/click reordering and explicit **unsaved-change save prompts**.

## When to Use

- Converting a PPT/PPTX, Google Slides deck, PDF, Word worksheet, or Markdown lesson plan into a 4K touch-screen interactive HTML courseware (standalone or paired beneath a subject-pedagogy skill like `junior-chinese-courseware`)
- Restructuring lecture-heavy, spoiler-heavy, or scrolling-heavy slides into heuristic question-first pacing (`一页一问`, hidden dimension names, tactile non-blank reveal slots, standalone `课堂小结` slide, faithful analytical rewriting)
- Adding or refining 4K classroom runtime controls: `⚙` settings utility convergence, per-slide eye-icon hiding with dynamic page numbering, and the full-screen thumbnail slide-order editor with save reminders

## Required Execution Workflow

Follow these steps in order every time this skill runs:

1. **Audit source material through a teacher's cognitive sequence (`以授课认知顺序拆解学情与课堂节奏`)**:
   - Read every slide/section, canonical text, annotation, summary, and media asset.
   - Verify pedagogical ordering (e.g., for classical prose or dense texts, **literal comprehension / passage疏通 must precede overall structural mapping `整体感知`**; `课堂小结` must stand as an independent closing slide rather than hiding at the bottom of exercises).
   - Rewrite source lesson-plan commentary and concluding prose into fresh, concise blackboard-grade phrasing while keeping primary texts and core scholarly points 100% accurate.
2. **Choreograph One-Question-Per-Slide Pagination, Anti-Spoiler Steps & Signature Highlight (`编排一页一问、防剧透步进与专属亮点`)**:
   - **Enforce `一页一问` & `0px` vertical scroll (`1707×960` reference)**: Give each core question its own slide (`<= 100vh` even when fully revealed). Never put two sequential questions inside intra-slide sub-pages or `"返回上一步 / 重看设问"` toggles.
   - **Make the bare question the sole slide header**: Remove redundant generic titles above questions and strip all `【破题设问】` / `"追问"` / `"问题一"` prefixes. Ensure the top question matches the active stage interaction 1:1.
   - **Design non-blank tactile reveal slots**: Hide conclusions AND multi-aspect dimension titles initially, rendering each hidden region as a clean frosted/dashed slot with a subtle index/tap SVG icon (never an invisible `opacity: 0` void).
   - **Invent the Bespoke Signature Highlight**: Derive at least **1 novel interactive mechanic** directly from this lesson's core conceptual or literary tension.
3. **Build teacher-ready offline HTML with converged `⚙` controls & Full-Screen Slide Sorter**:
   - Keep global switches (`纯图赏景`, `配图版式切换`, etc.) exclusively inside `⚙` settings + keyboard shortcuts.
   - Assign stable `data-slide-id` attributes to every slide, wire per-slide **Open/Closed Eye hide toggles**, and build the **dedicated full-screen thumbnail `调整页面顺序` workspace** complete with live `16:9` miniature previews, drag/button reordering, prominent **unsaved-changes save bar**, close-without-saving confirmation, and offline single-file export persistence.
4. **Verify against the Delivery Checklist**: Audit pedagogical sequence, standalone `课堂小结`, zero upfront spoilers (including hidden dimension names), tactile reveal cues on all hidden slots (zero blank mystery pages), bare-question headers without prefix tags, working eye-hide + dynamic page counters, and full-screen thumbnail reordering with save prompts.

## Core Standards

### 1. Question-First Inquiry, Anti-Spoiler Pacing & Standalone Summary (`设问引导、步进防剧透与独立课堂小结`)

- **Clear Inquiry Lead-In — Strictly No Upfront Conclusions (`每页必有清晰引入，严禁结论前置`)**:
  - Every knowledge explanation, text close-reading, comparative inquiry, and theme synthesis slide **must never display conclusions or core answers flatly on entry**.
  - Present **(1) the canonical text / phenomenon anchor** and **(2) one crisp classroom question**, leaving space for student discussion before revealing concise blackboard-grade takeaways via wireless clicker (`ArrowRight / PageDown / Space`) or touch tap. Place extended teacher script and transitions inside the collapsible `教师备注抽屉`.
- **Multi-Dimension Titles Hidden by Default & Nonlinear Reveal (`分点/维度名称默认一并隐藏，支持按学生回答顺序任意点开`)**:
  - On multi-aspect inquiry slides (e.g., *"From what aspects does the author portray…?"*, sidebar branches, multi-column takeaways, comparison rows), **the dimension/point names themselves MUST be hidden by default** alongside their body explanations—exposing sub-headings upfront spoils the thinking directions!
  - Support **dual-channel reveal**:
    1. **Touch nonlinear reveal**: Tapping *any* masked slot (`①`, `②`, `③`...) immediately reveals that specific dimension title + takeaway in whichever order students bring them up in class;
    2. **Clicker sequential reveal**: Pressing `ArrowRight / PageDown / Space` reveals the next unopened slot in order, and advances to the next visible slide once all steps on the current slide are shown.
- **One Question Per Slide — Split Slides Instead of Intra-Slide Sub-Paging (`一页一问：拆页优于页内分页，严禁“重看设问/返回上一步”`)**:
  - Whenever a theme involves **two progressive or distinct core questions**, **split them into two sequential slides**, dedicating each slide to **1 focal question**.
  - **Strictly ban** packing multiple sequential question stages inside one slide via internal sub-pages, step-replacing question bars, or cryptic `"重看设问"` / `"返回上一步"` / `"切换下一问"` buttons.
- **Strict Question–Stage Alignment (`题干与主舞台严格一致`)**:
  - The question in the top header must correspond **1:1** to the visual anchor and interactive workspace below—zero duplicate questioning (never repeat the header question again inside a sub-banner) and zero title-content mismatch.
- **Pedagogical Sequence & Standalone Classroom Summary (`真实课堂认知顺序 & 【课堂小结】独立成页直接呈现`)**:
  - Honor authentic classroom cognition: for classical prose or complex texts, **literal text疏通/comprehension MUST come BEFORE overall structure/flow synthesis (`先疏通文意，再整体感知梳理脉络，后深度品读`)**.
  - **Standalone `【课堂小结】` Slide**: Classroom summary and thematic elevation (`课堂小结 / 主旨升华 / 板书总览`) from the lesson plan **must be built as an independent closing slide** that presents its synthesis clearly and completely as soon as the teacher turns to it—**strictly forbid** shrinking or hiding `课堂小结` inside a collapsed accordion bar or drawer at the bottom of an exercise or recitation slide!

### 2. Non-Verbal Tactile Affordance for Hidden Regions (`默认隐藏区的无字可点击视觉暗示 —— 严禁空白死区`)

Removing noisy text banners must **NEVER** leave a slide looking blank or broken to a teacher seeing the courseware for the first time:

- **Strictly Ban Invisible `opacity: 0` Blank Voids on Content Slots (`严禁把待揭晓内容区直接设为全透明空白`)**:
  - Reserve pure invisibility (`opacity: 0`) **only** for inline text markups attached to *already-visible* text (such as wavy underlines, emphasis dots, or `/` rhythm slashes).
  - Whenever a spatial region holds hidden content waiting to be clicked or stepped open (takeaway cards, multi-dimension branches, table cells, side annotations, collapsed translation boxes), **render a visible, tasteful "Masked Reveal Slot (`待揭晓暗纹热区`)" in its default hidden state**:
    1. ** Footprint-preserving container**: Soft translucent tint (`rgba(var(--ink-rgb), 0.035)`) + crisp `1.5px dashed` hairline border (`rgba(var(--ink-rgb), 0.20)`) occupying the exact layout slot so the page looks structured and never jumps on reveal;
    2. **Zero-spoiler graphical cue**: Center a quiet **index numeral (`① / ② / ③` for multi-point slots) + delicate SVG reveal icon** (e.g., subtle tap-ripple / sparkle-eye / unfold glyph at `24px–28px`, `opacity: 0.52`, brightening to `0.90` with accent border tint on hover/focus)—**zero verbose sentences, zero answer spoilers**, yet any teacher immediately recognizes *"there is clickable hidden content right here"*;
    3. **Compact header step-dots (`步进圆点指示`)**: On slides with `[data-step]` beats, display subtle step dots (`○ ○ ○` → `● ● ○`, `8px` dots) at the right end of the slim header bar so the teacher always knows at a glance whether pressing the clicker will reveal another point on this slide or turn to the next page.

### 3. Extreme Verbal Minimalism & Faithful Analytical Rewriting (`界面文字极简去冗余 & 解析适度改写降重`)

- **Pure Minimalist Cover (`封面极简无杂讯`)**:
  - Show **ONLY Lesson Title + Author/Dynasty (or Source)**—strictly zero `"4K 讲解"`, `"多屏互动"`, `"统编教材·第X课"`, genre stamps, slogans/spoilers, or `"开始学习"` buttons.
- **Question Directly as Sole Slide Title (`问题直接作标题，杜绝“标题行 + 问题条”双层占位`)**:
  - When a slide revolves around a classroom question, **promote that question itself to the sole single-row top header** (`calc(34px~40px * var(--scale))`, slim header `<= 10%–12%` of stage height) or make it the centered focal anchor on a pure discussion slide.
  - **Strictly forbid** stacking a generic section title (`品析环境描写`) on top AND a second question bar (`文中是如何描写环境的？`) underneath! Keep conventional short noun titles (`32px–38px`, e.g., `全文诵读（一）`, `疏通文意（二）`, `课堂小结`) **only** for non-question stages.
- **Ban Decorative Prefix Tags & Mechanical Question Labels (`严禁堆砌修饰徽章与“追问/问题一”机械前缀`)**:
  - **Never** prepend bracketed or pill badges to questions: strictly ban `【破题设问】`, `【阅读任务】`, `【思辨议题】`, `【课堂情境】`, `【合作探究】`, `【核心问题】`, etc.
  - **Never** clutter slides with mechanical prefixes like `"追问："`, `"核心追问："`, `"思考："`, `"问题一："`, `"问题二："`, `"任务一："`. State the question cleanly and directly.
- **Faithful Analytical Rewriting (`忠于原意，适度改写降重`)**:
  - **100% Verbatim Anchor Fidelity**: Canonical literary originals, historical dates, authors, statutory definitions, formulas, and standard textbook word glosses must remain **100% verbatim accurate**.
  - **Re-express Commentary & Takeaways**: When adapting analytical explanations, comparative syntheses, and closing summaries from uploaded lesson plans, guided worksheets, or legacy PPTs, **preserve 100% of the pedagogical intent and key analytical points while reorganizing the wording into concise, natural classroom language**—avoiding mechanical word-for-word duplication of the source document.

### 4. Single-Screen Viewport Budget, Single Cognitive Focus & Bespoke Highlight (`一屏一幕、重文留白与每课原创亮点`)

- **Zero Vertical Scroll at `100%` Scale (`换页不下滑`)**: Fit every slide (both initial masked view and fully revealed state) within `1707×960` (`<= 100vh` at `userScale = 1.0`), splitting long readings, translations, or multi-question inquiries across sequential flip-page slides (`88%–92%` horizontal stage width via `padding-inline: clamp(36px, 4.8vw, 88px)`).
- **Single Cognitive Focus & Anti-Tab-Piling**: Keep initial full-text reading, `/` rhythm marking, pronunciation, wording labs, `课堂小结`, and recitation cloze **100% image-free centered text**; ban `"side-image + multi-tab dump"` layouts; reserve `50%+` negative-space artwork strictly for genuine poetic/spatial immersion; cap GIFs & `<= 5.0s` videos at **3 plays max**.
- **Mandatory Bespoke Signature Highlight**: Craft **at least 1 formally novel, touch-and-click-ready interactive highlight** born directly from *this* lesson's unique conceptual or literary tension (never cloned across unrelated lessons).

### 5. Calibrated 4K Auto-Scaling Typography Ladder

Scale from `1707×960` (`effH = Math.min(stageHeight, stageWidth * 0.5625); finalScale = Math.max(0.62, effH / 960) * userScale`):

- **Functional micro-chrome (reading switches `♪ 范读` / `节奏 /` / `注音`, step dots)**: `calc(22px * var(--scale))` – `calc(28px * var(--scale))`
- **Compact noun slide title / bare question header**: `calc(32px * var(--scale))` – `calc(40px * var(--scale))` *(single slim top row `<= 10%–12%` height)*
- **Student-read baseline floor (pinyin, inline word glosses, table notes)**: `calc(40px * var(--scale))`
- **Teaching body text (translations, revealed dimension takeaways, summary points)**: `calc(44px * var(--scale))`
- **Core literary / focal text**: `calc(54px * var(--scale))` – `calc(64px * var(--scale))`
- **Minimalist cover title**: `calc(72px * var(--scale))` – `calc(88px * var(--scale))`

### 6. Converged `⚙` Settings, Eye-Icon Hiding & Dedicated Full-Screen Slide Sorter (`控件收敛、闭眼藏页与独立缩略图调序工作台`)

- **Global Auxiliary Controls Converged Strictly in `⚙` Settings & Shortcuts (`全局辅助功能绝不进正文页`)**:
  - **Ban scattering global view buttons inside content slides**: Utilities such as `【纯图赏景】` (hotkey `V`), `配图版式切换`, `高对比度`, `氛围动效开关`, `重置本课互动`, `教师备注抽屉`, and `导出离线单文件` belong **exclusively inside the bottom-right `⚙` settings popover and keyboard shortcuts**—never place repeated `纯图赏景` or layout pills on individual slides! Only page-specific reading switches (`♪ 范读`, `节奏 /`, `注音`) appear quietly in a reading slide's header micro-strip.
- **Universal Eye-Icon Slide Hiding & Dynamic Page Numbering (`全页睁眼/闭眼隐藏与动态计页`)**:
  - Assign every `<section class="slide-card">` a permanent `data-slide-id` (`s0`, `s1`, ...).
  - Every slide in the `⚙` outline list has an **Open/Closed Eye SVG button**: closing an eye dims the row (`已隐藏`), seamlessly skips that slide during clicker/button/swipe navigation, dynamically recalculates page numbers over **currently visible slides only** (`当前可见序号 / 可见总页数`), guards against hiding the last visible slide, and persists via `localStorage` AND serialized DOM attributes on `导出离线单文件`.
- **Dedicated Full-Screen Thumbnail Slide Sorter (`独立“调整页面顺序”缩略图界面 + 未保存提醒机制`)**:
  - **Never** cram slide-reordering arrows inside the small `⚙` popover! Instead:
    1. **Entry in `⚙` Settings**: Place a clear **`调整页面顺序`** option inside `⚙` settings. Clicking it closes the small `⚙` popover and opens an **independent full-screen modal workspace (`#slideSorterModal`)**.
    2. **Live `16:9` Thumbnail Grid**: Render a clean multi-column grid showing **every slide's real scaled `16:9` miniature preview** (cloned `1707×960` slide stage scaled via CSS `transform: scale(...)` with `pointer-events: none` and `[data-step]` previewed legibly, zero external libraries) alongside its current sequence number, concise title, and hidden-eye badge if hidden.
    3. **Touch & Mouse Friendly Reordering**: Allow teachers to reorder slides both by **pointer drag-and-drop (`按住拖拽换位`)** AND by **selecting any thumbnail card + tapping `← 前移` / `后移 →` / clicking target position** (plus a `恢复默认顺序` button), ensuring effortless operation on both 86-inch 4K touch boards and laptops.
    4. **Mandatory Save Prompt & Unsaved-Exit Guard (`调整后醒目保存提示 + 未保存关闭拦截`)**:
       - Maintain a working draft order (`draftOrder`) inside the sorter. The moment `draftOrder` differs from the saved order (`isDirty === true`), surface a **prominent Save Reminder Bar (`“页面顺序已调整，请点击【保存顺序】使修改生效”`)** with a high-contrast **`保存顺序`** button and **`撤销更改`** option;
       - If the teacher clicks `关闭 / 返回` or presses `Esc` while `isDirty === true`, trigger an **explicit save-reminder confirmation** (`“调整后的页面顺序尚未保存，是否保存？”` → `保存并返回` / `放弃修改` / `继续调整`) so changes are never lost accidentally;
       - Clicking **`保存顺序`** reorders the live `<section class="slide-card">` DOM nodes by `data-slide-id` (keeping `hiddenIds` bound to `data-slide-id` so hidden states follow their slides accurately!), refreshes the `⚙` outline and dynamic visible page counter, saves to `localStorage`, updates DOM attributes so `导出离线单文件` permanently bakes in the new sequence, and displays a confirmation toast reminding the teacher that exporting an offline file preserves this custom sequence across computers.

## Delivery and Verification Checklist

Before handing over any HTML courseware file, verify:

- **Cognitive order & standalone summary**: Classical/complex lessons follow `读通字句 → 疏通文意 → 整体感知脉络 → 深度品读`; `【课堂小结】` is an independent slide presented directly on page turn (never hidden in a bottom accordion on a drill/recitation page).
- **Question-first anti-spoiler & `一页一问`**: Analysis/inquiry slides never expose conclusions upfront; multi-dimension point titles are hidden alongside explanations and support nonlinear tap-to-reveal; progressive multi-question topics are split into separate slides (`一页一问`, zero intra-slide sub-pages or `"重看设问"` buttons); top question matches main stage 1:1.
- **Non-blank tactile reveal cues**: Every default-hidden card, dimension slot, or translation box shows a clean dashed/frosted silhouette + subtle index/SVG tap cue (zero `opacity: 0` blank mystery voids, and zero noisy text prompt banners).
- **Verbal minimalism & faithful rewriting**: Cover has **only Title + Author/Source**; inquiry slides use the **bare question directly as the sole top title** (zero `"标题行 + 问题条"` double headers, zero `【破题设问】`/`【思辨议题】` badges or `"追问："`/`"问题一"` prefixes); commentary and summaries are faithfully rewritten rather than copied verbatim from lesson plans, while primary texts stay 100% accurate.
- **Settings convergence, eye-hiding & full-screen Slide Sorter**: `纯图赏景` and global switches live strictly inside `⚙` settings + hotkeys (zero buttons cluttering content slides); eye-icon hiding dynamically updates visible page counts; clicking `调整页面顺序` in `⚙` opens the **full-screen `16:9` thumbnail sorter**, highlights a **save reminder** upon reordering, guards unsaved exits, and persists saved order across `localStorage` and offline HTML export.

## Gotchas

- **Leaving default-hidden slides looking completely blank (`去掉文字提示后直接设 opacity:0，新老师以为页面坏了或空白`)**: Never hide answer cards or multi-point slots by making them invisible voids! Always render a subtle dashed/frosted slot with a wordless `①②③` + reveal SVG icon so any teacher immediately spots clickable regions without reading noisy banners.
- **Exposing multi-dimension sub-headings upfront (`左侧分点标题全亮出来，直接剧透思考方向`)**: On *"from what aspects…"* slides, hide the dimension names inside the masked slots too—reveal both the dimension name and takeaway together when clicked or stepped.
- **Double-header clutter & mechanical prefix tags (`顶栏写个大标题下面又横一条“【思辨议题】核心追问：……”`)**: Delete the generic title, delete `【…】` tags and `"追问/问题一"` prefixes, and make the clean question itself the sole top header.
- **Hiding `课堂小结` at the bottom of exercises or putting `整体感知` before `疏通文意`**: In classical prose, translate/疏通 first so students understand the text before mapping overall structure; always give `课堂小结` its own dedicated closing slide.
- **Cramming slide reordering inside the tiny `⚙` menu or breaking hidden-slide indices after reorder**: Always open a full-screen `16:9` thumbnail modal from `⚙ → 调整页面顺序` with an explicit unsaved-change save prompt, and key both slide order and eye-hiding by stable `data-slide-id` rather than mutable array indices!
