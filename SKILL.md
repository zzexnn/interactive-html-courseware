---
name: interactive-html-courseware
description: Teacher-centric classroom design director & 4K offline HTML courseware skill. Designs slide sequences, question-led step animations, and non-blank tactile reveal cues from a real teacher's live teaching perspective (站在教师真实授课视角设计设问引导、步进防剧透与无字可点击暗示，拒绝结论前置与空白死区), unleashes HTML's visual & interactive advantages with theme-authentic staging rather than plain white-box slides or monotonous ink-wash clichés (发挥HTML视觉与动态交互优势，依文章/学科主题造境，拒绝素底贴白卡与千篇一律水墨风), enforces screen-fullness-first pagination with minimal scrolling on knowledge slides (先填满单屏75%–88%容量再拆页，杜绝半屏留空盲目分页，知识点讲解页严控下滑), enforces bare-question headers without prefix tags (问题直接作标题，禁修饰标签与追问前缀), standalone summary slides (课堂小结独立成页), faithful analytical rewriting (忠于原意适度改写降重), settings-only global utilities with eye-icon slide hiding (全局控件入设置、眼睛闭眼藏页), and a dedicated full-screen thumbnail slide-reordering workspace with save prompts (独立缩略图调序界面与保存提醒).
---
# interactive-html-courseware

Design, choreograph, and build 100% offline, single-file interactive HTML classroom courseware calibrated for 4K touch screens and multi-resolution laptops—thinking first and foremost like an **experienced classroom teacher leading a live lesson (`站在讲台授课教师视角思考的设计导演`)**, never a content-dumping webpage builder or plain white-slide text paster.

> **Core Philosophy — Think Like the Teacher at the Podium (`一切从老师真实讲课出发`)**:
> 1. **Question-First Inquiry & Zero Spoiler Upfront (`每页必有设问引入，严禁结论前置与维度剧透`)**: A courseware is a **live heuristic teaching instrument**, not an answer sheet. Every knowledge explanation, text analysis, comparative inquiry, and theme distillation slide must **pose a clear question first**, leave thinking room, and reveal takeaways step by step. For multi-angle inquiries (`从哪几个方面体现……`), **hide the dimension/point titles themselves by default** alongside their explanations, revealing them one by one (and supporting nonlinear tap-to-open in whichever order students answer).
> 2. **Tactile Non-Verbal Reveal Affordance — Never Leave Hidden Zones Blank (`去文字提示但留图形暗示，严禁待揭晓区一片空白`)**: Strip verbose instruction banners, **but never turn unrevealed regions into `opacity: 0` empty voids**! Any hidden card, multi-point slot, annotation zone, or collapsed box must display a **subtle masked container silhouette + quiet icon/index cue** (e.g., soft dashed/frosted slot with `①②③` + delicate tap/reveal SVG icon) so a teacher opening the deck for the first time immediately knows *where* hidden content lives and *how many* items can be clicked—without spoiling a single word.
> 3. **Theme-Authentic HTML Visual Staging — Never Settle for Plain Text-on-White Cards or Cookie-Cutter Ink-Wash (`发挥 HTML 视觉与交互优势：依主题造境，拒绝“素底贴白卡”与千篇一律水墨风`)**: Verbal minimalism means stripping noisy UI labels, **never** stripping visual art direction! Showcase why HTML beats static plain PPTs: craft atmospheric covers, full-bleed dual-portrait/character backdrops, dynamic day-vs-night or multi-state contrast stages, mood-matched seasonal/aspect cards, and contextual frosted-scroll comprehension stages. **Crucially, match the visual style strictly to the lesson's actual theme, era, and spirit**—never slap classical ink-wash (`水墨古风`) onto modern prose, revolutionary/Red spirit classics (`红色精神`), scientific exposition, or world literature! Use images generously when slide content calls for them (reusing strong source assets or generating Base64-embedded illustrations when available, without forcing irrelevant pictures where not needed).
> 4. **Screen-Fullness-First Pagination & Minimal Scroll on Knowledge Slides (`单屏饱满度优先：先填满当前页再拆页，知识点页尽量不做太多下滑`)**: "Prefer page-turns over scrolling" presupposes **filling the current screen to a balanced `75%–88%` visual occupancy first**! **Strictly ban** leaving half a slide empty while splitting cohesive items (like vocabulary grids, short passage translations, or compact knowledge rows) onto extra slides. Conversely, on **knowledge-explanation & inquiry slides**, use compact multi-column/horizontal layouts to keep content within a single screen (`0px` scroll by default; at most `<= 15%–20%` slight overflow only when preserving an indivisible knowledge set, never long webpage scrolling).
> 5. **One Question Per Slide, Question Directly as Title & Standalone Summary (`一页一问、问题直作唯一标题、【课堂小结】独立成页`)**: If a topic has two progressive core inquiry questions, split them into two separate slides—never cram intra-slide sub-pagination or `"重看设问 / 返回上一步"` buttons. Make the **bare question itself the sole top title** (strictly banning `[Generic Title Row] + [Question Banner]` double headers and `【破题设问】`/`"追问："`/`"问题一"` prefixes). Place **Classroom Summary (`课堂小结`)** on its own **dedicated standalone closing slide** presented directly on entry.
> 6. **Faithful Analytical Rewriting (`忠于原意，适度改写降重`)**: Keep canonical primary texts, citations, formulas, and standard glosses **100% verbatim accurate**, while reorganizing and re-expressing analytical commentary, inquiry takeaways, and closing remarks from source lesson plans or old PPTs into crisp, original classroom language rather than copying word-for-word.
> 7. **Settings-Only Global Controls, Eye-Icon Hiding & Dedicated Thumbnail Slide Sorter (`全局辅助入设置、闭眼藏页、独立全屏缩略图调整顺序界面`)**: Converge non-core global utilities (such as `纯图赏景` and visual layout switchers) strictly inside the bottom-right `⚙` settings popover and hotkeys—never scattering them across content slides. Provide **per-slide Open/Closed Eye hide toggles** in `⚙` settings AND a **`调整页面顺序` entry** that opens a **dedicated full-screen `16:9` thumbnail sorting workspace** with drag/click reordering and explicit **unsaved-change save prompts**.

## When to Use

- Converting a PPT/PPTX, Google Slides deck, PDF, Word worksheet, or Markdown lesson plan into a 4K touch-screen interactive HTML courseware (standalone or paired beneath a subject-pedagogy skill like `junior-chinese-courseware`)
- Upgrading plain "text-box-on-solid-background" slides or scrolling-heavy lectures into theme-authentic, visually rich HTML stages with balanced `75%–88%` screen fullness, question-first anti-spoiler pacing, tactile reveal slots, and standalone `课堂小结` slides
- Adding or refining 4K classroom runtime controls: `⚙` settings utility convergence, per-slide eye-icon hiding with dynamic page numbering, and the full-screen thumbnail slide-order editor with save reminders

## Required Execution Workflow

Follow these steps in order every time this skill runs:

1. **Audit source material, theme spirit & cognitive sequence (`以授课认知顺序与文章精神底色拆解课堂节奏`)**:
   - Read every slide/section, canonical text, annotation, summary, and media asset.
   - Determine the **true thematic & historical aesthetic** of the lesson (e.g., classical landscape vs. revolutionary/Red spirit monumentality vs. modern realistic warmth vs. crisp scientific/editorial clarity) so visual design genuinely embodies the subject.
   - Verify pedagogical ordering (e.g., for classical prose or dense texts, **literal comprehension / passage疏通 must precede overall structural mapping `整体感知`**; `课堂小结` must stand as an independent closing slide rather than hiding at the bottom of exercises).
   - Rewrite source lesson-plan commentary and concluding prose into fresh, concise blackboard-grade phrasing while keeping primary texts and core scholarly points 100% accurate.
2. **Choreograph Screen-Full Pagination, Theme-Authentic Visuals, Anti-Spoiler Steps & Signature Highlight (`编排饱满单屏、依主题视觉造境、防剧透步进与专属亮点`)**:
   - **Fill current screen capacity (`75%–88%`) BEFORE splitting slides**: Consolidate vocabulary/term cards (`12–16` per screen in multi-column grids), short passage translations (by natural paragraph or full-screen capacity, never 1 short sentence per empty slide), and knowledge items (compact `2`-column grids or side-by-side rows). Keep knowledge-explanation slides cleanly within one screen (`0px` scroll default; `<= 15%–20%` slight overflow only if needed to avoid breaking an indivisible knowledge set; split into two full slides if taller).
   - **Enforce `一页一问` & bare-question headers**: Give each distinct core inquiry question its own slide without intra-slide sub-pages or `"返回上一步 / 重看设问"` toggles. Remove redundant generic titles above questions and strip all `【破题设问】` / `"追问"` / `"问题一"` prefixes. Ensure the top question matches the active stage interaction 1:1.
   - **Art-direct rich, content-driven HTML visual stages**: Reuse strong source images or invoke available image-generation tools to create Base64-embedded illustrations where slide content naturally calls for imagery (atmospheric cover, full-bleed dual-character backdrops, day/night or before/after contrast stages, seasonal/multi-mood cards, gentle contextual comprehension backdrops), paired with CSS/SVG/Canvas dynamic lighting and high-contrast foreground scrims.
   - **Design non-blank tactile reveal slots & Bespoke Signature Highlight**: Hide conclusions AND multi-aspect dimension titles initially inside frosted/dashed slots with subtle `①②③` + reveal SVG icons (never `opacity: 0` voids), and derive at least **1 novel interactive mechanic** directly from this lesson's core conceptual or literary tension.
3. **Build teacher-ready offline HTML with converged `⚙` controls & Full-Screen Slide Sorter**:
   - Keep global switches (`纯图赏景`, `配图版式切换`, etc.) exclusively inside `⚙` settings + keyboard shortcuts.
   - Assign stable `data-slide-id` attributes to every slide, wire per-slide **Open/Closed Eye hide toggles**, and build the **dedicated full-screen thumbnail `调整页面顺序` workspace** complete with live `16:9` miniature previews, drag/button reordering, prominent **unsaved-changes save bar**, close-without-saving confirmation, and offline single-file export persistence.
4. **Verify against the Delivery Checklist**: Audit pedagogical sequence, standalone `课堂小结`, rich theme-matched visual staging (zero plain white-card monotony and zero mismatched ink-wash clichés), screen-fullness-first pagination (`75%–88%` occupancy, zero half-empty split pages, minimal scroll on knowledge slides), zero upfront spoilers (including hidden dimension names + tactile non-blank cues), bare-question headers, working eye-hide + dynamic page counters, and full-screen thumbnail reordering with save prompts.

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
- **One Question Per Slide — Split Distinct Questions Instead of Intra-Slide Sub-Paging (`一页一问：不同核心设问拆页呈现，严禁“重看设问/返回上一步”`)**:
  - Whenever a theme involves **two progressive or distinct core inquiry questions**, **split them into two sequential slides**, dedicating each inquiry slide to **1 focal question**.
  - **Strictly ban** packing multiple sequential question stages inside one slide via internal sub-pages, step-replacing question bars, or cryptic `"重看设问"` / `"返回上一步"` / `"切换下一问"` buttons. *(Note: Do NOT confuse splitting distinct questions with prematurely splitting a single vocabulary or knowledge list—always fill a screen's capacity first for cohesive lists!)*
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
    1. **Footprint-preserving container**: Soft translucent surface tint + crisp `1.5px dashed` hairline border occupying the exact layout slot so the page looks structured and never jumps on reveal;
    2. **Zero-spoiler graphical cue**: Center a quiet **index numeral (`① / ② / ③` for multi-point slots) + delicate SVG reveal icon** (e.g., subtle tap-ripple / sparkle-eye / unfold glyph at `24px–28px`, `opacity: 0.55`, brightening to `0.95` with accent border tint on hover/focus)—**zero verbose sentences, zero answer spoilers**, yet any teacher immediately recognizes *"there is clickable hidden content right here"*;
    3. **Compact header step-dots (`步进圆点指示`)**: On slides with `[data-step]` beats, display subtle step dots (`○ ○ ○` → `● ● ○`, `8px` dots) at the right end of the slim header bar so the teacher always knows at a glance whether pressing the clicker will reveal another point on this slide or turn to the next page.

### 3. Extreme Verbal Minimalism & Faithful Analytical Rewriting (`界面文字极简去冗余 & 解析适度改写降重`)

- **Pure Minimalist Cover Text + Rich Atmospheric Cover Stage (`封面文字极简 + 画面依主题造境`)**:
  - **Text**: Show **ONLY Lesson Title + Author/Dynasty (or Source)**—strictly zero `"4K 讲解"`, `"多屏互动"`, `"统编教材·第X课"`, genre stamps, slogans/spoilers, or `"开始学习"` buttons.
  - **Visuals**: Never leave the cover as a bare plain-colored board! Pair the minimalist typography with a **full-bleed, theme-authentic visual backdrop, lighting mood, or layered artistic scene** (with a subtle readability veil/vignette behind the title) that immediately establishes the lesson's emotional and historical world.
- **Question Directly as Sole Slide Title (`问题直接作标题，杜绝“标题行 + 问题条”双层占位`)**:
  - When a slide revolves around a classroom question, **promote that question itself to the sole single-row top header** (`calc(34px~40px * var(--scale))`, slim header `<= 10%–12%` of stage height) or make it the centered focal anchor on a pure discussion slide.
  - **Strictly forbid** stacking a generic section title (`品析环境描写`) on top AND a second question bar (`文中是如何描写环境的？`) underneath! Keep conventional short noun titles (`32px–38px`, e.g., `全文诵读（一）`, `疏通文意（二）`, `课堂小结`) **only** for non-question stages.
- **Ban Decorative Prefix Tags & Mechanical Question Labels (`严禁堆砌修饰徽章与“追问/问题一”机械前缀`)**:
  - **Never** prepend bracketed or pill badges to questions: strictly ban `【破题设问】`, `【阅读任务】`, `【思辨议题】`, `【课堂情境】`, `【合作探究】`, `【核心问题】`, etc.
  - **Never** clutter slides with mechanical prefixes like `"追问："`, `"核心追问："`, `"思考："`, `"问题一："`, `"问题二："`, `"任务一："`. State the question cleanly and directly.
- **Faithful Analytical Rewriting (`忠于原意，适度改写降重`)**:
  - **100% Verbatim Anchor Fidelity**: Canonical literary originals, historical dates, authors, statutory definitions, formulas, and standard textbook word glosses must remain **100% verbatim accurate**.
  - **Re-express Commentary & Takeaways**: When adapting analytical explanations, comparative syntheses, and closing summaries from uploaded lesson plans, guided worksheets, or legacy PPTs, **preserve 100% of the pedagogical intent and key analytical points while reorganizing the wording into concise, natural classroom language**—avoiding mechanical word-for-word duplication of the source document.

### 4. Theme-Authentic HTML Visual Staging, Screen-Full Pagination & Bespoke Highlight (`释放 HTML 视觉优势、依主题造境、先填满再分页与每课原创亮点`)

- **Unleash HTML's Visual & Atmospheric Advantage — Ban "Plain Background + White Text Boxes" (`发挥 HTML 视觉优势，告别“素底粘白字”`)**:
  - Verbal minimalism (no noisy UI badges) must **never** degenerate into making 90% of slides flat monochrome backgrounds with plain white text cards! Leverage HTML's native strengths where static PPTs fall short:
    1. **Character & Historical Context Stages (`人物/背景铺底对映`)**: When introducing key figures or dual-character comparisons (e.g., two historical reformers, contrasting protagonists, author & era), use **full-bleed or left/right split portrait/scene backdrops** softened with gradient scrims, placing concise foreground `.reveal-slot` cards over the lower/inner veil rather than floating plain boxes on empty paper.
    2. **Dynamic Contrast & Multi-Facet Scenic Stages (`对比流转与多维意境设计`)**: Whenever the text features vivid contrasts (day vs. night, dawn mist vs. dusk cave, past vs. present, war vs. peace) or multi-part imagery (spring/summer/autumn/winter, sensory layers, spatial progression), build **split-screen light/color contrast stages, interactive state transitions, or individually art-directed thematic cards** whose imagery and color temperature shift with each step.
    3. **Contextual Comprehension / Translation Stages (`景随文移的精译/细读台`)**: Never turn multi-page passage comprehension or translation into 10 identical plain-background-plus-white-box slides! Give comprehension/translation pages **gentle, non-distracting contextual backdrop art or mood-shifting atmospheric gradients + frosted/textured scroll cards (`backdrop-filter` + high-contrast text scrims ensuring `>= 7:1` contrast)** so the visual mood evolves with each passage while text stays razor-sharp.
    4. **Clean Textured Reading & Drill Stages (`温润肌理的专注诵读/字词台`)**: Keep full-text reading, `/` pause marking, pronunciation grids, and drills free of busy foreground clutter, while enriching the canvas with subtle theme-matched paper/grain textures and refined framing rather than sterile flat white.
- **Strict Theme Authenticity — Never Default Everything to Ink-Wash (`严守“契合主题”铁律，严禁不分文体乱套水墨风`)**:
  - Derive color palettes, textures, typography, and illustration styles **strictly from the specific text's era, genre, and spirit**:
    - **Classical poetry, ancient prose & traditional culture** → Song/Ming landscape wash, mineral cyan-jade or ocher, silk/Xuan-paper scroll warmth;
    - **Revolutionary heritage & Red spirit (`红色精神 / 革命文化`)** → Solemn heroic monumentality, woodcut/printmaking grain or dramatic documentary light, crimson-vermilion (`丹砂/曙光红`) + iron-charcoal + warm brass-gold, strong structured serif/sans contrast (**strictly forbid** dainty classical ink-wash!);
    - **Modern realistic essays, memoirs & fiction** → Cinematic natural light, warm nostalgic film/book-grain, expressive character/era illustration;
    - **Expository writing, science, architecture & news** → Crisp modern editorial magazine aesthetic, blueprint/photographic clarity, structured geometric cards;
    - **World literature, fables & imaginative tales** → Oil/watercolor storybook illustration or theatrical stage lighting matching cultural origin.
- **Content-Driven Image Strategy (`尽量图文并茂，按页面内容自然配图、不生搬硬套`)**:
  - Prioritize high-quality images extracted from the source PPT/DOCX when available and relevant.
  - When source files lack good visuals and a slide's subject naturally calls for visual staging (cover, figure portraits, scenic contrasts, seasonal/narrative cards, contextual backdrops), **actively use available image-generation tools (such as `image-generator`) to create theme-matched illustrations**, compress them cleanly, and Base64-embed them into the offline single-file HTML (falling back to multi-layered vector/Canvas scenes + rich CSS lighting only if no image generator is available). Do not force decorative images onto dense grammar/quiz slides where structured typography serves best.
- **Screen-Fullness-First Pagination & Minimal Scroll on Knowledge Slides (`先填满单屏容量再分页 + 知识点讲解页尽量不下滑`)**:
  - **Fill Current Screen Capacity First (`单屏饱满度 75%–88% 优先，严禁半屏留空就拆页`)**:
    - "Prefer page-turns over scrolling" **only applies AFTER the current screen is reasonably filled**! Leaving half a screen blank and pushing remaining items to a next slide is a major layout defect.
    - Pack multi-item sets efficiently using 2D layouts: place `12–16` vocabulary/pronunciation items onto **1 single screen** (`4×3`, `4×4`, or `5×3` grid); group classical translations by **whole short paragraphs or full-screen capacity** (never isolating one short sentence on an empty slide); arrange knowledge points in **`2`-column grids or compact side-by-side `example | explanation` rows** rather than tall single-column stacks.
  - **Minimize Vertical Scroll on Knowledge Slides (`知识点讲解页严控下滑`)**:
    - Target **`0px` vertical scroll (`<= 100vh` at `100%` scale)** as the standard for knowledge-explanation and inquiry slides through smart horizontal/grid density.
    - **Cohesion Micro-Tolerance**: Only when an indivisible, tightly related knowledge group (e.g., a complete 6-item lexical comparison) barely exceeds `100vh` may you permit **slight vertical scroll (`<= 15%–20%` viewport height)** to preserve structural integrity; if content exceeds `120%` of viewport height, split it into two equally full, balanced slides—**never** build long scrolling web pages.
- **Anti-Tab-Piling, Media Play Cap & Bespoke Highlight**: Ban lazy `"side-image + endless tab dump"` templates; cap GIFs & `<= 5.0s` videos at **3 plays max**; craft **at least 1 formally novel, touch-and-click-ready Bespoke Signature Highlight** born directly from *this* lesson's unique conceptual or literary tension.

### 5. Calibrated 4K Auto-Scaling Typography Ladder

Scale from `1707×960` (`effH = Math.min(stageHeight, stageWidth * 0.5625); finalScale = Math.max(0.62, effH / 960) * userScale`):

- **Functional micro-chrome (reading switches `♪ 范读` / `节奏 /` / `注音`, step dots)**: `calc(22px * var(--scale))` – `calc(28px * var(--scale))`
- **Compact noun slide title / bare question header**: `calc(32px * var(--scale))` – `calc(40px * var(--scale))` *(single slim top row `<= 10%–12%` height)*
- **Student-read baseline floor (pinyin, inline word glosses, table notes)**: `calc(40px * var(--scale))`
- **Teaching body text (translations, revealed dimension takeaways, summary points)**: `calc(42px * var(--scale))` – `calc(46px * var(--scale))`
- **Core literary / focal text**: `calc(52px * var(--scale))` – `calc(64px * var(--scale))`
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
- **Theme-authentic HTML visual richness & fullness-first pagination**: Cover pairs **minimalist Title + Author** with a rich theme-matched visual backdrop (never a plain white/beige board); character intros, scenic contrasts (e.g., day/night, four seasons), and comprehension/translation slides showcase HTML visual staging (dual-portrait backdrops, split/interactive lighting contrasts, mood-matched seasonal cards, contextual frosted-scroll backdrops) strictly tailored to the text's genre/era (never forcing ink-wash onto Red classics, modern prose, or science); every slide fills **`75%–88%` capacity** before splitting (zero half-empty vocabulary or single-sentence translation slides), while knowledge-explanation slides avoid heavy vertical scrolling (`0px` default, `<= 15%–20%` max micro-tolerance for indivisible sets).
- **Question-first anti-spoiler & `一页一问`**: Analysis/inquiry slides never expose conclusions upfront; multi-dimension point titles are hidden alongside explanations and support nonlinear tap-to-reveal; progressive multi-question topics are split into separate slides (`一页一问`, zero intra-slide sub-pages or `"重看设问"` buttons); top question matches main stage 1:1.
- **Non-blank tactile reveal cues**: Every default-hidden card, dimension slot, or translation box shows a clean dashed/frosted silhouette + subtle index/SVG tap cue (zero `opacity: 0` blank mystery voids, and zero noisy text prompt banners).
- **Verbal minimalism & faithful rewriting**: Inquiry slides use the **bare question directly as the sole top title** (zero `"标题行 + 问题条"` double headers, zero `【破题设问】`/`【思辨议题】` badges or `"追问："`/`"问题一"` prefixes); commentary and summaries are faithfully rewritten rather than copied verbatim from lesson plans, while primary texts stay 100% accurate.
- **Settings convergence, eye-hiding & full-screen Slide Sorter**: `纯图赏景` and global switches live strictly inside `⚙` settings + hotkeys (zero buttons cluttering content slides); eye-icon hiding dynamically updates visible page counts; clicking `调整页面顺序` in `⚙` opens the **full-screen `16:9` thumbnail sorter**, highlights a **save reminder** upon reordering, guards unsaved exits, and persists saved order across `localStorage` and offline HTML export.

## Gotchas

- **Turning the whole deck into plain solid-color slides with white boxes (`错把“文字极简”当成“画面素白”，做成白底粘字，或不分题材乱套水墨风`)**: Stripping verbose UI tags does NOT mean stripping visual design! Use full-bleed character/scene backdrops, day-vs-night or seasonal visual contrasts, and contextual frosted comprehension stages—and match the aesthetic strictly to the text's theme (Red revolutionary monumentality, modern cinematic realism, crisp science editorial, or classical landscape—never cookie-cutter ink-wash!).
- **Splitting slides prematurely while leaving half the screen empty (`单屏只放几个字词或短短一句话就换页，大片留空`)**: Always fill the current slide to `75%–88%` visual occupancy first (e.g., `12–16` vocabulary items in one `4×3`/`4×4` grid, full short paragraphs per translation slide, side-by-side knowledge rows) before splitting; meanwhile keep knowledge slides free of long scrolling.
- **Leaving default-hidden slides looking completely blank (`去掉文字提示后直接设 opacity:0，新老师以为页面坏了或空白`)**: Never hide answer cards or multi-point slots by making them invisible voids! Always render a subtle dashed/frosted slot with a wordless `①②③` + reveal SVG icon so any teacher immediately spots clickable regions without reading noisy banners.
- **Exposing multi-dimension sub-headings upfront (`左侧分点标题全亮出来，直接剧透思考方向`)**: On *"from what aspects…"* slides, hide the dimension names inside the masked slots too—reveal both the dimension name and takeaway together when clicked or stepped.
- **Double-header clutter & mechanical prefix tags (`顶栏写个大标题下面又横一条“【思辨议题】核心追问：……”`)**: Delete the generic title, delete `【…】` tags and `"追问/问题一"` prefixes, and make the clean question itself the sole top header.
- **Hiding `课堂小结` at the bottom of exercises or putting `整体感知` before `疏通文意`**: In classical prose, translate/疏通 first so students understand the text before mapping overall structure; always give `课堂小结` its own dedicated closing slide.
- **Cramming slide reordering inside the tiny `⚙` menu or breaking hidden-slide indices after reorder**: Always open a full-screen `16:9` thumbnail modal from `⚙ → 调整页面顺序` with an explicit unsaved-change save prompt, and key both slide order and eye-hiding by stable `data-slide-id` rather than mutable array indices!
