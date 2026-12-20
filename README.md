# dsh-career

**面向 DeepSeek Harness (DSH) Desktop 的求职探索、校招跟踪与证据关联简历插件（v1 / `CAREER-001.1`）。**

从一段个人经历或一份目标 JD 出发，在当前会话工作区内完成真实岗位检索与对照、证据可溯源的 v1.0 简历定制与纯净 A4 PDF 打印、一键投递归档以及基于历史申请的模拟面试准备。

---

## 核心特性

- **对话驱动，零前置填表**  
  首次需要保存时自动在当前工作区下创建 `career/`。缺失信息只在会改变当下判断时追问，无需维护复杂表单或独立 Web 服务。
- **单一 Skill + 按需领域参考**  
  随包通过 `ctx.skills.registerProvider` 注册 `career` Skill，常驻精简路由，按任务动态加载：
  - `onboarding.md`：旧简历 PDF / 口述经历建档，区分本人、团队与 AI 边界
  - `discovery.md`：多岗日常工作推演与四维对照，复合反馈调整下一轮检索
  - `campus-recruitment.md`：硬条件与优先项、届别/到岗/转正/志愿互斥/内推顺序核对
  - `resume-and-interview.md`：证据逐条核验、拦截无依据数字、基于冻结版本模拟面试
- **原生双面板 UI（无独立 HTTP 服务）**
  - **岗位看板 (`JobsTab`)**：本地离线排序（7 天内截止 / 跟进到期优先，过期未投标`待复核`，终结阶段不提醒），点击关注、手动改阶段、一键“标记已投”直接走 `ctx.remote.commands.execute` → `/career ...`，**零模型回合**。
  - **简历预览 (`ResumePreview`)**：自动匹配 `.resume.yml` / `.resume.yaml` 及归档目录下的 `resume.yml`，实时校验并排版；点击陈述按原始 YAML JSON Pointer 查看出处摘录，顶部默认折叠显示被拦截的无依据陈述条数，内置隔离 `<iframe>` 纯净 A4 打印与“导出打印 HTML”兜底方案。
- **原子写入与幂等归档**
  - 同一工作区写入串行排队 + 临时文件原子替换（`rename`），避免并发丢字段；
  - `expected` 基线冲突检测，禁止旧表覆盖新表；
  - “标记已投”一次完成，自动冻结 `jd.md`、`resume.yml`、摘要匹配的 `evidence.json` 及可选 `resume.pdf` 到 `career/applications/<application_id>/`，不强求 PDF、不弹窗、不回退面试进度；
  - 重复点击或索引写入中断后重试自动复用同一 `application_id`；仅明确 `reapply: true` 时新建申请记录。

---

## 架构概览

```text
dsh-career/
├── package.json                 # dsh.bundle.patch + dsh.client + ./client 导出
├── cordis.patch.yml             # 声明挂载 dsh-career 插件
├── scripts/build.mjs            # 产出 lib/index.js (ESM) 与 lib/client.js (__ModuleLoader__)
├── src/
│   ├── host/                    # 原子读写、CSV、岗位/导入、证据校验、应用归档、Tool、/career 命令、Skill Provider
│   ├── client/                  # JobsTab 看板、ResumePreview 预览、SHA-256 与局部样式
│   ├── resume/                  # 复用的 v1.0 Schema、共享原始索引指针、编译器、模板与纯净打印 HTML
│   └── types/dsh.ts             # 与 DSH 宿主接口对齐的本地契约类型
├── skills/career/               # SKILL.md 与 4 份按需加载参考文档
├── examples/minimal-workspace/  # 100% 合成的最小工作区示例（不含任何个人原件）
└── tests/                       # Vitest 确定性逻辑与双面板 UI 测试
```

> **写入单一路径**：UI 按钮调用 `ctx.remote.commands.execute(sessionId, '/career ...', [])`，Agent 工具调用 `career_*`，二者底层复用同一组 Host 写入函数，不新建 RPC、HTTP 服务或让 Client 直接写文件。

---

## 安装与干净 DSH Desktop Profile 验证

### 1. 构建并打包 `.tgz`

需要 Node.js >= 20 与 pnpm：

```bash
pnpm install
pnpm typecheck
pnpm build
pnpm test
pnpm pack
```

执行后会在仓库根目录生成 `dsh-career-0.1.0.tgz`（预构建产物，安装时无需授权执行构建脚本）。

### 2. 安装到干净的 Desktop Profile

```bash
dsh plugin --profile <your-clean-profile> add ./dsh-career-0.1.0.tgz
```

查看生效配置层确认已挂载：

```bash
dsh --profile <your-clean-profile> --dump-config
```

### 3. 安装后验证清单

1. 打开 DSH Desktop 并打开任意工作区（可先复制 `examples/minimal-workspace/` 体验合成数据）。
2. 确认加载了一个 `career` Skill、右侧边栏出现 **岗位看板** Tab，且打开任意 `.resume.yml` 自动使用 **简历预览**。
3. **无模型写入链路**：在岗位看板点击“☆ 关注岗位”，无需触发模型回合；重启 DSH Desktop 后关注状态仍保持。
4. **断网可用性**：断开网络重新打开看板，本地待办、7 天截止提醒与档案展开仍正常显示。
5. **证据与打印**：打开 `career/resumes/demo-app-2027-002.resume.yml`，点击任意要点可查看 `experiences/*.md` 原文摘录；点击“打印 / 保存 PDF”检查分页、中文文字可选、无界面按钮与证据标记残留。
6. **一次投递与备面**：点击“标记已投”或在对话中说“这个岗我刚投了”，直接生成 `career/applications/<id>/` 归档且无需选文件或二次确认。

### 4. 卸载与数据安全

```bash
dsh plugin --profile <your-clean-profile> remove dsh-career
```

停用或卸载插件**不会删除**工作区中的 `career/` 目录，所有 Markdown、CSV、YAML 与归档 PDF 仍可直接阅读。

---

## 工作区目录结构

```text
career/
├── profile.yml
├── experiences/<id>.md
├── preferences.md
├── campus-knowledge/                    # 可选 PDF 或 Markdown
├── jobs/
│   ├── jobs.csv                         # UTF-8 标准引号转义
│   └── dossiers/<job_key>.md
├── resumes/
│   ├── <job_key>.resume.yml             # v1.0 YAML Schema
│   └── <job_key>.evidence.json          # Host 生成的版本、sha256、pointer、claims 与 excluded
└── applications/<application_id>/
    ├── jd.md                            # 冻结原文
    ├── resume.yml                       # 冻结草稿或提交件
    ├── resume.pdf                       # 可选，支持事后补入
    ├── evidence.json                    # 摘要匹配时冻结
    └── outcome.md                       # 首条记来源，后续只追加反馈
```

---

## Host 工具与 `/career` 命令

| 类型 | 名称 | 职责 |
| --- | --- | --- |
| Tool | `career_upsert_job` | 保存/更新岗位与 JD 档案；同名缺标识返回 `possible_duplicate`；失败复查保留旧 `verified_at` |
| Tool | `career_update_status` | 更新关注、阶段、跟进与下一步；`mark_applied=true` 或 `stage="applied"` 自动走归档 |
| Tool | `career_validate_resume` | 按原始字节计算 `resume_sha256`，共享原始索引定位 JSON Pointer 并校验来源摘录 |
| Tool | `career_record_application` | 幂等冻结材料并更新进度，默认复用同岗申请 ID；明确 `reapply=true` 才新建 |
| Command | `/career toggle-follow <job_key>` | 看板直接切换关注（无模型回合） |
| Command | `/career mark-applied <job_key> [date]` | 看板一键归档已投（无模型回合） |
| Command | `/career update-status <job_key> <stage>` | 看板手动修改阶段（无模型回合） |
| Command | `/career import-csv <path>` | 幂等导入中文校招岗位表并解析相对历史 JD 链接 |

---

## 开发与测试

```bash
pnpm typecheck    # TypeScript 严格类型检查
pnpm build        # 构建 lib/index.js 与 lib/client.js
pnpm test         # 运行全部 Vitest 确定性逻辑与双面板 UI 测试
pnpm pack --dry-run
```

测试覆盖范围（`tests/`）：
- `workspace-concurrency.test.ts`：并发写入不丢字段、外部编辑冲突检测、岗位关闭不清进度
- `applications.test.ts`：无 PDF 归档、快照移入后索引写入中断再试、重复标记不回退面试进度、显式再次投递
- `resume-evidence.test.ts`：隐藏项 / `order` 重排 / 分页指针不变性、同文歧义与 `itemName` 消歧、摘要过期检测
- `jobs-import.test.ts`：URL hash 片段保留、疑似重复保护、批次隔离、复查失败保留 `verified_at`、中文 CSV 幂等导入
- `plugin-wiring.test.ts`：Host 注册与 Skill Provider、`/career` 直接命令、`JobsTab` 离线排序与空状态、`ResumePreview` 错误防旧预览/点击查出处/折叠拦截栏/摘要过期隐藏

---

## 致谢与许可

- 本项目遵循 [MIT License](./LICENSE)。
- `src/resume/*` 复用了开源项目 `career-bank`（MIT License，Copyright (c) 2026 zhiweio）的简历 Schema、编译、模板、排版与渲染模块，详见 [NOTICE](./NOTICE) 与 [src/resume/LICENSE.career-bank](./src/resume/LICENSE.career-bank)。
