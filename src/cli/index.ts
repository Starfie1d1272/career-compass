import { resolve } from 'node:path'
import { startMcpServer } from '../mcp/server.ts'
import { createWebWorkbenchServer } from '../web/server.ts'

const VERSION = '0.2.0'

function getFlagValue(args: readonly string[], flag: string): string | undefined {
  const idx = args.indexOf(flag)
  if (idx >= 0 && idx + 1 < args.length) {
    return args[idx + 1]
  }
  const prefix = `${flag}=`
  const eq = args.find((a) => a.startsWith(prefix))
  return eq ? eq.slice(prefix.length) : undefined
}

function printHelp(): void {
  process.stdout.write(
    [
      `career-compass v${VERSION}`,
      '',
      'Usage:',
      '  career-compass mcp [--workspace <dir>]',
      '  career-compass ui [--workspace <dir>] [--port <port>]',
      '  career-compass --version',
      '  career-compass --help',
      '',
      'Commands:',
      '  mcp   Start stdio MCP server exposing the 4 career_* tools.',
      '  ui    Start local browser workbench (Jobs Board + Resume Preview + Evidence + Print PDF).',
      '',
    ].join('\n'),
  )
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
