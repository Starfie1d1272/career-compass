import { parseOutcomeSummary, type ApplicationSummaryItem } from '../../core/application-types.ts'
import type { JobStage } from '../../core/job-types.ts'
import type { CareerUiAdapter } from '../../ui/adapter.ts'
import type { ClientContext, SessionId } from '../types.ts'

export function getClientService<K extends keyof ClientContext>(
  ctx: ClientContext,
  key: K,
): ClientContext[K] | undefined {
  if (typeof ctx.get === 'function') {
    return ctx.get<ClientContext[K]>(String(key))
  }
  return ctx[key]
}

export function parseSessionFileAddress(address: string): { sessionId: string; relPath: string } | null {
  const m = address.match(/^dsh-resource:\/\/file\/session\/([^/]+)\/(.+)$/)
  if (!m) return null
  const sessionId = decodeURIComponent(m[1])
  const relPath = m[2]
    .split('/')
    .map((seg) => decodeURIComponent(seg))
    .join('/')
  return { sessionId, relPath }
}

function makeRequestId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID()
  }
  return `req-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`
}

export function createDshCareerAdapter(ctx: ClientContext, sessionId: SessionId): CareerUiAdapter {
  const executeCommand = async (line: string) => {
    const res = await ctx.remote.commands.execute(sessionId, line, [])
    if (!res.ok) {
      return { ok: false, message: `操作失败：${res.error.message} (${res.error.code})` }
    }
    if (!res.value) {
      return { ok: false, message: `命令未注册：${line}` }
    }
    if (res.value.result.kind === 'error') {
      return { ok: false, message: res.value.result.text ?? '操作失败' }
    }
    return { ok: true, message: res.value.result.text }
  }

  const readBytes = async (relPath: string, signal?: AbortSignal): Promise<Uint8Array | null> => {
    if (ctx.remote.workspaceFiles.readBytes) {
      const res = await ctx.remote.workspaceFiles.readBytes(sessionId, relPath, {}, signal)
      if (!res.ok) return null
      return res.value.data
    }
    // Fallback only for minimal test mocks that omit readBytes
    const res = await ctx.remote.workspaceFiles.read(sessionId, relPath, { offset: 1 }, signal)
    if (!res.ok) return null
    return new TextEncoder().encode(res.value.text ?? '')
  }

  const readText = async (relPath: string, signal?: AbortSignal): Promise<string | null> => {
    const bytes = await readBytes(relPath, signal)
    if (!bytes) return null
    return new TextDecoder('utf-8').decode(bytes)
  }

  return {
    mode: 'dsh',
    readBytes,
    readText,
    watchPath(relPath, onChange) {
      const address = `dsh-resource://file/session/${sessionId}/${relPath}`
      const source = getClientService(ctx, 'resources')?.source?.(address)
      if (!source) return () => {}
      let lastVersion = source.getSnapshot()?.value?.version
      return source.subscribe(() => {
        const nextVersion = source.getSnapshot()?.value?.version
        if (nextVersion !== lastVersion) {
          lastVersion = nextVersion
          onChange()
        }
      })
    },
    async listApplications(jobKey) {
      if (!ctx.remote.workspaceFiles.list) return []
      const listing = await ctx.remote.workspaceFiles.list(sessionId, 'career/applications')
      if (!listing.ok) return []
      const dirs = listing.value.entries.filter(
        (e) => e.type === 'directory' && !e.name.startsWith('.tmp-'),
      )
      const items: ApplicationSummaryItem[] = []
      for (const dir of dirs) {
        const outcomeText = await readText(`career/applications/${dir.name}/outcome.md`)
        if (!outcomeText || !outcomeText.includes(`- job_key: ${jobKey}`)) continue
        const childList = await ctx.remote.workspaceFiles.list(
          sessionId,
          `career/applications/${dir.name}`,
        )
        const names = new Set(childList.ok ? childList.value.entries.map((e) => e.name) : [])
        items.push(
          parseOutcomeSummary(dir.name, outcomeText, {
            has_resume: names.has('resume.yml'),
            has_evidence: names.has('evidence.json'),
            has_pdf: names.has('resume.pdf'),
          }),
        )
      }
      items.sort((a, b) => b.application_id.localeCompare(a.application_id))
      return items
    },
    openDocument(relPath) {
      ctx.sidebarRight.openResource(`dsh-resource://file/session/${sessionId}/${relPath}`)
    },
    toggleFollow(jobKey) {
      return executeCommand(`/career toggle-follow ${jobKey}`)
    },
    markApplied(jobKey, appliedAt) {
      return executeCommand(
        appliedAt ? `/career mark-applied ${jobKey} ${appliedAt}` : `/career mark-applied ${jobKey}`,
      )
    },
    updateStage(jobKey, stage: JobStage) {
      return executeCommand(`/career update-status ${jobKey} ${stage}`)
    },
    async triggerAgent({ prompt }) {
      if (!ctx.remote.session) {
        return {
          ok: false,
          mode: 'sent',
          message: '当前宿主未提供会话发送接口，请将指令粘贴到对话中。',
          prompt,
        }
      }
      // P0 #1: Strictly align with SessionPromptRequest (requestId + mode required)
      const res = await ctx.remote.session.prompt({
        requestId: makeRequestId(),
        sessionId,
        mode: 'queue',
        content: [{ type: 'text', text: prompt }],
      })
      if (!res.ok) {
        return {
          ok: false,
          mode: 'sent',
          message: `发送失败：${res.error.message}`,
          prompt,
        }
      }
      return {
        ok: true,
        mode: 'sent',
        message: '已交给当前对话处理。',
        prompt,
      }
    },
  }
}
