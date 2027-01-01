# Career Compass

[![CI](https://github.com/Starfie1d1272/career-compass/actions/workflows/ci.yml/badge.svg)](https://github.com/Starfie1d1272/career-compass/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Starfie1d1272/career-compass)](https://github.com/Starfie1d1272/career-compass/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Career Compass 是一个开源的 AI 职业探索与求职协作助手。用你熟悉的 Agent 梳理经历、对照真实岗位、定制简历和准备面试，把值得留存的资料和判断放回同一个本地工作区。它与 Agent 的原生记忆互补：具体事实、数字、措辞和用户纠正都能回到原始资料核验，换对话或换 Agent 也能继续。

## 怎么用它求职

1. **认识自己，也认识岗位。** 从一段经历或一份职位描述（JD）开始。和 Agent 对照几份真实岗位的日常任务、门槛和地点等约束，把你的判断记下来，区分已确认、待验证和已推翻的偏好。
2. **为目标岗位写简历。** 挑最能说明你适合这个岗位的经历，写清你实际负责了什么、做过哪些决定、带来了什么结果。在预览里点简历原句查出处，或复制引用回原来的 AI 对话，讨论这一句是否准确、面试官会追问什么。
3. **投完再归档，按当时的材料复盘。** 你亲自提交，再标记已投，保留当时可用的 JD 和简历快照。面试准备优先用实际投出的那版，跟进结果和面试反馈可以接着记。

不必按顺序走。手里已经有 JD，就从它开始；想改一句简历，也可以直接从那一句回到对话。

## 效果预览

| 简历预览 · 点击要点查出处 | 岗位看板 · 状态与跟进 |
| :---: | :---: |
| ![简历预览点击要点查看 experiences 原文摘录](./docs/screenshots/resume-evidence.png) | ![岗位看板与详情抽屉](./docs/screenshots/jobs-board.png) |
| *点击已关联出处的要点，查看对应经历与原文摘录。* | *按截止日与跟进日排序，详情抽屉展示结论、摘要与历史申请。* |

预览支持导出 A4 PDF，并区分已匹配出处和待核对的简历要点。程序检查原句能否定位、摘录是否确实出现在经历文件里；摘录够不够支撑这句话、写法能不能突出你的贡献，由你和 Agent 判断。悬停要点或用 Tab 聚焦后点「复制引用」，会复制简历路径、位置和原句，不会发送消息或修改文件。

## 两种使用方式

### 方式一：DSH Desktop 原生插件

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

### 方式二：通用 Agent（如 Codex / Claude Code / Cursor / Antigravity / Qoder）

直接把下面这段话发给支持 Skill 和本地命令的 Agent。可以先用 CLI 和浏览器工作台，不必配置 MCP：

> **“帮我安装 https://github.com/Starfie1d1272/career-compass（用 `npx skills add Starfie1d1272/career-compass` 加载 `career` skill），在当前目录用 `npx -y github:Starfie1d1272/career-compass ui --port 4317` 拉起浏览器工作台并把地址发给我，然后陪我梳理第一段经历。”**

<details>
<summary>手动安装与可选 MCP 配置</summary>

```bash
# 1. 安装 career Skill
npx skills add Starfie1d1272/career-compass

# 2. 安装 CLI；下方 MCP 配置按需使用
npm i -g github:Starfie1d1272/career-compass
claude mcp add career-compass -- career-compass mcp --workspace "$(pwd)"   # Claude Code
codex mcp add career-compass -- career-compass mcp --workspace "$(pwd)"    # Codex
career-compass setup --agent antigravity --workspace "$(pwd)"              # Antigravity（自动写绝对路径）
career-compass setup --agent cursor --workspace "$(pwd)"                   # Cursor（自动写绝对路径）

# 3. 启动本地浏览器工作台（原生 window.print() 保存 PDF，SSE 实时同步）
npx -y github:Starfie1d1272/career-compass ui --workspace "$(pwd)" --port 4317
```

</details>

工作台与 Agent 共享同一份本地 `career/` 目录。CLI 可以直接调用核心工具；浏览器工作台方便查看岗位和简历。需要 Agent 定制或检索时，从浏览器工作台复制对应指令，粘贴回原来的对话即可。

---

## 开箱试用

安装或挂载完成后，直接对你的 Agent 说：

> **“用 career skill，帮我从这段经历/这份 JD 开始梳理，先建好 `career/` 并给我看岗位看板。”**

用现有资料时，`--workspace` 可指向工作区父目录或已有的 `career/`。首次使用可以从空目录保存第一条岗位，或先放入自己的个人资料与经历。

想试用时，把 [`examples/minimal-workspace/`](./examples/minimal-workspace/) 复制到独立目录，从副本运行：

```bash
career-compass exec career_check --workspace .
career-compass exec career_context --workspace . --json '{"task":"discover_jobs","date":"2027-01-01","query":"签到交接"}'
career-compass exec career_context --workspace . --json '{"task":"tailor_resume","job":"demo-app-2027-002"}'
career-compass exec career_material --workspace . --json '{"action":"preview","kind":"resume","id":"demo-app-2027-002"}'
```

搜索结果给出参考原件路径。按 `decisions[].source` 改现役选材源稿后，再用 `career_material render` 生成简历和旁边的证据文件。旧库可先用 `career_migrate` 预演；它不需要重抄原件或覆盖已投递附件。

---

## 数据存储与卸载

- 工作资料保存在你选定工作区的 `career/` 目录中。记录是可直接阅读和迁移的 Markdown、UTF-8 CSV、YAML、JSON，另可保存归档 PDF。Career Compass 本身不把资料上传到服务器；你选用的 Agent 可能按其服务和设置将读取的上下文发给模型。
- 卸载方式：
  - DSH Desktop：`dsh plugin --profile <your-profile> remove career-compass`
  - 通用套件：移除 MCP 配置与 `skills/career/` 目录即可。
- **卸载或停用不会删除工作区内的 `career/` 文件**，你的所有记录随时可直接阅读与迁移。

---

## 文档与许可

- [设计与实现](./docs/DEVELOPMENT.md)：工作区如何积累资料、Agent 和工具如何分工，以及 CLI、工具契约和构建方式。
- [设计依据与参考资料](./docs/REFERENCES.md)：可追溯事实、修订时效与局部图谱的设计取舍。
- 本项目遵循 [MIT License](./LICENSE)。简历 Schema、模板与渲染核心适配自 `career-bank`（MIT License），详见 [NOTICE](./NOTICE) 与 [src/resume/LICENSE.career-bank](./src/resume/LICENSE.career-bank)。
