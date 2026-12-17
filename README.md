# interactive-html-courseware

面向 **4K 教室触控大屏与多分辨率笔记本** 的课堂交互式 HTML 课件导演与舞台引擎 Skill——站在**真实讲台授课教师视角**设计设问步进、防剧透无字暗示、依主题动态视觉造境、单屏饱满容量编排与全屏缩略图备课调序，并通过 **预置 4K 底座模板 + 分批写页组装（`assemble_courseware.py`）** 彻底根除单轮长输出流式超时。

## 核心亮点

1. **预置底座模板 + 分批极速组装（100% 告别 `5m0s` 超时）**：内置 [`templates/`](./templates/)（4K 双轨样式、HTML5 `<canvas>` 动态光影引擎、课堂运行时控制器）与 [`scripts/assemble_courseware.py`](./scripts/assemble_courseware.py)，模型只需分 3～4 个小批次编写页面内容（每次 `<= 300` 行），1 秒合成完整课件包。
2. **最高视觉效果优先（单图探活 · 有额度不设上限 · 无额度转 HTML5 `<canvas>` 光影底座 + `images/` 补图包）**：
   - 配额充足时，独立生成全课所需高清插画（不限张数、不拼合卷）；
   - 明令禁止手搓丑陋冗长的具象 SVG，内置 12 套“代码视频级” **HTML5 `<canvas>` 实时云雾/丁达尔光束/四季粒子/红色星火/暖光散景/现代流光蓝图引擎（`data-atmo`）**；
   - 配额耗尽（`429`）时 5 秒熔断，自动输出 `课件.html` + `images/` 空目录 + `配图生成清单.md`。用户生图存入 `images/`（`.png/.jpg/.jpeg/.webp` 免改后缀自动识别）按 `F5` 即刻生效，亦可在 `⚙` 设置中一键压缩固化为单个离线 `.html` 文件。
3. **教师本位课堂交互**：设问先行防剧透（分点/维度名一并隐藏于 `.reveal-slot` 无字暗示槽内，支持非线性点选与翻页笔步进）、先填满单屏 `75%–88%` 容量再拆页、知识点页严控下滑、问题直接作唯一标题、【课堂小结】独立成页。
4. **备课级页面管理**：全局控件收敛入右下角 `⚙` 设置，支持全页睁眼/闭眼跳过隐藏与独立全屏 `16:9` 缩略图拖拽调序工作台（含未保存提醒与离线导出固化）。

## 安装使用

```bash
npx skills add zzexnn/interactive-html-courseware
# 或手动克隆
git clone https://github.com/zzexnn/interactive-html-courseware.git ~/.agents/skills/interactive-html-courseware
```
