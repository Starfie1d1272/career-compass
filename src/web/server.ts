import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import { watch, type FSWatcher } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { executeCareerCommand } from '../core/commands.ts'
import { listJobApplications } from '../core/applications.ts'
import { careerPaths, exists, resolveWithinWorkspace } from '../core/io.ts'

export interface WebWorkbenchOptions {
  readonly workspaceRoot: string
  readonly port?: number
  readonly host?: string
  readonly assetsDir?: string
}

export interface WebWorkbenchHandle {
  readonly server: Server
  readonly port: number
  readonly url: string
  readonly close: () => Promise<void>
}

function defaultAssetsDir(): string {
  if (typeof import.meta.url === 'string' && import.meta.url.startsWith('file:')) {
    const here = dirname(fileURLToPath(import.meta.url))
    if (here.endsWith('/lib') || here.endsWith('\\lib')) {
      return here
    }
    return resolve(here, '..', '..', 'lib')
  }
  return resolve(process.cwd(), 'lib')
}

async function listAvailableResumes(workspaceRoot: string): Promise<string[]> {
  const paths = careerPaths(workspaceRoot)
  const found: string[] = []

  if (await exists(paths.resumesDir)) {
    const entries = await readdir(paths.resumesDir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isFile() && /\.resume\.ya?ml$/i.test(entry.name)) {
        found.push(`career/resumes/${entry.name}`)
      }
    }
  }

  if (await exists(paths.applicationsDir)) {
    const dirs = await readdir(paths.applicationsDir, { withFileTypes: true })
    for (const dir of dirs) {
      if (!dir.isDirectory() || dir.name.startsWith('.tmp-')) continue
      for (const name of ['resume.yml', 'resume.yaml']) {
        const candidate = join(paths.applicationsDir, dir.name, name)
        if (await exists(candidate)) {
          found.push(`career/applications/${dir.name}/${name}`)
        }
      }
    }
  }

  return found.sort()
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(JSON.stringify(payload))
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) return {}
  return JSON.parse(raw) as Record<string, unknown>
}

const INDEX_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Career Compass</title>
  <link rel="stylesheet" href="/assets/app.css" />
  <style>
    html, body, #root { margin: 0; padding: 0; height: 100%; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/assets/app.js"></script>
</body>
</html>`

export async function createWebWorkbenchServer(
  options: WebWorkbenchOptions,
): Promise<WebWorkbenchHandle> {
  const workspaceRoot = resolve(options.workspaceRoot)
  const host = options.host ?? '127.0.0.1'
  const assetsDir = options.assetsDir ?? defaultAssetsDir()

  const sseClients = new Set<ServerResponse>()
  const watchers: FSWatcher[] = []
  let debounceTimer: NodeJS.Timeout | null = null

  const broadcastChange = () => {
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      const msg = `event: change\ndata: ${JSON.stringify({ ts: Date.now() })}\n\n`
      for (const client of sseClients) {
        try {
          client.write(msg)
        } catch {
          sseClients.delete(client)
        }
      }
    }, 120)
  }

  const startWatchers = async () => {
    const paths = careerPaths(workspaceRoot)
    const dirsToWatch = [
      paths.careerDir,
      paths.jobsDir,
      paths.dossiersDir,
      paths.resumesDir,
      paths.experiencesDir,
      paths.applicationsDir,
    ]
    for (const dir of dirsToWatch) {
      if (!(await exists(dir))) continue
      try {
        const w = watch(dir, { persistent: false }, () => broadcastChange())
        w.on('error', () => {
          // Ignore watcher errors on transient directories
        })
        watchers.push(w)
      } catch {
        // Best-effort directory watching
      }
    }
  }
  await startWatchers()

  const server = createServer(async (req, res) => {
    const urlObj = new URL(req.url ?? '/', `http://${host}`)
    const pathname = urlObj.pathname

    try {
      if (req.method === 'GET' && pathname === '/') {
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
        })
        res.end(INDEX_HTML)
        return
      }

      if (req.method === 'GET' && pathname === '/assets/app.js') {
        const js = await readFile(join(assetsDir, 'web-app.js'))
        res.writeHead(200, {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'no-store',
        })
        res.end(js)
        return
      }

      if (req.method === 'GET' && pathname === '/assets/app.css') {
        const css = await readFile(join(assetsDir, 'client.css'))
        res.writeHead(200, {
          'Content-Type': 'text/css; charset=utf-8',
          'Cache-Control': 'no-store',
        })
        res.end(css)
        return
      }

      if (req.method === 'GET' && pathname === '/api/workspace') {
        const resumes = await listAvailableResumes(workspaceRoot)
        sendJson(res, 200, { workspaceRoot, resumes })
        return
      }

      if (req.method === 'GET' && pathname === '/api/file') {
        const relPath = urlObj.searchParams.get('path') ?? ''
        if (!relPath) {
          sendJson(res, 400, { error: 'Missing path parameter' })
          return
        }
        let absPath: string
        try {
          absPath = resolveWithinWorkspace(workspaceRoot, relPath)
        } catch (err) {
          sendJson(res, 403, { error: err instanceof Error ? err.message : 'Forbidden path' })
          return
        }
        if (!(await exists(absPath))) {
          sendJson(res, 404, { error: 'Not found' })
          return
        }
        const bytes = await readFile(absPath)
        res.writeHead(200, {
          'Content-Type': 'application/octet-stream',
          'Cache-Control': 'no-store',
        })
        res.end(bytes)
        return
      }

      if (req.method === 'GET' && pathname === '/api/applications') {
        const jobKey = urlObj.searchParams.get('job_key') ?? ''
        if (!jobKey) {
          sendJson(res, 400, { error: 'Missing job_key parameter' })
          return
        }
        const applications = await listJobApplications(workspaceRoot, jobKey)
        sendJson(res, 200, { applications })
        return
      }

      if (req.method === 'POST' && pathname === '/api/command') {
        const body = await readJsonBody(req)
        const rawCommand = typeof body.command === 'string' ? body.command : ''
        const cleaned = rawCommand.replace(/^\/career\s+/, '')
        const result = await executeCareerCommand(workspaceRoot, cleaned)
        broadcastChange()
        sendJson(res, result.kind === 'success' ? 200 : 400, result)
        return
      }

      if (req.method === 'GET' && pathname === '/api/events') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        })
        res.write(': connected\n\n')
        sseClients.add(res)
        const heartbeat = setInterval(() => {
          try {
            res.write(': ping\n\n')
          } catch {
            clearInterval(heartbeat)
            sseClients.delete(res)
          }
        }, 25000)
        req.on('close', () => {
          clearInterval(heartbeat)
          sseClients.delete(res)
        })
        return
      }

      sendJson(res, 404, { error: 'Not found' })
    } catch (error) {
      sendJson(res, 500, { error: error instanceof Error ? error.message : String(error) })
    }
  })

  await new Promise<void>((resolveListen, rejectListen) => {
    server.once('error', rejectListen)
    server.listen(options.port ?? 0, host, () => resolveListen())
  })

  const addr = server.address()
  const actualPort = typeof addr === 'object' && addr ? addr.port : (options.port ?? 0)
  const url = `http://${host}:${actualPort}`

  return {
    server,
    port: actualPort,
    url,
    async close() {
      if (debounceTimer) clearTimeout(debounceTimer)
      for (const w of watchers) {
        try {
          w.close()
        } catch {
          // ignore
        }
      }
      for (const client of sseClients) {
        try {
          client.end()
        } catch {
          // ignore
        }
      }
      sseClients.clear()
      await new Promise<void>((resolveClose) => server.close(() => resolveClose()))
    },
  }
}
