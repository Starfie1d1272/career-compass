import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { parse as parseYaml } from 'yaml'
import { parseCsvObjects } from '../../core/csv.ts'
import { jobFromCsvRow, type JobRecord } from '../../core/job-types.ts'
import type { CareerUiAdapter } from '../../ui/adapter.ts'
import { JobsBoard } from '../../ui/JobsBoard.tsx'
import { extractMarkdownTitle, MarkdownReader } from '../../ui/MarkdownReader.tsx'
import { ResumePreviewView } from '../../ui/ResumePreviewView.tsx'
import type {
  ClientContext,
  SessionId,
  UiWorkspaceService,
  WorkspaceId,
  WorkspacesService,
  WorkspaceSnapshot,
  WorkspaceView,
} from '../types.ts'
import { createDshCareerAdapter } from './adapter.ts'

export const CAREER_PANEL_ID = 'career-compass'

type MainTab = 'jobs' | 'resume'

interface DshResumeItem {
  readonly path: string
  readonly kind: 'draft' | 'archived'
  readonly label: string
  readonly sublabel: string
}

export function CareerNavIcon({ size = 16 }: { readonly size?: number }): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}

function getWorkspacesService(ctx: ClientContext): WorkspacesService | undefined {
  return ctx.workspaces ?? ctx.get?.<WorkspacesService>('workspaces')
}

function getUiWorkspaceService(ctx: ClientContext): UiWorkspaceService | undefined {
  return ctx.uiWorkspace ?? ctx.get?.<UiWorkspaceService>('uiWorkspace')
}

function workspaceDisplayName(ws: WorkspaceView): string {
  const title = ws.title?.trim()
  if (title) return title
  const parts = ws.path.split(/[\\/]+/).filter(Boolean)
  return parts.at(-1) ?? ws.path ?? ws.workspaceId
}

function extractYamlDocumentTitle(rawYaml: string): string {
  try {
    const parsed = parseYaml(rawYaml) as { document?: { title?: unknown } } | null
    const title = parsed?.document?.title
    return typeof title === 'string' ? title.trim() : ''
  } catch {
    return ''
  }
}

function matchArchivedJob(appDirName: string, jobsByKey: ReadonlyMap<string, JobRecord>): JobRecord | null {
  const withoutDate = appDirName.replace(/^\d{8}-/, '')
  const direct = jobsByKey.get(withoutDate) ?? jobsByKey.get(appDirName)
  if (direct) return direct
  const withoutSuffix = withoutDate.replace(/-\d+$/, '')
  const suffixMatch = jobsByKey.get(withoutSuffix)
  if (suffixMatch) return suffixMatch
  for (const [jobKey, job] of jobsByKey) {
    if (withoutDate === jobKey || withoutDate.startsWith(`${jobKey}-`) || appDirName.endsWith(`-${jobKey}`)) {
      return job
    }
  }
  return null
}

function sortWorkspacesByRecent(items: readonly WorkspaceView[]): WorkspaceView[] {
  return [...items].sort((a, b) => {
    const bt = Date.parse(b.updatedAt) || 0
    const at = Date.parse(a.updatedAt) || 0
    return bt - at
  })
}

function pickSessionId(ws: WorkspaceView, archivedSet: ReadonlySet<SessionId>): SessionId | undefined {
  return ws.sessionIds.find((sid) => !archivedSet.has(sid)) ?? ws.sessionIds[0]
}

const EMPTY_SNAPSHOT: WorkspaceSnapshot = {
  items: [],
  archivedSessionIds: [],
  pinnedSessionIds: [],
  state: 'idle',
  phase: 'ready',
  error: null,
}

export function CareerMainPage({ ctx }: { readonly ctx: ClientContext }): ReactNode {
  const workspacesService = useMemo(() => getWorkspacesService(ctx), [ctx])
  const uiWorkspace = useMemo(() => getUiWorkspaceService(ctx), [ctx])

  const [snapshot, setSnapshot] = useState<WorkspaceSnapshot>(() =>
    workspacesService ? workspacesService.list.getSnapshot() : EMPTY_SNAPSHOT,
  )

  useEffect(() => {
    if (!workspacesService) return
    setSnapshot(workspacesService.list.getSnapshot())
    return workspacesService.list.subscribe(() => {
      setSnapshot(workspacesService.list.getSnapshot())
    })
  }, [workspacesService])

  const sortedWorkspaces = useMemo(
    () => sortWorkspacesByRecent(snapshot.items),
    [snapshot.items],
  )
  const archivedSet = useMemo(
    () => new Set<SessionId>(snapshot.archivedSessionIds),
    [snapshot.archivedSessionIds],
  )

  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<WorkspaceId>('')
  const userPickedWorkspaceRef = useRef(false)
  const probedCareerRef = useRef(false)

  const workspaceIdsKey = useMemo(
    () => sortedWorkspaces.map((ws) => `${ws.workspaceId}:${ws.sessionIds.join(',')}`).join('|'),
    [sortedWorkspaces],
  )
  const archivedIdsKey = useMemo(
    () => snapshot.archivedSessionIds.join(','),
    [snapshot.archivedSessionIds],
  )

  // Keep selected workspace valid
  useEffect(() => {
    if (sortedWorkspaces.length === 0) {
      if (selectedWorkspaceId) setSelectedWorkspaceId('')
      return
    }
    const stillExists = sortedWorkspaces.some((ws) => ws.workspaceId === selectedWorkspaceId)
    if (!selectedWorkspaceId || !stillExists) {
      setSelectedWorkspaceId(sortedWorkspaces[0].workspaceId)
    }
  }, [selectedWorkspaceId, sortedWorkspaces])

  // Auto-prefer the most recent workspace containing a `career/` directory once on load
  useEffect(() => {
    if (userPickedWorkspaceRef.current || probedCareerRef.current) return
    if (sortedWorkspaces.length <= 1 || !ctx.remote.workspaceFiles.list) return

    probedCareerRef.current = true
    let cancelled = false
    const archivedLookup = new Set<SessionId>(archivedIdsKey ? archivedIdsKey.split(',') : [])
    void (async () => {
      for (const ws of sortedWorkspaces) {
        const sid = pickSessionId(ws, archivedLookup)
        if (!sid) continue
        try {
          const listing = await ctx.remote.workspaceFiles.list!(sid, 'career')
          if (!cancelled && listing.ok && listing.value.entries.length > 0) {
            if (!userPickedWorkspaceRef.current) {
              setSelectedWorkspaceId(ws.workspaceId)
            }
            return
          }
        } catch {
          // ignore probe errors
        }
      }
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [archivedIdsKey, ctx, workspaceIdsKey])

  const activeWorkspace = useMemo(
    () => sortedWorkspaces.find((ws) => ws.workspaceId === selectedWorkspaceId) ?? sortedWorkspaces[0] ?? null,
    [selectedWorkspaceId, sortedWorkspaces],
  )

  const [connectedSessionId, setConnectedSessionId] = useState<SessionId | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [connectError, setConnectError] = useState<string | null>(null)

  const directSessionId = activeWorkspace ? pickSessionId(activeWorkspace, archivedSet) : undefined
  const activeSessionId = directSessionId ?? connectedSessionId

  useEffect(() => {
    setConnectedSessionId(null)
    setConnectError(null)
    if (!activeWorkspace || directSessionId) {
      setConnecting(false)
      return
    }
    if (!uiWorkspace?.connectWorkspace) {
      setConnecting(false)
      setConnectError('当前工作区暂无会话，且宿主未提供自动连接接口。请先在该工作区打开任意会话。')
      return
    }

    let cancelled = false
    setConnecting(true)
    void uiWorkspace
      .connectWorkspace(activeWorkspace.workspaceId)
      .then((sid) => {
        if (!cancelled) {
          setConnectedSessionId(sid)
          setConnecting(false)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setConnectError(err instanceof Error ? err.message : String(err))
          setConnecting(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [activeWorkspace?.workspaceId, directSessionId, uiWorkspace])

  const [tab, setTab] = useState<MainTab>('jobs')
  const [resumeItems, setResumeItems] = useState<DshResumeItem[]>([])
  const [selectedResume, setSelectedResume] = useState<string>('')
  const [resumeBytes, setResumeBytes] = useState<Uint8Array | null>(null)
  const [modalDoc, setModalDoc] = useState<{ relPath: string; title: string; content: string } | null>(null)

  const baseAdapter = useMemo(
    () => (activeSessionId ? createDshCareerAdapter(ctx, activeSessionId) : null),
    [activeSessionId, ctx],
  )

  const openDocument = useCallback(
    async (relPath: string) => {
      if (/\.ya?ml$/i.test(relPath)) {
        setSelectedResume(relPath)
        setTab('resume')
        return
      }
      if (!baseAdapter) return
      const fallbackName = relPath.split(/[\\/]/).pop() ?? relPath
      const content = (await baseAdapter.readText(relPath)) ?? `未能打开文件：${fallbackName}`
      const title = extractMarkdownTitle(content, fallbackName)
      setModalDoc({ relPath, title, content })
    },
    [baseAdapter],
  )

  const adapter = useMemo<CareerUiAdapter | null>(() => {
    if (!baseAdapter) return null
    return {
      ...baseAdapter,
      openDocument: (relPath) => {
        void openDocument(relPath)
      },
    }
  }, [baseAdapter, openDocument])

  // Escape closes dossier modal
  useEffect(() => {
    if (!modalDoc) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalDoc(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalDoc])

  const loadResumeList = useCallback(async () => {
    if (!adapter || !activeSessionId || !ctx.remote.workspaceFiles.list) {
      setResumeItems([])
      return
    }
    const listFn = ctx.remote.workspaceFiles.list
    const jobsByKey = new Map<string, JobRecord>()
    try {
      const jobsCsv = await adapter.readText('career/jobs/jobs.csv')
      if (jobsCsv) {
        for (const row of parseCsvObjects(jobsCsv)) {
          const job = jobFromCsvRow(row)
          if (job.job_key) jobsByKey.set(job.job_key, job)
        }
      }
    } catch {
      // ignore jobs.csv read errors
    }

    const found: DshResumeItem[] = []
    try {
      const resListing = await listFn(activeSessionId, 'career/resumes')
      if (resListing.ok) {
        for (const entry of resListing.value.entries) {
          if (entry.type !== 'file' || !/\.resume\.ya?ml$/i.test(entry.name)) continue
          const relPath = `career/resumes/${entry.name}`
          const stem = entry.name.replace(/\.resume\.ya?ml$/i, '')
          const matchedJob = jobsByKey.get(stem) ?? null
          let label = matchedJob ? [matchedJob.company, matchedJob.role].filter(Boolean).join(' · ') : ''
          let usedDocTitle = false
          if (!label) {
            const raw = await adapter.readText(relPath)
            if (raw) {
              const title = extractYamlDocumentTitle(raw)
              if (title) {
                label = title
                usedDocTitle = true
              }
            }
          }
          if (!label) label = stem
          const sublabel = matchedJob
            ? [matchedJob.batch, matchedJob.location].filter(Boolean).join(' · ') || '简历草稿'
            : usedDocTitle
              ? stem
              : '简历草稿'
          found.push({ path: relPath, kind: 'draft', label, sublabel })
        }
      }
    } catch {
      // ignore missing resumes dir
    }

    try {
      const appsListing = await listFn(activeSessionId, 'career/applications')
      if (appsListing.ok) {
        for (const dir of appsListing.value.entries) {
          if (dir.type !== 'directory' || dir.name.startsWith('.tmp-')) continue
          const childListing = await listFn(activeSessionId, `career/applications/${dir.name}`)
          if (!childListing.ok) continue
          for (const name of ['resume.yml', 'resume.yaml']) {
            if (!childListing.value.entries.some((e) => e.type === 'file' && e.name === name)) continue
            const relPath = `career/applications/${dir.name}/${name}`
            const matchedJob = matchArchivedJob(dir.name, jobsByKey)
            let label = matchedJob ? [matchedJob.company, matchedJob.role].filter(Boolean).join(' · ') : ''
            if (!label) {
              const raw = await adapter.readText(relPath)
              if (raw) {
                const title = extractYamlDocumentTitle(raw)
                if (title) label = title
              }
            }
            if (!label) label = dir.name
            found.push({ path: relPath, kind: 'archived', label, sublabel: dir.name })
          }
        }
      }
    } catch {
      // ignore missing applications dir
    }

    found.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'draft' ? -1 : 1
      return a.path.localeCompare(b.path)
    })

    setResumeItems(found)
    setSelectedResume((prev) => (prev && found.some((i) => i.path === prev) ? prev : found[0]?.path ?? ''))
  }, [activeSessionId, adapter, ctx])

  useEffect(() => {
    void loadResumeList()
    if (!adapter) return
    return adapter.watchPath('career/jobs/jobs.csv', () => {
      void loadResumeList()
    })
  }, [adapter, loadResumeList])

  useEffect(() => {
    if (!adapter || !selectedResume) {
      setResumeBytes(null)
      return
    }
    let cancelled = false
    const loadBytes = async () => {
      const bytes = await adapter.readBytes(selectedResume)
      if (!cancelled) setResumeBytes(bytes)
    }
    void loadBytes()
    const dispose = adapter.watchPath(selectedResume, () => {
      void loadBytes()
    })
    return () => {
      cancelled = true
      dispose()
    }
  }, [adapter, selectedResume])

  const draftItems = useMemo(() => resumeItems.filter((i) => i.kind === 'draft'), [resumeItems])
  const archivedItems = useMemo(() => resumeItems.filter((i) => i.kind === 'archived'), [resumeItems])

  return (
    <div className="cc-dsh-main-shell" data-testid="career-main-page">
      <header className="cc-web-header">
        <div className="cc-web-brand">
          <span>Career Compass</span>
          {sortedWorkspaces.length > 0 && (
            <select
              aria-label="选择工作区"
              data-testid="career-workspace-select"
              className="dsh-career-select"
              value={activeWorkspace?.workspaceId ?? ''}
              onChange={(e) => {
                userPickedWorkspaceRef.current = true
                setSelectedWorkspaceId(e.target.value)
                setSelectedResume('')
              }}
            >
              {sortedWorkspaces.map((ws) => (
                <option key={ws.workspaceId} value={ws.workspaceId}>
                  {workspaceDisplayName(ws)}
                </option>
              ))}
            </select>
          )}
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
        {!activeWorkspace ? (
          <div className="dsh-career-root dsh-career-empty">
            <div className="dsh-career-empty-title">暂无已连接工作区</div>
            <div className="dsh-career-empty-sub">
              在左侧先打开或创建一个包含求职记录的工作区，即可直接在这里管理岗位与预览简历。
            </div>
          </div>
        ) : connecting ? (
          <div className="dsh-career-root dsh-career-muted">正在连接工作区…</div>
        ) : !adapter ? (
          <div className="dsh-career-root dsh-career-empty">
            <div className="dsh-career-empty-title">无法读取当前工作区</div>
            <div className="dsh-career-empty-sub">{connectError ?? '请先在该工作区打开任意会话。'}</div>
          </div>
        ) : tab === 'jobs' ? (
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
