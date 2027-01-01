import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import { watch, type FSWatcher } from 'node:fs'
import { readdir, readFile, stat } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { workbench, resumeItems, type WorkspaceResumeItem } from '../core/workbench.ts'
import { inspectWorkspace } from '../core/workspace.ts'
import { executeCareerCommand } from '../core/commands.ts'
import { listJobApplications } from '../core/applications.ts'
import { careerPaths, exists, resolveCareerWorkspace, workspaceFile, resolveWithinWorkspace } from '../core/io.ts'

export type { WorkspaceResumeItem }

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

export async function listWorkspaceResumeItems(workspaceRoot: string): Promise<WorkspaceResumeItem[]> {
  return resumeItems(await inspectWorkspace(workspaceRoot))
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
  const workspaceRoot = await resolveCareerWorkspace(options.workspaceRoot, true)
  const host = options.host ?? '127.0.0.1'
  const assetsDir = options.assetsDir ?? defaultAssetsDir()

  const sseClients = new Set<ServerResponse>()
  const watchedDirs = new Map<string, FSWatcher>()
  let closed = false
  let syncing = false
  let syncPending = false
  let debounceTimer: NodeJS.Timeout | null = null

  const broadcastChange = () => {
    if (closed) return
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      if (closed) return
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

  const attachWatcher = (dir: string, recursive: boolean, onEvent: (filename?: string) => void) => {
    if (watchedDirs.has(dir) || closed) return
    try {
      const w = recursive
        ? watch(dir, { persistent: false, recursive: true }, (_event, filename) => {
            onEvent(filename ? String(filename) : undefined)
          })
        : watch(dir, { persistent: false }, (_event, filename) => {
            onEvent(filename ? String(filename) : undefined)
          })
      w.on('error', () => {
        try {
          w.close()
        } catch {
          // ignore
        }
        watchedDirs.delete(dir)
      })
      watchedDirs.set(dir, w)
    } catch {
      if (recursive) {
        // Fallback when platform does not support recursive fs.watch
        attachWatcher(dir, false, onEvent)
      }
    }
  }

  const syncWatchers = async () => {
    if (closed) return
    if (syncing) {
      syncPending = true
      return
    }
    syncing = true
    try {
      do {
        syncPending = false
        if (closed) return

        // Prune watchers for directories that were removed
        for (const [dir, w] of watchedDirs) {
          if (dir === workspaceRoot) continue
          if (!(await exists(dir))) {
            try {
              w.close()
            } catch {
              // ignore
            }
            watchedDirs.delete(dir)
          }
        }

        // Always watch workspace root so creating `career/` in an empty workspace is detected
        attachWatcher(workspaceRoot, false, (filename) => {
          if (
            !filename ||
            filename === 'career' ||
            filename.startsWith('career/') ||
            filename.startsWith('career\\')
          ) {
            void syncWatchers()
            broadcastChange()
          }
        })

        const paths = careerPaths(workspaceRoot)
        const dirsToWatch: Array<{ dir: string; recursive: boolean }> = [
          { dir: paths.careerDir, recursive: true },
          { dir: paths.jobsDir, recursive: false },
          { dir: paths.dossiersDir, recursive: false },
          { dir: paths.resumesDir, recursive: false },
          { dir: paths.experiencesDir, recursive: false },
          { dir: paths.applicationsDir, recursive: false },
          { dir: paths.materialsDir, recursive: false },
          { dir: paths.formsDir, recursive: false },
        ]

        if (await exists(paths.applicationsDir)) {
          try {
            const entries = await readdir(paths.applicationsDir, { withFileTypes: true })
            for (const entry of entries) {
              if (entry.isDirectory() && !entry.name.startsWith('.tmp-')) {
                dirsToWatch.push({ dir: join(paths.applicationsDir, entry.name), recursive: false })
              }
            }
          } catch {
            // ignore transient directory read failures
          }
        }

        for (const { dir, recursive } of dirsToWatch) {
          if (!(await exists(dir))) continue
          attachWatcher(dir, recursive, () => {
            void syncWatchers()
            broadcastChange()
          })
        }
      } while (syncPending && !closed)
    } finally {
      syncing = false
    }
  }
  await syncWatchers()

  const server = createServer(async (req, res) => {
    const address = server.address()
    const port = typeof address === 'object' && address ? address.port : options.port
    const allowed = new Set([`${host}:${port}`, `localhost:${port}`])
    if (!allowed.has(req.headers.host ?? '') ||
        (req.headers.origin && req.headers.origin !== `http://${req.headers.host}`)) {
      sendJson(res, 403, { error: '来源不匹配' })
      return
    }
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
        const view = await workbench(workspaceRoot)
        sendJson(res, 200, { ...view, resumes: view.resumeItems.map(item => item.path) })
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
          absPath = await workspaceFile(workspaceRoot, relPath)
          resolveWithinWorkspace(careerPaths(workspaceRoot).careerDir, absPath)
          if (relPath.split(/[\\/]/).some(part => part.startsWith('.'))) throw new Error('路径越界')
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
        if (!req.headers['content-type']?.startsWith('application/json')) {
          sendJson(res, 415, { error: '需要 JSON' })
          return
        }
        const body = await readJsonBody(req)
        const rawCommand = typeof body.command === 'string' ? body.command : ''
        const cleaned = rawCommand.replace(/^\/career\s+/, '')
        if (!/^(?:toggle-follow|mark-applied|update-status|review)\s/.test(cleaned)) {
          sendJson(res, 400, { error: '未知操作' })
          return
        }
        const result = await executeCareerCommand(workspaceRoot, cleaned)
        void syncWatchers()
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
      closed = true
      if (debounceTimer) clearTimeout(debounceTimer)
      for (const w of watchedDirs.values()) {
        try {
          w.close()
        } catch {
          // ignore
        }
      }
      watchedDirs.clear()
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
