# Development & Architecture

## 产品设计

### 把判断留在工作区

职业方向在具体选择中逐渐形成。用户可以带着一段经历或一份 JD 进来，让 Agent 比较真实岗位的日常任务、门槛和校招规则，再用反馈缩小下一轮范围。暂时查不到的条件留作待核实。Agent 推荐过一家公司，不代表用户偏好这家公司；结论的来源和状态要随记录留下。

| 工作区资料 | 留下什么 |
| --- | --- |
| `career/profile.yml`、`career/preferences.md`、`career/reference/` | 个人资料、偏好原文、访谈和参考附件；保留原语境 |
| `career/experiences/`、`career/knowledge.yml` | 经历原件，以及带范围、来源和版本的事实、判断、约束与表达 |
| `career/materials/`、`career/forms/` | 现役选材源稿、本人认可的表达版本与逐句出处 |
| `career/jobs/jobs.csv`、`career/jobs/dossiers/` | 岗位状态、真实 JD、规则来源，以及用户和 Agent 做过的比较 |
| `career/resumes/`、`career/applications/` | 岗位定制稿及证据文件；投递后另存材料快照并追加反馈 |

Agent 的原生记忆有助于理解背景和偏好，但不保证精确召回事实、数字、措辞及多轮讨论中的细微纠正。工作区提供可检索、核验、纠正和迁移的资料；Agent 以已确认的事实、尚待验证的偏好及此前的取舍为依据。每条记录都应让用户有机会回看和纠正，不必逐条弹窗批准。

### 审核具体到一句话

一处出处匹配成功，说明程序找到了简历原句及经历摘录，不代表摘录足以支撑措辞或推断。比如，产品后来有了某个功能，不等于用户当初出于那个原因发起项目；由同伴或 AI 实现某段代码，也不意味着用户只是参与者。岗位定制需要把实际主导的决策、责任和结果写出来，并用面试官视角看这句话能引出什么有价值的追问。

预览负责定位原句和展示出处；讨论留在用户原来的 AI 对话里，复制一条引用就能接着聊。澄清事实、归属或动机时，按用户的纠正更新源经历及受影响的草稿；只调整某个岗位的叙述时，只改这份稿。修改稿件后重新生成证据，已投递快照不随之改动。

### 让 Agent 和工具各做自己的事

- **Agent** 用 `career` Skill 和现有资料协助检索、比较、写作和演练。用户在原来的对话中反馈、取舍和决定下一步，最终投递由本人完成。
- **仓库** 负责确定性的文件操作、来源定位、状态更新、渲染和归档。给 Agent 用原生 CLI，也提供 MCP 与 DSH Host 工具入口；给人用浏览器工作台或 DSH 界面，共用同一套业务逻辑。
- **归档** 独立于外部投递。用户标记已投后，保存当时可用的 JD、简历及匹配的证据。有实际投递材料就注明；只有当时的工作区草稿或没有简历，也如实区分。面试准备优先用实际投递材料，后续反馈可以追加到此次记录。

### 接手旧库

从父目录或已有 `career/` 执行 `career_check`。用 `career-compass exec career_migrate --json '{"capture_resumes":true}'` 预演时，保留披露的异常和待核项；重跑时设置 `apply:true` 才写。迁移保留旧投递附件、经历与参考原件。仅格式明确的本人城市硬条件会转换：例如 `## 已确认` 下的「求职城市仅考虑甲城（2027-01-01 本人确认）」，且城市出现在 profile 的 `location_preferences` 里。普通城市偏好和不确定陈述仍是原文。结构化通用城市约束接管筛选后，旧硬条件如不同只作为出处展示；冲突或过期条件仍按各自范围解析。

`career_context` 返回按任务适用的知识和原件入口。参考资料按路径列出，按需检索文件名与可读的 Markdown、文本及数据文件；PDF 和图片留在原地，按名称寻找，不自动抽取全文。已过原截止日列为待复查，地点不明或可远程的岗位跟城市匹配分开。归档清单异常提示具体路径，能定位岗位时只将那一岗移到待复查。实际归档的完整性检查仍独立保留。

## Architecture: Shared Core + Dual Thin Shells

```text
career-compass/
├── src/
│   ├── core/                # Zero-DSH business logic (IO, locks, CSV, jobs, evidence, archival, commands, tool specs)
│   ├── resume/              # v1.0 YAML schema, raw-index JSON pointers, safe inline MD, compiler, templates, print HTML
│   ├── ui/                  # Pure React JobsBoard & ResumePreviewView wired through CareerUiAdapter
│   ├── dsh/                 # Shell A: DSH Desktop native plugin (host + client + real host type contracts)
│   ├── mcp/                 # Shell B: Zero-dependency stdio JSON-RPC 2.0 MCP server
│   ├── web/                 # Shell B: Zero-Express Node HTTP + SSE local browser workbench
│   └── cli/                 # Native CLI (exec, inspect-layout, setup, mcp, ui)
├── skills/career/           # Standard Agent Skill (`SKILL.md` + on-demand references)
├── examples/minimal-workspace/
├── scripts/build.mjs        # Builds lib/index.js, lib/client.js, lib/client.css, lib/cli.js, lib/web-app.js
└── tests/                   # Vitest unit, integration, MCP, web server, and UI tests
```

## Canonical Tools (`CORE_TOOL_SPECS`)

DSH Host (`src/dsh/host/tools.ts`), stdio MCP (`src/mcp/server.ts`), and native CLI (`career-compass exec`) use the same tool specs:

| Name | Purpose |
| --- | --- |
| `career_upsert_job` | Save/update job and dossier; guards possible duplicates; merges `stage="applied"` into archival flow |
| `career_update_status` | Update follow, stage, availability, deadline, follow-up date, next action; `mark_applied=true` or `stage="applied"` archives |
| `career_context` | Read scoped job discovery, tailoring, forms, interview snapshots, or exploration sources |
| `career_check` / `career_migrate` | Check workspace integrity and preview or apply legacy migration |
| `career_revise` / `career_impact` / `career_review` | Save a versioned correction, trace affected claims, and record an optional-note verdict |
| `career_material` | Capture a validated old résumé or preview/render from a résumé or form source plan |
| `career_validate_resume` | For an unmanaged draft, validate v1.0 YAML, hash raw bytes, verify non-empty source quotes in `career/experiences/<id>.md`, write sibling `.evidence.json` (pure JSON, zero explicit `undefined` keys) |
| `career_record_application` | First archival, same-application PDF/feedback supplement, or explicit `reapply=true` (idempotent when `application_id` is supplied) |

Example: update the next action on the synthetic example job without configuring MCP. This writes to the workspace, so run it from a copy of [the example workspace](../examples/minimal-workspace/):

```bash
career-compass exec career_update_status --workspace . \
  --json '{"job_key":"demo-app-2027-002","next_action":"Review JD before drafting"}'
```

## DSH Direct Commands (`/career`)

| Command | Purpose |
| --- | --- |
| `/career toggle-follow <job_key>` | Toggle follow without a model turn |
| `/career mark-applied <job_key> [YYYY-MM-DD]` | Archive application without a model turn |
| `/career update-status <job_key> <stage>` | Update stage directly |
| `/career import-csv <path>` | Idempotent import into the workspace from Chinese campus-recruitment CSV (also merges sibling `批次.csv` rules); leaves source files unchanged |

## Local Development

```bash
pnpm install
pnpm typecheck
pnpm build
pnpm test
pnpm pack
```

Build outputs in `lib/`:
- `lib/index.js` — DSH Host plugin (Node ESM)
- `lib/client.js` — DSH Client plugin (`window.__ModuleLoader__.load`)
- `lib/client.css` — Shared stylesheet
- `lib/cli.js` — CLI executable
- `lib/web-app.js` — Self-contained local browser workbench bundle

## Offline CJK print font

Chromium's PDF writer may map a shared glyph back to a radical instead of the
Chinese character supplied in the résumé. Some PDF extractors ignore the
separate `ActualText` override. The shared print HTML embeds a small WOFF2
subset with distinct glyph IDs for radical aliases. Its CSS ranges leave
unaffected characters, including Latin, on the original font stack. This is
used by both **Save PDF** and **Export HTML**, including offline.

To regenerate the checked-in subset, fetch the
[Noto Sans SC variable TTF](https://raw.githubusercontent.com/notofonts/noto-cjk/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/Variable/TTF/Subset/NotoSansSC-VF.ttf)
and the Unicode 17.0.0
[`EquivalentUnifiedIdeograph.txt`](https://www.unicode.org/Public/17.0.0/ucd/EquivalentUnifiedIdeograph.txt), then run:

```bash
uv run --no-project --with fonttools==4.69.1 --with brotli==1.2.1 python \
  scripts/generate-print-cjk-font.py NotoSansSC-VF.ttf EquivalentUnifiedIdeograph.txt
```

When updating the subset, print a Chinese fixture with ordinary characters
(`南京大学 行星科学 长门角`) and intentional radicals (`⾏ ⻓⻔⻆`), using regular
and bold weights. Verify the PDF with both `pdftotext` and pypdf, which exercise
different handling of `ActualText`; inspect the rendered page and clickable
links too. Build and export need no font tools, font installation, or network.
