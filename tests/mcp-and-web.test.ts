import { execFile } from 'node:child_process'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { handleMcpRequest } from '../src/mcp/server.ts'
import { createWebWorkbenchServer } from '../src/web/server.ts'

const execFileAsync = promisify(execFile)
const CLI_PATH = resolve(process.cwd(), 'lib', 'cli.js')

describe('MCP stdio server & local browser workbench HTTP/SSE routes', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-mcp-web-'))
    await mkdir(join(root, 'career', 'resumes'), { recursive: true })
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('handles MCP initialize, tools/list, and tools/call for core tools', async () => {
    const initResp = await handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'initialize' }, root)
    expect(initResp?.result).toMatchObject({ serverInfo: { name: 'career-compass' } })

    const listResp = await handleMcpRequest({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, root)
    const tools = (listResp?.result as { tools: Array<{ name: string }> }).tools
    expect(tools.map((t) => t.name)).toEqual([
      'career_upsert_job',
      'career_update_status',
      'career_validate_resume',
      'career_record_application',
      'career_context',
      'career_check',
      'career_migrate',
      'career_revise',
      'career_impact',
      'career_review',
      'career_material',
    ])

    const callResp = await handleMcpRequest(
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: {
          name: 'career_upsert_job',
          arguments: { company: '星河智能', batch: '2027秋招', role: '后端工程师' },
        },
      },
      root,
    )
    const structured = (callResp?.result as { structuredContent: { status: string; job: { job_key: string } } })
      .structuredContent
    expect(structured.status).toBe('created')
    expect(structured.job.job_key).toBeTruthy()
  })

  it('serves local workbench routes, blocks path traversal, executes commands, and streams SSE', async () => {
    await writeFile(join(root, 'career', 'resumes', 'demo.resume.yml'), 'schema:\n  version: "1.0"\n', 'utf8')
    const handle = await createWebWorkbenchServer({ workspaceRoot: root, port: 0 })

    try {
      // 1. HTML shell
      const indexRes = await fetch(`${handle.url}/`)
      expect(indexRes.status).toBe(200)
      expect(await indexRes.text()).toContain('/assets/app.js')

      // 2. Workspace discovery (returns both legacy resumes[] and structured resumeItems[])
      const wsRes = await fetch(`${handle.url}/api/workspace`)
      const wsData = (await wsRes.json()) as {
        resumes: string[]
        resumeItems: Array<{ path: string; kind: string; label: string; sublabel: string; updatedAt: number }>
      }
      expect(wsData.resumes).toContain('career/resumes/demo.resume.yml')
      expect(wsData.resumeItems.some((item) => item.path === 'career/resumes/demo.resume.yml' && item.kind === 'draft')).toBe(true)

      // 3. Raw byte file read
      const fileRes = await fetch(`${handle.url}/api/file?path=career/resumes/demo.resume.yml`)
      expect(fileRes.status).toBe(200)
      expect(await fileRes.text()).toContain('version: "1.0"')

      // 4. Path traversal rejected with 403
      const traversalRes = await fetch(`${handle.url}/api/file?path=../../etc/passwd`)
      expect(traversalRes.status).toBe(403)

      // 5. Command execution creates/toggles job state
      const upsert = await handleMcpRequest(
        {
          jsonrpc: '2.0',
          id: 9,
          method: 'tools/call',
          params: { name: 'career_upsert_job', arguments: { company: '云杉', role: '前端' } },
        },
        root,
      )
      const jobKey = (upsert?.result as { structuredContent: { job: { job_key: string } } })
        .structuredContent.job.job_key

      const cmdRes = await fetch(`${handle.url}/api/command`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: `/career toggle-follow ${jobKey}` }),
      })
      expect(cmdRes.status).toBe(200)
      expect(await cmdRes.json()).toMatchObject({ kind: 'success' })

      const appRes = await fetch(`${handle.url}/api/applications?job_key=${jobKey}`)
      expect(appRes.status).toBe(200)
      expect(await appRes.json()).toEqual({ applications: [] })

      // 6. SSE stream connects cleanly
      const sseController = new AbortController()
      const sseRes = await fetch(`${handle.url}/api/events`, { signal: sseController.signal })
      expect(sseRes.headers.get('content-type')).toContain('text/event-stream')
      sseController.abort()
    } finally {
      await handle.close()
    }
  })

  it('builds readable resumeItems ordered drafts-first by mtimeMs desc with job and title fallbacks', async () => {
    const { utimes } = await import('node:fs/promises')
    const upsertRes = await handleMcpRequest(
      {
        jsonrpc: '2.0',
        id: 50,
        method: 'tools/call',
        params: {
          name: 'career_upsert_job',
          arguments: { company: '星海工具', batch: '2027校招', role: 'AI软件产品经理', location: '深圳' },
        },
      },
      root,
    )
    const jobKey = (upsertRes?.result as { structuredContent: { job: { job_key: string } } })
      .structuredContent.job.job_key

    const jobResumePath = join(root, 'career', 'resumes', `${jobKey}.resume.yml`)
    const titleResumePath = join(root, 'career', 'resumes', 'custom-title.resume.yml')
    const fallbackResumePath = join(root, 'career', 'resumes', 'plain-fallback.resume.yml')
    const archivedDir = join(root, 'career', 'applications', `20261220-${jobKey}`)
    await mkdir(archivedDir, { recursive: true })
    const archivedResumePath = join(archivedDir, 'resume.yml')
    await writeFile(join(archivedDir, 'outcome.md'), `- job_key: ${jobKey}\n`)

    await writeFile(jobResumePath, 'schema:\n  version: "1.0"\ndocument:\n  title: 被覆盖标题\n', 'utf8')
    await writeFile(titleResumePath, 'schema:\n  version: "1.0"\ndocument:\n  title: 通用技术产品经理\n', 'utf8')
    await writeFile(fallbackResumePath, 'schema:\n  version: "1.0"\n', 'utf8')
    await writeFile(archivedResumePath, 'schema:\n  version: "1.0"\n', 'utf8')

    // Set deterministic mtimes: titleResume newest, jobResume middle, fallback oldest
    await utimes(fallbackResumePath, new Date('2026-12-01T00:00:00Z'), new Date('2026-12-01T00:00:00Z'))
    await utimes(jobResumePath, new Date('2026-12-10T00:00:00Z'), new Date('2026-12-10T00:00:00Z'))
    await utimes(titleResumePath, new Date('2026-12-20T00:00:00Z'), new Date('2026-12-20T00:00:00Z'))

    const handle = await createWebWorkbenchServer({ workspaceRoot: root, port: 0 })
    try {
      const wsRes = await fetch(`${handle.url}/api/workspace`)
      const data = (await wsRes.json()) as {
        resumes: string[]
        resumeItems: Array<{ path: string; kind: string; label: string; sublabel: string; updatedAt: number }>
      }
      expect(data.resumes).toEqual(data.resumeItems.map((i) => i.path))
      expect(data.resumeItems.map((i) => i.kind)).toEqual(['draft', 'draft', 'draft', 'archived'])
      expect(data.resumeItems.map((i) => i.path)).toEqual([
        'career/resumes/custom-title.resume.yml',
        `career/resumes/${jobKey}.resume.yml`,
        'career/resumes/plain-fallback.resume.yml',
        `career/applications/20261220-${jobKey}/resume.yml`,
      ])
      expect(data.resumeItems[0].label).toBe('通用技术产品经理')
      expect(data.resumeItems[1].label).toBe('星海工具 · AI软件产品经理')
      expect(data.resumeItems[1].sublabel).toBe('2027校招 · 深圳')
      expect(data.resumeItems[2].label).toBe('plain-fallback')
      expect(data.resumeItems[3].label).toBe('星海工具 · AI软件产品经理')
      expect(data.resumeItems[3].sublabel).toBe(`20261220-${jobKey}`)
    } finally {
      await handle.close()
    }
  })

  it('watches empty workspace cold start and emits SSE change when career/ is created later', async () => {
    const emptyRoot = await mkdtemp(join(tmpdir(), 'career-compass-cold-'))
    const handle = await createWebWorkbenchServer({ workspaceRoot: emptyRoot, port: 0 })
    const sseController = new AbortController()

    try {
      const sseRes = await fetch(`${handle.url}/api/events`, { signal: sseController.signal })
      expect(sseRes.status).toBe(200)
      const reader = sseRes.body!.getReader()
      const decoder = new TextDecoder()

      // Consume initial comment chunk
      await reader.read()

      // Trigger first career/ creation on the empty workspace via MCP
      await handleMcpRequest(
        {
          jsonrpc: '2.0',
          id: 42,
          method: 'tools/call',
          params: {
            name: 'career_upsert_job',
            arguments: { company: '冷启动测试', batch: '2027秋招', role: '后端工程师' },
          },
        },
        emptyRoot,
      )

      const waitForChange = async (): Promise<string> => {
        let buffer = ''
        const deadline = Date.now() + 4000
        while (Date.now() < deadline) {
          const timeoutPromise = new Promise<{ done: true; value: undefined }>((resolve) =>
            setTimeout(() => resolve({ done: true, value: undefined }), Math.max(50, deadline - Date.now())),
          )
          const chunk = await Promise.race([reader.read(), timeoutPromise])
          if (chunk.value) {
            buffer += decoder.decode(chunk.value, { stream: true })
            if (buffer.includes('event: change')) return buffer
          }
          if (chunk.done) break
        }
        return buffer
      }

      const payload = await waitForChange()
      expect(payload).toContain('event: change')
    } finally {
      sseController.abort()
      await handle.close()
      await rm(emptyRoot, { recursive: true, force: true })
    }
  })

  it('supports zero-MCP CLI exec, setup auto-configuration, and dynamic --version', async () => {
    const fakeHome = await mkdtemp(join(tmpdir(), 'career-compass-home-'))
    try {
      const { stdout: verOut } = await execFileAsync('node', [CLI_PATH, '--version'])
      const pkg = JSON.parse(await readFile(resolve(process.cwd(), 'package.json'), 'utf8')) as { version: string }
      expect(verOut.trim()).toBe(pkg.version)

      const { stdout: execOut } = await execFileAsync('node', [
        CLI_PATH,
        'exec',
        'career_upsert_job',
        '--workspace',
        root,
        '--json',
        JSON.stringify({ company: 'CLI直调', batch: '2027秋招', role: '工具工程师' }),
      ])
      const execData = JSON.parse(execOut) as { status: string; job: { job_key: string } }
      expect(execData.status).toBe('created')
      expect(execData.job.job_key).toBeTruthy()

      const check = async (dir: string) => (await execFileAsync('node', [
        CLI_PATH, 'exec', 'career_check', '--workspace', dir, '--json', '{}',
      ])).stdout
      expect(await check(join(root, 'career'))).toBe(await check(root))
      await expect(check(join(root, 'career', 'resumes'))).rejects.toThrow('请选择包含 career/')
      await execFileAsync('node', [CLI_PATH, 'exec', 'career_update_status', '--workspace', join(root, 'career'),
        '--json', JSON.stringify({ job_key: execData.job.job_key, followed: true })])
      expect(await readFile(join(root, 'career', 'jobs', 'jobs.csv'), 'utf8')).toContain(',true,')
      const { stdout: setupOut } = await execFileAsync(
        'node',
        [CLI_PATH, 'setup', '--agent', 'all', '--workspace', root],
        { env: { ...process.env, HOME: fakeHome } },
      )
      expect(setupOut).toContain('claude mcp add')
      expect(setupOut).toContain('codex mcp add')
      expect(setupOut).toContain('npx skills add Starfie1d1272/career-compass')

      const agyCfg = JSON.parse(
        await readFile(join(fakeHome, '.gemini', 'antigravity', 'mcp_config.json'), 'utf8'),
      ) as { mcpServers: Record<string, { command: string; args: string[] }> }
      expect(agyCfg.mcpServers['career-compass']).toEqual({
        command: process.execPath,
        args: [CLI_PATH, 'mcp', '--workspace', root],
      })

      const cursorCfg = JSON.parse(
        await readFile(join(fakeHome, '.cursor', 'mcp.json'), 'utf8'),
      ) as { mcpServers: Record<string, { command: string; args: string[] }> }
      expect(cursorCfg.mcpServers['career-compass']).toEqual({
        command: process.execPath,
        args: [CLI_PATH, 'mcp', '--workspace', root],
      })
    } finally {
      await rm(fakeHome, { recursive: true, force: true })
    }
  })
})
