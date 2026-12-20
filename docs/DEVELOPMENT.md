# Development & Architecture

This document holds the repository structure, tool contract reference, build/test commands, and internal verification notes for `career-compass`.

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
│   └── cli/                 # CLI entry (`career-compass mcp` / `career-compass ui`)
├── skills/career/           # Standard Agent Skill (`SKILL.md` + 4 on-demand references)
├── examples/minimal-workspace/
├── scripts/build.mjs        # Builds lib/index.js, lib/client.js, lib/client.css, lib/cli.js, lib/web-app.js
└── tests/                   # Vitest unit, integration, MCP, web server, and UI tests
```

## Canonical Tools (`CORE_TOOL_SPECS`)

Both DSH Host (`src/dsh/host/tools.ts`) and stdio MCP (`src/mcp/server.ts`) register the exact same 4 tools:

| Name | Purpose |
| --- | --- |
| `career_upsert_job` | Save/update job and dossier; guards possible duplicates; merges `stage="applied"` into archival flow |
| `career_update_status` | Update follow, stage, availability, deadline, follow-up date, next action; `mark_applied=true` or `stage="applied"` archives |
| `career_validate_resume` | Validate v1.0 YAML, hash raw bytes, verify non-empty source quotes in `career/experiences/<id>.md`, write sibling `.evidence.json` (pure JSON, zero explicit `undefined` keys) |
| `career_record_application` | First archival, same-application PDF/feedback supplement, or explicit `reapply=true` (idempotent when `application_id` is supplied) |

## DSH Direct Commands (`/career`)

| Command | Purpose |
| --- | --- |
| `/career toggle-follow <job_key>` | Toggle follow without a model turn |
| `/career mark-applied <job_key> [YYYY-MM-DD]` | Archive application without a model turn |
| `/career update-status <job_key> <stage>` | Update stage directly |
| `/career import-csv <path>` | Read-only idempotent import from Chinese campus-recruitment CSV (also merges sibling `批次.csv` rules) |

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
- `lib/cli.js` — CLI executable (`career-compass mcp` / `career-compass ui`)
- `lib/web-app.js` — Self-contained local browser workbench bundle
