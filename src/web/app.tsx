import { createElement, useEffect, useMemo, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { ApplicationSummaryItem } from '../core/applications.ts'
import type { JobStage } from '../core/job-types.ts'
import type { CareerUiAdapter } from '../ui/adapter.ts'
import { Workbench } from '../ui/Workbench.tsx'

export { normalizeResumeQueryParam, resolveResumeSelection } from '../ui/routes.ts'

function createWebAdapter(options: {
  onChangeSubscribe: (listener: () => void) => () => void
}): CareerUiAdapter {
  const runCommand = async (command: string) => {
    const res = await fetch('/api/command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command }),
    })
    const data = (await res.json()) as { kind?: string; text?: string }
    if (!res.ok || data.kind === 'error') {
      return { ok: false, message: data.text ?? '操作失败' }
    }
    return { ok: true, message: data.text }
  }

  const readBytes = async (relPath: string, signal?: AbortSignal): Promise<Uint8Array | null> => {
    const res = await fetch(`/api/file?path=${encodeURIComponent(relPath)}`, { signal })
    if (!res.ok) return null
    const buf = await res.arrayBuffer()
    return new Uint8Array(buf)
  }

  return {
    mode: 'web',
    review(fingerprint, verdict, reason) {
      return runCommand(`review ${fingerprint} ${verdict} ${reason}`)
    },
    async loadWorkspace() {
      const res = await fetch('/api/workspace')
      const body = await res.json()
      if (!res.ok) throw new Error(body.error ?? '读取失败')
      return body
    },
    readBytes,
    async readText(relPath, signal) {
      const bytes = await readBytes(relPath, signal)
      if (!bytes) return null
      return new TextDecoder('utf-8').decode(bytes)
    },
    watchPath(_relPath, onChange) {
      return options.onChangeSubscribe(onChange)
    },
    async listApplications(jobKey) {
      const res = await fetch(`/api/applications?job_key=${encodeURIComponent(jobKey)}`)
      if (!res.ok) return []
      const data = (await res.json()) as { applications?: ApplicationSummaryItem[] }
      return data.applications ?? []
    },
    openDocument() {},
    toggleFollow(jobKey) {
      return runCommand(`toggle-follow ${jobKey}`)
    },
    markApplied(jobKey, appliedAt) {
      return runCommand(appliedAt ? `mark-applied ${jobKey} ${appliedAt}` : `mark-applied ${jobKey}`)
    },
    updateStage(jobKey, stage: JobStage) {
      return runCommand(`update-status ${jobKey} ${stage}`)
    },
    async triggerAgent({ prompt }) {
      let copied = false
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(prompt)
          copied = true
        } catch {
          copied = false
        }
      }
      return {
        ok: true,
        mode: 'copied',
        message: copied ? '已复制' : '复制指令',
        prompt: copied ? '' : prompt,
      }
    },
  }
}

export function WorkbenchApp(): ReactNode {
  const listeners = useMemo(() => new Set<() => void>(), [])
  const adapter = useMemo(() => createWebAdapter({
    onChangeSubscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
  }), [listeners])
  useEffect(() => {
    const events = new EventSource('/api/events')
    events.addEventListener('change', () => { for (const cb of listeners) cb() })
    return () => events.close()
  }, [listeners])
  return <Workbench adapter={adapter} />
}

const mount = typeof document !== 'undefined' ? document.getElementById('root') : null
if (mount) {
  createRoot(mount).render(createElement(WorkbenchApp))
}
