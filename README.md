# interactive-html-courseware

用于构建 **100% 离线、适配 4K 教室触控大屏与多分辨率笔记本** 的单文件交互式 HTML 课堂课件的 Agent Skill（支持从 PPT/PPTX、PDF、教案转换或全新设计）。

## 核心规范

详细规则见 [`SKILL.md`](./SKILL.md)，涵盖以下 5 项核心标准：

1. **视口自适应排版**：以 4K 教学一体机（`1707×960` CSS 视口，DPR 2.25）为基准按比例动态缩放字号，支持 `A- / A+` 手动微调与三层中文字体栈。
2. **零冗余全屏画布**：去除常驻顶部栏与全屏底部导航栏，使用角落半透明悬浮设置按钮，最大化教学展示面积。
3. **溢出平滑滚动与下滑提示**：大字号内容超出单屏时永不裁切，自动检测溢出并展示可点击的 `↓ 下滑查看更多内容` 悬浮提示。
4. **沉浸式离线视觉**：所有图片压缩后以 Base64 内嵌于单 HTML 文件中，支持意象点击切图、纯图赏景模式、作者页右侧渐隐融合肖像与可交互历史时间轴。
5. **学生视角纯净度与课堂节奏**：主画面不出现教师操作提示词（统一收纳至教师备注抽屉），解析与答案默认隐藏以配合口头提问后逐项展开。

## 安装使用

### 方式一：通过 `skills` CLI 安装

```bash
npx skills add zzexnn/interactive-html-courseware
```

### 方式二：手动克隆到 Skills 目录

```bash
git clone https://github.com/zzexnn/interactive-html-courseware.git ~/.agents/skills/interactive-html-courseware
```

> 不同 AI 编程助手的技能目录可能为 `~/.claude/skills/`、`~/.gemini/skills/` 或项目内 `.agents/skills/`，按所用工具克隆至对应目录即可。
