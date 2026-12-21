import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { handleMcpRequest } from '../src/mcp/server.ts'
import { createWebWorkbenchServer } from '../src/web/server.ts'

describe('MCP stdio server & local browser workbench HTTP/SSE routes', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-mcp-web-'))
    await mkdir(join(root, 'career', 'resumes'), { recursive: true })
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('handles MCP initialize, tools/list, and tools/call for all 4 core tools', async () => {
    const initResp = await handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'initialize' }, root)
    expect(initResp?.result).toMatchObject({ serverInfo: { name: 'career-compass' } })

    const listResp = await handleMcpRequest({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, root)
    const tools = (listResp?.result as { tools: Array<{ name: string }> }).tools
    expect(tools.map((t) => t.name)).toEqual([
      'career_upsert_job',
      'career_update_status',
      'career_validate_resume',
      'career_record_application',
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

      // 2. Workspace discovery
      const wsRes = await fetch(`${handle.url}/api/workspace`)
      const wsData = (await wsRes.json()) as { resumes: string[] }
      expect(wsData.resumes).toContain('career/resumes/demo.resume.yml')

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
})
