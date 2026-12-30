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
