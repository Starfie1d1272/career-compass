import { createElement, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { ApplicationSummaryItem } from '../core/applications.ts'
import type { JobStage } from '../core/job-types.ts'
import type { CareerUiAdapter } from '../ui/adapter.ts'
import { JobsBoard } from '../ui/JobsBoard.tsx'
import { extractMarkdownTitle, MarkdownReader } from '../ui/MarkdownReader.tsx'
import { ResumePreviewView } from '../ui/ResumePreviewView.tsx'

type ActiveTab = 'jobs' | 'resume'

export interface WorkspaceResumeItem {
  readonly path: string
  readonly kind: 'draft' | 'archived'
  readonly label: string
  readonly sublabel: string
  readonly updatedAt: number
}

export function normalizeResumeQueryParam(raw: string): string {
  const cleaned = raw.trim().replaceAll('\\', '/').replace(/^\.\//, '').replace(/^\/+/, '')
  if (!cleaned) return ''
  if (cleaned.startsWith('resumes/') || cleaned.startsWith('applications/')) {
    return `career/${cleaned}`
  }
  return cleaned
}

export function resolveResumeSelection(
  current: string,
  items: readonly WorkspaceResumeItem[],
): string {
  const norm = normalizeResumeQueryParam(current)
  if (!norm) return items[0]?.path ?? ''
  if (items.length === 0) return norm

  const exact = items.find((item) => item.path === current || item.path === norm)
  if (exact) return exact.path

  const byDraftPrefix = items.find(
    (item) =>
      item.path === `career/resumes/${norm}` ||
      item.path === `career/resumes/${norm}.resume.yml` ||
      item.path === `career/resumes/${norm}.resume.yaml`,
  )
  if (byDraftPrefix) return byDraftPrefix.path

  const byFilename = items.find((item) => item.path.split('/').pop() === norm)
  if (byFilename) return byFilename.path

  const byStemOrDir = items.find((item) => {
    if (item.kind === 'draft') {
      const stem = item.path.split('/').pop()?.replace(/\.resume\.ya?ml$/i, '') ?? ''
      return stem === norm
    }
    return item.sublabel === norm
  })
  if (byStemOrDir) return byStemOrDir.path

  return norm
}

function readInitialRoute(): { tab: ActiveTab; resume: string } {
  if (typeof window === 'undefined') return { tab: 'jobs', resume: '' }
  const params = new URLSearchParams(window.location.search)
  const resume = normalizeResumeQueryParam(params.get('resume') ?? '')
  if (resume) return { tab: 'resume', resume }
  const tabParam = params.get('tab')?.trim().toLowerCase() ?? ''
  if (tabParam === 'resume') return { tab: 'resume', resume: '' }
  return { tab: 'jobs', resume: '' }
}

function synthesizeResumeItems(paths: readonly string[]): WorkspaceResumeItem[] {
  return paths.map((path) => {
    const isArchived = path.startsWith('career/applications/')
    const fallback = path.split('/').pop()?.replace(/\.resume\.ya?ml$/i, '') ?? path
    return {
      path,
      kind: isArchived ? 'archived' : 'draft',
      label: fallback,
      sublabel: isArchived ? (path.split('/')[2] ?? '已投归档') : '简历草稿',
      updatedAt: 0,
    }
  })
}

function createWebAdapter(options: {
  onOpenDocument: (relPath: string) => void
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
    openDocument: options.onOpenDocument,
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
        message: copied
          ? '已复制指令，直接粘贴给 Codex / Antigravity / Qoder / Claude Code 即可执行：'
          : '请复制下方指令并粘贴给你的 Agent：',
        prompt,
      }
    },
  }
}

export function WorkbenchApp(): ReactNode {
  const [initialRoute] = useState(() => readInitialRoute())
  const [tab, setTab] = useState<ActiveTab>(initialRoute.tab)
  const [workspaceRoot, setWorkspaceRoot] = useState('')
  const [resumeItems, setResumeItems] = useState<WorkspaceResumeItem[]>([])
  const [selectedResume, setSelectedResume] = useState<string>(initialRoute.resume)
  const [resumeBytes, setResumeBytes] = useState<Uint8Array | null>(null)
  const [modalDoc, setModalDoc] = useState<{ relPath: string; title: string; content: string } | null>(
    null,
  )
  const [sseListeners] = useState(() => new Set<() => void>())

  const onChangeSubscribe = useCallback(
    (listener: () => void) => {
      sseListeners.add(listener)
      return () => {
        sseListeners.delete(listener)
      }
    },
    [sseListeners],
  )

  useEffect(() => {
    const es = new EventSource('/api/events')
    es.addEventListener('change', () => {
      for (const listener of sseListeners) listener()
    })
    return () => es.close()
  }, [sseListeners])

  const loadWorkspace = useCallback(async () => {
    const res = await fetch('/api/workspace')
    if (!res.ok) return
    const data = (await res.json()) as {
      workspaceRoot: string
      resumes: string[]
      resumeItems?: WorkspaceResumeItem[]
    }
    const items = Array.isArray(data.resumeItems)
      ? data.resumeItems
      : synthesizeResumeItems(data.resumes ?? [])
    setWorkspaceRoot(data.workspaceRoot)
    setResumeItems(items)
    setSelectedResume((prev) => resolveResumeSelection(prev, items))
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.history?.replaceState) return
    const url = new URL(window.location.href)
    if (tab === 'resume' && selectedResume) {
      url.searchParams.set('resume', selectedResume)
      url.searchParams.delete('tab')
    } else if (tab === 'resume') {
      url.searchParams.set('tab', 'resume')
      url.searchParams.delete('resume')
    } else {
      url.searchParams.delete('resume')
      url.searchParams.delete('tab')
    }
    const nextSearch = url.searchParams.toString()
    const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl)
    }
  }, [tab, selectedResume])

  useEffect(() => {
    void loadWorkspace()
    return onChangeSubscribe(() => {
      void loadWorkspace()
    })
  }, [loadWorkspace, onChangeSubscribe])

  const openDocument = useCallback(async (relPath: string) => {
    if (/\.ya?ml$/i.test(relPath)) {
      setSelectedResume(relPath)
      setTab('resume')
      return
    }
    const res = await fetch(`/api/file?path=${encodeURIComponent(relPath)}`)
    const fallbackName = relPath.split(/[\\/]/).pop() ?? relPath
    const content = res.ok ? await res.text() : `未能打开文件：${fallbackName}`
    const title = res.ok ? extractMarkdownTitle(content, fallbackName) : fallbackName
    setModalDoc({ relPath, title, content })
  }, [])

  // Keep open dossier reader synced with SSE updates and allow Escape to close
  useEffect(() => {
    if (!modalDoc) return
    const targetPath = modalDoc.relPath
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalDoc(null)
    }
    window.addEventListener('keydown', onKeyDown)
    const unsubscribe = onChangeSubscribe(() => {
      void (async () => {
        const res = await fetch(`/api/file?path=${encodeURIComponent(targetPath)}`)
        if (!res.ok) return
        const content = await res.text()
        const fallbackName = targetPath.split(/[\\/]/).pop() ?? targetPath
        const title = extractMarkdownTitle(content, fallbackName)
        setModalDoc((prev) => (prev?.relPath === targetPath ? { relPath: targetPath, title, content } : prev))
      })()
    })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      unsubscribe()
    }
  }, [modalDoc?.relPath, onChangeSubscribe])

  const adapter = useMemo(
    () =>
      createWebAdapter({
        onOpenDocument: (relPath) => void openDocument(relPath),
        onChangeSubscribe,
      }),
    [onChangeSubscribe, openDocument],
  )

  const loadSelectedResume = useCallback(async () => {
    if (!selectedResume) {
      setResumeBytes(null)
      return
    }
    const bytes = await adapter.readBytes(selectedResume)
    setResumeBytes(bytes)
  }, [adapter, selectedResume])

  useEffect(() => {
    void loadSelectedResume()
    return onChangeSubscribe(() => {
      void loadSelectedResume()
    })
  }, [loadSelectedResume, onChangeSubscribe])

  const draftItems = useMemo(() => resumeItems.filter((i) => i.kind === 'draft'), [resumeItems])
  const archivedItems = useMemo(() => resumeItems.filter((i) => i.kind === 'archived'), [resumeItems])
  const workspaceName = workspaceRoot ? workspaceRoot.split(/[\\/]/).pop() ?? workspaceRoot : '本地工作区'

  return (
    <div className="cc-web-shell">
      <header className="cc-web-header">
        <div className="cc-web-brand">
          <span>Career Compass</span>
          <span className="dsh-career-badge-count">{workspaceName}</span>
        </div>
        <div className="cc-web-tabs">
          <button
            type="button"
            className={`dsh-career-btn ${tab === 'jobs' ? 'dsh-career-btn-primary' : ''}`}
            onClick={() => setTab('jobs')}
          >
            岗位看板
          </button>
          <button
            type="button"
            className={`dsh-career-btn ${tab === 'resume' ? 'dsh-career-btn-primary' : ''}`}
            onClick={() => setTab('resume')}
          >
            简历预览
          </button>
        </div>
      </header>

      <main className="cc-web-main">
        {tab === 'jobs' ? (
          <JobsBoard adapter={adapter} />
        ) : (
          <div className="cc-web-resume-layout">
            {resumeItems.length > 0 && (
              <>
                <div className="cc-resume-mobile-bar">
                  <select
                    aria-label="选择简历文件"
                    className="dsh-career-select"
                    value={selectedResume}
                    onChange={(e) => setSelectedResume(e.target.value)}
                  >
                    {draftItems.length > 0 && (
                      <optgroup label="简历草稿">
                        {draftItems.map((item) => (
                          <option key={item.path} value={item.path}>
                            {item.label}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {archivedItems.length > 0 && (
                      <optgroup label="已投归档">
                        {archivedItems.map((item) => (
                          <option key={item.path} value={item.path}>
                            {item.label}
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                </div>

                <aside className="cc-resume-sidebar" data-testid="resume-sidebar" aria-label="简历列表">
                  {draftItems.length > 0 && (
                    <div className="cc-resume-group">
                      <div className="cc-resume-group-title">简历草稿</div>
                      {draftItems.map((item) => {
                        const active = item.path === selectedResume
                        return (
                          <button
                            key={item.path}
                            type="button"
                            className={`cc-resume-item${active ? ' is-active' : ''}`}
                            aria-current={active ? 'true' : undefined}
                            title={item.path}
                            onClick={() => setSelectedResume(item.path)}
                          >
                            <span className="cc-resume-item-label">{item.label}</span>
                            <span className="cc-resume-item-sub">{item.sublabel}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {archivedItems.length > 0 && (
                    <div className="cc-resume-group">
                      <div className="cc-resume-group-title">已投归档</div>
                      {archivedItems.map((item) => {
                        const active = item.path === selectedResume
                        return (
                          <button
                            key={item.path}
                            type="button"
                            className={`cc-resume-item${active ? ' is-active' : ''}`}
                            aria-current={active ? 'true' : undefined}
                            title={item.path}
                            onClick={() => setSelectedResume(item.path)}
                          >
                            <span className="cc-resume-item-label">{item.label}</span>
                            <span className="cc-resume-item-sub">{item.sublabel}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </aside>
              </>
            )}

            <div className="cc-resume-stage">
              {selectedResume ? (
                <ResumePreviewView
                  resumeRelPath={selectedResume}
                  rawBytes={resumeBytes}
                  adapter={adapter}
                />
              ) : (
                <div className="dsh-career-root dsh-career-empty">
                  <div className="dsh-career-empty-title">暂无简历文件</div>
                  <div className="dsh-career-empty-sub">
                    在 <code>career/resumes/</code> 中生成 <code>.resume.yml</code> 后将自动出现在这里。
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {modalDoc && (
        <div className="cc-web-modal-backdrop" onClick={() => setModalDoc(null)}>
          <div
            className="cc-web-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modalDoc.title}
            data-testid="dossier-reader-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dsh-career-toolbar">
              <strong className="dsh-career-title">{modalDoc.title}</strong>
              <button type="button" className="dsh-career-btn" onClick={() => setModalDoc(null)}>
                关闭
              </button>
            </div>
            <div className="cc-web-modal-body">
              <MarkdownReader content={modalDoc.content} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const mount = typeof document !== 'undefined' ? document.getElementById('root') : null
if (mount) {
  createRoot(mount).render(createElement(WorkbenchApp))
}
