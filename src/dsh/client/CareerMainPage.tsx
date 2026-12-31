import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Workbench } from '../../ui/Workbench.tsx'
import type {
  ClientContext,
  SessionId,
  UiWorkspaceService,
  WorkspaceId,
  WorkspacesService,
  WorkspaceSnapshot,
  WorkspaceView,
} from '../types.ts'
import { createDshCareerAdapter, getClientService } from './adapter.ts'

export const CAREER_PANEL_ID = 'career-compass'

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
  return getClientService(ctx, 'workspaces')
}

function getUiWorkspaceService(ctx: ClientContext): UiWorkspaceService | undefined {
  return getClientService(ctx, 'uiWorkspace')
}

function workspaceDisplayName(ws: WorkspaceView): string {
  const title = ws.title?.trim()
  if (title) return title
  const parts = ws.path.split(/[\\/]+/).filter(Boolean)
  return parts.at(-1) ?? ws.path ?? ws.workspaceId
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
      setConnectError('无可用会话')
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

  const adapter = useMemo(() =>
    activeSessionId ? createDshCareerAdapter(ctx, activeSessionId) : null, [activeSessionId, ctx])
  const picker = sortedWorkspaces.length > 0 && (
    <select aria-label="选择工作区" data-testid="career-workspace-select" value={activeWorkspace?.workspaceId ?? ''}
      onChange={event => {
        userPickedWorkspaceRef.current = true
        setConnectedSessionId(null)
        setSelectedWorkspaceId(event.target.value)
      }}>
      {sortedWorkspaces.map(ws => <option key={ws.workspaceId} value={ws.workspaceId}>{workspaceDisplayName(ws)}</option>)}
    </select>
  )
  return <div className="cc-dsh-main-shell" data-testid="career-main-page">
    {adapter ? <Workbench key={activeSessionId} adapter={adapter} picker={picker} /> :
      <div className="dsh-career-toolbar">{picker}{connecting ? '连接中' : connectError || '无工作区'}</div>}
  </div>
}
