import type { ApplicationSummaryItem } from '../../core/application-types.ts'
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
    review(fingerprint, verdict, reason) {
      return executeCommand(`/career review ${fingerprint} ${verdict} ${reason}`)
    },
    async loadWorkspace() {
      const result = await executeCommand('/career workspace')
      if (!result.ok || !result.message) throw new Error(result.message || '读取失败')
      return JSON.parse(result.message)
    },
    async listApplications(jobKey) {
      const result = await executeCommand(`/career applications ${jobKey}`)
      if (!result.ok || !result.message) throw new Error(result.message || '读取失败')
      return JSON.parse(result.message) as ApplicationSummaryItem[]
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
          message: '会话不可用',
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
        message: '已发送',
        prompt,
      }
    },
  }
}
