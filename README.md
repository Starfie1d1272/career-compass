# Career Compass

[![CI](https://github.com/Starfie1d1272/career-compass/actions/workflows/ci.yml/badge.svg)](https://github.com/Starfie1d1272/career-compass/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Starfie1d1272/career-compass)](https://github.com/Starfie1d1272/career-compass/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

一个把「真实经历整理、校招岗位跟踪、证据可溯源简历预览与纯净 A4 PDF 打印、一次投递归档」装进本地工作区的开源工具——同时支持 **DSH Desktop 原生插件** 与 **任意 Agent（Skill + MCP + 本地浏览器工作台）**。

---

## 效果预览

| 简历预览 · 点击要点查出处 | 岗位看板 · 状态与跟进 |
| :---: | :---: |
| ![简历预览点击要点查看 experiences 原文摘录](./docs/screenshots/resume-evidence.png) | ![岗位看板与详情抽屉](./docs/screenshots/jobs-board.png) |
| *点击任意简历要点，直接展示对应经历标题与原文摘录。* | *按截止日与跟进日排序，详情抽屉展示结论、摘要与历史申请。* |

---

### 审核简历要点

预览显示可见简介和经历要点的摘录匹配数量。点击原句可查看出处，检查本人贡献、决策过程和数字口径。校验工具会把缺少唯一陈述映射的要点列入 `evidence.needs_review`（`missing_claim`）。重新校验时传入整份草稿的陈述。

在网页版或 DSH 中，悬停简历要点或按 Tab 键聚焦操作。点浮动工具栏的「复制引用」，复制简历路径、位置和原句，粘贴回自己的 AI 对话再提问。点正文或「查看出处」查看摘录。引用不会发送消息或修改文件，已投递快照也可引用讨论。

## 两种使用方式

### 方式一：DSH Desktop 原生插件（界面一键安装，双面板直连对话）

1. 在 DSH Desktop 中打开 **插件 → + 添加插件**。
2. 直接粘贴仓库地址：
   ```text
   https://github.com/Starfie1d1272/career-compass
   ```
   点击**安装**并在完成后点击**立即启用**即可（无需本地构建或脚本审批）。

> **其他安装方式（可选）**：
> - 从 [GitHub Releases](https://github.com/Starfie1d1272/career-compass/releases) 复制最新 `career-compass-<version>.tgz` 下载链接粘贴到「添加插件」；
> - 或使用命令行：`dsh plugin --profile <your-profile> add /path/to/career-compass-<version>.tgz`。
>
> 启用后即可在工作区中：
> - 从右侧栏引导入口打开 **岗位看板**；
> - 直接打开任意 `.resume.yml` 或归档 `applications/<id>/resume.yml` 进入 **简历预览**；
> - 点击「关注 / 标记已投 / 改阶段」直接写入本地文件，无需消耗模型回合；点击「定制简历 / 模拟面试」直接发送到当前对话。

### 方式二：通用 Agent（Antigravity / Codex / Qoder / Claude Code / Cursor）

#### 推荐：零配置，一句话交给你的 Agent

直接把下面这段话发给当前 Agent，它会自动完成 Skill 安装、工作区初始化并拉起本地浏览器工作台（无需手改 JSON、无需配置 MCP）：

> **“帮我安装 https://github.com/Starfie1d1272/career-compass（用 `npx skills add Starfie1d1272/career-compass` 加载 `career` skill），在当前目录用 `npx -y github:Starfie1d1272/career-compass ui --port 4317` 拉起浏览器工作台并把地址发给我，然后陪我梳理第一段经历。”**

<details>
<summary>进阶 / 手动一行命令（可选配置原生 MCP）</summary>

```bash
# 1. 一键安装 Skill（支持 70+ Agent：Antigravity / Codex / Qoder / Claude Code / Cursor 等）
npx skills add Starfie1d1272/career-compass

# 2. （可选）全局安装 CLI 后配置原生 MCP；不配也可直接用 npx -y github:Starfie1d1272/career-compass exec 兜底
npm i -g github:Starfie1d1272/career-compass
claude mcp add career-compass -- career-compass mcp --workspace "$(pwd)"   # Claude Code
codex mcp add career-compass -- career-compass mcp --workspace "$(pwd)"    # Codex
career-compass setup --agent antigravity --workspace "$(pwd)"              # Antigravity（自动写绝对路径）
career-compass setup --agent cursor --workspace "$(pwd)"                   # Cursor（自动写绝对路径）

# 3. 启动本地浏览器工作台（原生 window.print() 保存 PDF，SSE 实时同步）
npx -y github:Starfie1d1272/career-compass ui --workspace "$(pwd)" --port 4317
```

</details>

工作台与 Agent 共享同一份本地 `career/` 目录（SSE 实时同步）；需要 Agent 执笔或检索的按钮会一键复制带稳定岗位 ID 的指令，直接粘贴回当前对话即可。

---

## 开箱试用

安装或挂载完成后，直接对你的 Agent 说：

> **“用 career skill，帮我从这段经历/这份 JD 开始梳理，先建好 `career/` 并给我看岗位看板。”**

如果想先体验合成示例数据，可复制 [`examples/minimal-workspace/`](./examples/minimal-workspace/) 作为工作区根目录。

---

## 数据存储与卸载

- 所有数据均以纯文本保存在你当前工作区的 `career/` 目录中（Markdown、UTF-8 CSV、YAML、JSON 及可选归档 PDF），不上传任何第三方服务器。
- 卸载方式：
  - DSH Desktop：`dsh plugin --profile <your-profile> remove career-compass`
  - 通用套件：移除 MCP 配置与 `skills/career/` 目录即可。
- **卸载或停用不会删除工作区内的 `career/` 文件**，你的所有记录随时可直接阅读与迁移。

---

## 文档与许可

- 架构说明、工具契约、构建与测试见 [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md)。
- 本项目遵循 [MIT License](./LICENSE)。简历 Schema、模板与渲染核心适配自 `career-bank`（MIT License），详见 [NOTICE](./NOTICE) 与 [src/resume/LICENSE.career-bank](./src/resume/LICENSE.career-bank)。
