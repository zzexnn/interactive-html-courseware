# 通用 HTML 课件接口

运行步骤见 [制作与验收](SKILL.md)。使用 Python 3.9 或以上版本，Windows 可用 `py -3`。Pillow 可用于图片压缩。通用工程无需学科计划文件。

## 工程示例

manifest.json 可从以下配置起步。

```json
{"title":"观察与解释","deck_id":"observe-01","theme":"modern-editorial"}
```

slides_01_open.html 的最小示例如下。

```html
<section class="slide-card" data-title="比较两组数据" data-guided>
  <div class="slide-stage-shell">
    <header class="slide-head-bar"><h2 class="slide-question-title">哪组数据变化更快？</h2></header>
    <div class="slide-body-fill">
      <p class="recite-passage">同一小时内，甲从 10 增至 16，乙从 20 增至 24。比较每小时的增加量。</p>
      <div class="reveal-slot" role="button" tabindex="0" data-step="1">
        <span class="slot-cue"><span class="slot-cue-num">核对计算</span></span>
        <span class="slot-content" data-answer>甲增加 6，乙增加 4，甲更快。</span>
      </div>
    </div>
  </div>
</section>
```

## 课堂放映

- 在设置中点“全屏放映”，也可按 F 切换全屏。按 Esc 退出浏览器全屏。内嵌预览受限时，用浏览器单独打开 HTML。
- 单指在画面上向右滑前进，向左滑后退。与箭头按钮、翻页笔一样，先逐步揭晓或收起，再切换可见页面。竖向滚动、双指缩放和播放器操作不翻页。
- 翻页笔可发送 PageDown / PageUp、右 / 左、下 / 上或媒体下一首 / 上一首。空格、回车前进，退格后退。输入时或操作媒体时保留控件按键，焦点在按钮上时空格和回车仍操作该按钮。
- 自定义拖动或横向操作区标 `data-no-swipe`，避免与翻页冲突。旧 HTML 需要重新组装才能获得新版操作。


[课堂工具与页面管理](references/controls.md) 含批注、计时、翻页、课时跳转和页面维护。

## 可选配置

- 多课时可给各 section.slide-card 标 data-period="1" 等正整数，也可在 manifest.json 用 block_periods 将各 data-block 名称映射到课时编号。单课时不显示跳转行。
- 如需某一非交互元素跟随已有的一步出现，可设 data-cw-at="1" 引用本页唯一的 data-step="1"。不要在元素本身再设步骤。

- `slides_files` 指定页面文件次序，`audio_file` 指定跨页音频。相对路径以工程目录为准，`output_dir` 默认为 dist。
- `theme` 支持 classical-jade、classical-frost、red-monument、warm-realism、stark-woodcut、modern-editorial。
- `data-atmo` 可选 song-landscape、song-dawn、song-dusk、season-spring、season-summer、season-autumn、season-winter、frost-moon、red-monument、warm-cinema、stark-woodcut、modern-blueprint。
- 为背景设置 `data-img-slot="cover"`，图片放入 images/cover.png 或对应的 JPG、JPEG、WebP 文件。manifest.json 的 image_slots 数组可为每个图位配置 slot、slide_label、usage、aspect_ratio、prompt_zh、prompt_en 和 local_file。明确填写 local_file 后只读取指定路径。图片不存在或为空时停止组装，修正路径后再运行。需要按图位名自动匹配或暂时留空时，省略 local_file。自动组装只读取工程 images/ 和工程根目录。放映时临时补到 dist/images/ 的图片须导入后导出，或先拷回工程 images/ 再组装，以免混入旧图。
- `data-step` 用递增正整数，`data-guided` 用于需严格按顺序揭晓的页面。提示词指向已知材料。答案放在 .reveal-slot 的直接子元素 .slot-content 内。按 N 打开提示，展开详细备注时全班可见。设置里可全屏放映、隐藏页面、调序、导入图像和导出。
- `manifest.craft` 可选开启离线质感与音效：`grain`（轻纸纹）、`frame`（书卷双线框，封面与全出血页自动隐退）、`progress_track`（`"line"` 或 `"temp"` 底部进度轨）、`sound`（零音频 Web Audio 合成音效开关，`window.cwSound` / `data-sound`，编辑态与静态导出自动静默）。
- `manifest.fonts` 可选声明本地字体文件，本机安装 `fonttools`（及 `brotli`）时按本课用字自动子集化内嵌 WOFF2，否则平滑回退到精选系统字体栈。
- 自定义控件可监听 `cw:slidechange`、`cw:reset` 与 `cw:modechange`（配合 `[data-interactive-only]` / `[data-static-fallback]` 与 `CoursewareDeck.isStatic()` / `isEditing()` 实现静态与编辑优雅降级）。公共样式、模板与脚本集中在 templates 目录。共用组装入口为 scripts/assemble_courseware.py 的 `assemble` 函数，接口版本为 3。调用方可通过 validate 在成品写入前核对已编号的页面。

## 离线资源和版本

- 文件名与默认 deck_id 保留完整标题，包括“·第一课时”等后缀。手动指定 output_html 时为每课时使用不同文件名。更换内嵌配图、修改课件内容或重新导出后，旧版缓存中的隐藏状态与页序不再覆盖新版设置。
- 页面中 video、audio、source、img、track 的本地 src 和视频 poster 会按原文件内嵌。相对路径只从工程目录解析，指定输出目录的资源时须写明完整的相对路径。空跨页音频会中止组装。缺失、空文件、网络链接和 srcset 会中止组装。自定义 CSS、脚本动态加载的资源需另行内嵌，断网重开检查。翻页时暂停当前页的音视频，返回可手动续播。跨页音频保留播放状态。播放器内的横滑不触发翻页。
- 通过 images 目录临时显示的图片，在浏览器中按图位名导入后再导出。核对导入数量及实际图位。重新组装时加 --qa 刷新投屏检查页，旧检查页不代表本次结果。

## 引擎与投屏检查

通用模块 3.1.0 使用 ENGINE_API 3，采用 **1920×1080 锁定等比缩放舞台**，可独立运行。制作标准见 [课件制作通则](references/production.md)。模板统一换行后校验，课程样式和行为放在工程的 custom.css 和 custom.js。运行 --qa 后在浏览器打开工程内的 layout_check.html。问题标题、原文、译文、拼音、释义优先用内置组件。自定义页面可在相应文本容器写 data-reading-role="question"、"passage"、"translation"、"pinyin"、"gloss"。普通教学文字默认按 1920×1080 下 40px 下限（≈ PPT 20 号字）检查，720p、1080p、2160p 正文对应实显下限分别为 26.7、40、80 CSS px。多分辨率通过后还需检查图片底纹、动态画面、SVG、画布和真实投屏。旧 HTML 已内嵌原模板，升级后需从原工程重新组装。

在通用目录用 Node.js 22.13+ 和 jsdom 29 运行 `node tests/navigation.cjs`，模拟按键、触屏、全屏状态与异常。维护者同时检出两个仓库时可再运行 `node tests/navigation.cjs ../junior-chinese-courseware/scripts/assemble_courseware.py --legacy --html-only` 核对编辑模式。实际触控屏、翻页笔和浏览器全屏另行试播。

## 图文与动态合成

见 [选图、构图字段与可运行结构](references/scene-composition.md)。支持可选的局部静音短片、与原步骤联动的图层和随可见页更新的进度变量。旧工程无需补字段。用 Node.js 22+、jsdom 29 和 Python 3 执行 `node tests/navigation.cjs` 、`node tests/scenes.cjs` 和 `node tests/classroom.cjs`。媒体状态测试模拟播放事件，真实解码和投影效果另测。


## 嵌入其他工具

通过 Python 调用 assemble(build_dir, manifest, validate=..., extensions=..., publish=...)。扩展由调用方从可信的本地模块读取，清单不能注入扩展。以上三个关键字参数均可省略，独立入口不依赖任何学科仓库。

- validate(html, count, warnings) 在写文件前校验页面，可以抛错阻止输出。
- extensions 是可选字典。css 放在基础样式后。setup 在保存初始 DOM 后执行一次，可读取 originalBody 和 exportOfflineSingleFile(filename, asBlob)。返回 Blob 时不触发下载。运行时公开 CoursewareDeck.syncEditedSteps(slide) 以重新同步已编辑的步骤。
- inspect_slide 是 QA 专用的异步函数体，可访问 slide、label、deck、issues、steps。只在独立检查页逐页调用，不进入成品。
- publish(html_path, files) 接收成品 HTML 的绝对路径与全部待写文本的路径字典。提供该回调时由调用方负责写入与异常处理，支持和其他格式一起完成校验后提交。

运行 `python3 -B -m unittest discover -s tests` 复查扩展边界。升级引擎时统一维护 references 中的制作通则与操作说明。不要将其他入口的私有模块加入本仓库。
