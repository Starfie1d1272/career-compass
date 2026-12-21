import { readFileSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CORE_TOOL_SPECS } from '../core/tool-specs.ts'
import { startMcpServer } from '../mcp/server.ts'
import { inspectResumeLayout } from '../resume/inspect-layout.ts'
import type { LayoutPresetId } from '../resume/layout.ts'
import { createWebWorkbenchServer } from '../web/server.ts'

function readPackageVersion(): string {
  try {
    const here = dirname(fileURLToPath(import.meta.url))
    const pkgPath = here.endsWith('/lib') || here.endsWith('\\lib')
      ? resolve(here, '..', 'package.json')
      : resolve(here, '..', '..', 'package.json')
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as { version?: string }
    if (pkg.version) return pkg.version
  } catch {
    // ignore
  }
  return '0.0.0'
}

const VERSION = readPackageVersion()

function getFlagValue(args: readonly string[], flag: string): string | undefined {
  const idx = args.indexOf(flag)
  if (idx >= 0 && idx + 1 < args.length) {
    return args[idx + 1]
  }
  const prefix = `${flag}=`
  const eq = args.find((a) => a.startsWith(prefix))
  return eq ? eq.slice(prefix.length) : undefined
}

function hasFlag(args: readonly string[], flag: string): boolean {
  return args.includes(flag)
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = []
  for await (const chunk of process.stdin) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }
  return Buffer.concat(chunks).toString('utf8')
}

function printHelp(): void {
  const toolNames = CORE_TOOL_SPECS.map((s) => s.name).join(', ')
  process.stdout.write(
    [
      `career-compass v${VERSION}`,
      '',
      'Usage:',
      '  career-compass exec <tool_name> [--workspace <dir>] [--json <json> | --stdin]',
      '  career-compass inspect-layout <resume_path> [--workspace <dir>] [--preset balanced|compact|airy] [--screenshot <out.png>]',
      '  career-compass setup [--agent <antigravity|cursor|claude|codex|all>] [--workspace <dir>] [--dry-run]',
      '  career-compass mcp [--workspace <dir>]',
      '  career-compass ui [--workspace <dir>] [--port <port>]',
      '  career-compass --version',
      '  career-compass --help',
      '',
      'Commands:',
      `  exec            Execute a core tool directly without MCP (${toolNames}).`,
      '  inspect-layout  Measure real A4 pagination, overflow, and orphan bullets in headless Chrome.',
      '  setup           Auto-configure MCP for Antigravity / Cursor, or print one-line commands for Claude Code / Codex.',
      '  mcp             Start stdio MCP server exposing the 4 career_* tools.',
      '  ui              Start local browser workbench (Jobs Board + Resume Preview + Evidence + Print PDF).',
      '',
    ].join('\n'),
  )
}

async function upsertJsonMcpConfig(
  configPath: string,
  entry: { command: string; args: string[] },
  dryRun: boolean,
): Promise<{ path: string; status: 'updated' | 'dry-run' }> {
  let root: Record<string, unknown> = {}
  try {
    const raw = await readFile(configPath, 'utf8')
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      root = parsed as Record<string, unknown>
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code
    if (code !== 'ENOENT') {
      throw new Error(`Failed to parse existing config ${configPath}: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  const prevServers =
    root.mcpServers && typeof root.mcpServers === 'object' && !Array.isArray(root.mcpServers)
      ? (root.mcpServers as Record<string, unknown>)
      : {}
  const next = {
    ...root,
    mcpServers: {
      ...prevServers,
      'career-compass': entry,
    },
  }

  if (dryRun) {
    return { path: configPath, status: 'dry-run' }
  }

  await mkdir(dirname(configPath), { recursive: true })
  await writeFile(configPath, `${JSON.stringify(next, null, 2)}\n`, 'utf8')
  return { path: configPath, status: 'updated' }
}

async function handleExec(args: readonly string[], workspaceRoot: string): Promise<void> {
  const toolName = args[1]
  if (!toolName || toolName.startsWith('-')) {
    const available = CORE_TOOL_SPECS.map((s) => s.name).join(', ')
    process.stderr.write(`Missing <tool_name>. Available tools: ${available}\n`)
    process.exit(1)
  }

  const spec = CORE_TOOL_SPECS.find((s) => s.name === toolName)
  if (!spec) {
    const available = CORE_TOOL_SPECS.map((s) => s.name).join(', ')
    process.stderr.write(`Unknown tool: ${toolName}. Available tools: ${available}\n`)
    process.exit(1)
  }

  const jsonFlag = getFlagValue(args, '--json')
  const useStdin = hasFlag(args, '--stdin')
  let rawJson = '{}'
  if (jsonFlag !== undefined) {
    rawJson = jsonFlag
  } else if (useStdin) {
    rawJson = (await readStdin()).trim() || '{}'
  } else if (!process.stdin.isTTY) {
    const piped = (await readStdin()).trim()
    if (piped) rawJson = piped
  }

  let parsedArgs: unknown
  try {
    parsedArgs = JSON.parse(rawJson)
  } catch (err) {
    process.stderr.write(`Invalid JSON arguments: ${err instanceof Error ? err.message : String(err)}\n`)
    process.exit(1)
  }

  if (!parsedArgs || typeof parsedArgs !== 'object' || Array.isArray(parsedArgs)) {
    process.stderr.write('Tool arguments must be a JSON object.\n')
    process.exit(1)
  }

  const result = await spec.execute(workspaceRoot, parsedArgs as Record<string, unknown>)
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)
}

async function handleSetup(args: readonly string[], workspaceRoot: string): Promise<void> {
  const agent = (getFlagValue(args, '--agent') ?? 'all').toLowerCase()
  const dryRun = hasFlag(args, '--dry-run')
  const validAgents = new Set(['antigravity', 'cursor', 'claude', 'codex', 'all'])
  if (!validAgents.has(agent)) {
    process.stderr.write(`Invalid --agent value: ${agent}. Expected: antigravity, cursor, claude, codex, all\n`)
    process.exit(1)
  }

  const home = homedir()
  const cliPath = resolve(fileURLToPath(import.meta.url))
  const serverEntry = {
    command: process.execPath,
    args: [cliPath, 'mcp', '--workspace', workspaceRoot],
  }

  const jsonTargets: Array<{ name: string; configPath: string }> = []
  if (agent === 'antigravity' || agent === 'all') {
    jsonTargets.push({ name: 'Antigravity', configPath: join(home, '.gemini', 'antigravity', 'mcp_config.json') })
  }
  if (agent === 'cursor' || agent === 'all') {
    jsonTargets.push({ name: 'Cursor', configPath: join(home, '.cursor', 'mcp.json') })
  }

  const lines: string[] = []
  for (const target of jsonTargets) {
    const res = await upsertJsonMcpConfig(target.configPath, serverEntry, dryRun)
    lines.push(`[${res.status}] ${target.name}: ${res.path}`)
  }

  if (agent === 'claude' || agent === 'all') {
    lines.push(`[cmd] Claude Code: claude mcp add career-compass -- "${process.execPath}" "${cliPath}" mcp --workspace "${workspaceRoot}"`)
  }
  if (agent === 'codex' || agent === 'all') {
    lines.push(`[cmd] Codex:       codex mcp add career-compass -- "${process.execPath}" "${cliPath}" mcp --workspace "${workspaceRoot}"`)
  }
  if (agent === 'all') {
    lines.push('[tip] Install Skill for 70+ agents: npx skills add Starfie1d1272/career-compass')
  }

  process.stdout.write(`${lines.join('\n')}\n`)
}

async function main(): Promise<void> {
  const args = process.argv.slice(2)
  const command = args[0]

  if (!command || command === '--help' || command === '-h') {
    printHelp()
    return
  }

  if (command === '--version' || command === '-v') {
    process.stdout.write(`${VERSION}\n`)
    return
  }

  const workspaceRoot = resolve(getFlagValue(args, '--workspace') ?? process.cwd())

  if (command === 'exec') {
    await handleExec(args, workspaceRoot)
    return
  }

  if (command === 'inspect-layout') {
    const resumePath = args[1]
    if (!resumePath || resumePath.startsWith('-')) {
      process.stderr.write('Missing <resume_path>. Usage: career-compass inspect-layout <resume_path> [--workspace <dir>] [--preset balanced|compact|airy] [--screenshot <out.png>]\n')
      process.exit(1)
    }
    const presetRaw = (getFlagValue(args, '--preset') ?? 'balanced').toLowerCase()
    if (presetRaw !== 'balanced' && presetRaw !== 'compact' && presetRaw !== 'airy') {
      process.stderr.write(`Invalid --preset value: ${presetRaw}. Expected: balanced, compact, airy\n`)
      process.exit(1)
    }
    const screenshotPath = getFlagValue(args, '--screenshot')
    const result = await inspectResumeLayout({
      resumePath,
      workspaceRoot,
      preset: presetRaw as LayoutPresetId,
      screenshotPath,
    })
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)
    if (!result.ok) process.exit(1)
    return
  }

  if (command === 'setup') {
    await handleSetup(args, workspaceRoot)
    return
  }

  if (command === 'mcp') {
    startMcpServer(workspaceRoot)
    return
  }

  if (command === 'ui') {
    const portRaw = getFlagValue(args, '--port')
    const port = portRaw ? Number(portRaw) : 4317
    if (!Number.isInteger(port) || port < 0 || port > 65535) {
      process.stderr.write(`Invalid --port value: ${portRaw}\n`)
      process.exit(1)
    }

    const handle = await createWebWorkbenchServer({ workspaceRoot, port })
    process.stdout.write(`Career Compass UI running at ${handle.url}\nWorkspace: ${workspaceRoot}\n`)

    const shutdown = () => {
      void handle.close().then(() => process.exit(0))
    }
    process.on('SIGINT', shutdown)
    process.on('SIGTERM', shutdown)
    return
  }

  process.stderr.write(`Unknown command: ${command}\n`)
  printHelp()
  process.exit(1)
}

main().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`)
  process.exit(1)
})
