import { createElement, useEffect, useMemo, useState, type ReactNode } from 'react'
import { JobsBoard } from '../../ui/JobsBoard.tsx'
import {
  deriveEvidenceRelPath,
  isArchivedResumePath,
  ResumePreviewView,
} from '../../ui/ResumePreviewView.tsx'
import type { ClientContext, DocumentPreviewProps, SessionId } from '../types.ts'
import { createDshCareerAdapter, getClientService, parseSessionFileAddress } from './adapter.ts'
import { CAREER_PANEL_ID, CareerMainPage, CareerNavIcon } from './CareerMainPage.tsx'
import '../../ui/styles.css'

export { CAREER_PANEL_ID, CareerMainPage, CareerNavIcon }

export const JOBS_TAB_ID = 'career-compass/jobs'
export const JOBS_TAB_KIND = 'career-jobs'
export const RESUME_PREVIEW_ID = 'career-compass/resume-preview'
export const ARCHIVED_RESUME_TAB_ID = 'career-compass/archived-resume'
export const ARCHIVED_RESUME_TAB_KIND = 'career-resume'

export const inject = [
  'slots',
  'remote',
  'remote.commands',
  'remote.workspaceFiles',
  'sidebarRight',
  'sidebarRightTabs',
  'documentPreviews',
  'resources',
  'workspaces',
  'uiWorkspace',
] as const

export interface DshJobsTabProps {
  readonly sessionId: SessionId
  readonly ctx: ClientContext
}

export function JobsTab({ sessionId, ctx }: DshJobsTabProps): ReactNode {
  const adapter = useMemo(() => createDshCareerAdapter(ctx, sessionId), [ctx, sessionId])
  return createElement(JobsBoard, { adapter })
}

export interface DshResumePreviewProps extends DocumentPreviewProps {
  readonly ctx: ClientContext
}

export function ResumePreview({
  sessionId,
  resourceAddress,
  content,
  addResource,
  ctx,
}: DshResumePreviewProps): ReactNode {
  const parsedAddr = useMemo(() => parseSessionFileAddress(resourceAddress), [resourceAddress])
  const activeSessionId = sessionId ?? parsedAddr?.sessionId ?? ''
  const relPath = parsedAddr?.relPath ?? resourceAddress
  const adapter = useMemo(
    () => createDshCareerAdapter(ctx, activeSessionId),
    [ctx, activeSessionId],
  )

  const evidenceRelPath = useMemo(() => deriveEvidenceRelPath(relPath), [relPath])
  useEffect(() => {
    if (evidenceRelPath && activeSessionId) {
      addResource(`dsh-resource://file/session/${activeSessionId}/${evidenceRelPath}`)
    }
  }, [activeSessionId, addResource, evidenceRelPath])

  const [fallbackBytes, setFallbackBytes] = useState<Uint8Array | null>(null)
  useEffect(() => {
    if (content.kind === 'bytes') return
    if (content.kind === 'text') {
      // Load authoritative raw bytes from workspaceFiles so SHA-256 matches Host byte-for-byte
      let cancelled = false
      void adapter.readBytes(relPath).then((bytes) => {
        if (!cancelled) {
          setFallbackBytes(bytes ?? new TextEncoder().encode(content.text))
        }
      })
      return () => {
        cancelled = true
      }
    }
    setFallbackBytes(null)
  }, [adapter, content, relPath])

  const rawBytes = content.kind === 'bytes' ? content.data : fallbackBytes
  return createElement(ResumePreviewView, {
    resumeRelPath: relPath,
    rawBytes,
    adapter,
  })
}

function ArchivedResumeTabBody({
  sessionId,
  resourceAddress,
  ctx,
}: {
  readonly sessionId: SessionId
  readonly resourceAddress: string
  readonly ctx: ClientContext
}): ReactNode {
  const parsedAddr = useMemo(() => parseSessionFileAddress(resourceAddress), [resourceAddress])
  const relPath = parsedAddr?.relPath ?? resourceAddress
  const adapter = useMemo(() => createDshCareerAdapter(ctx, sessionId), [ctx, sessionId])
  const [rawBytes, setRawBytes] = useState<Uint8Array | null>(null)

  useEffect(() => {
    let cancelled = false
    void adapter.readBytes(relPath).then((bytes) => {
      if (!cancelled) setRawBytes(bytes)
    })
    return () => {
      cancelled = true
    }
  }, [adapter, relPath])

  return createElement(ResumePreviewView, {
    resumeRelPath: relPath,
    rawBytes,
    adapter,
  })
}

export function apply(ctx: ClientContext): void {
  // 1. Register Jobs Board right-sidebar tab WITH guide entry so clean Desktop installs expose it immediately
  ctx.effect(
    () =>
      ctx.sidebarRightTabs.register({
        id: JOBS_TAB_ID,
        kind: JOBS_TAB_KIND,
        priority: 'extension',
        title: () => '岗位看板',
        guide: [
          {
            id: 'career-jobs',
            order: 40,
            title: () => '岗位看板',
            description: () => '查看校招岗位清单、跟进状态与简历入口',
          },
        ],
      }),
    'career-compass: jobs tab definition',
  )

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab', () =>
        ctx.slots.register(
          {
            name: 'sidebar.right.pane.tab',
            key: JOBS_TAB_ID,
            inject: (sessionId: SessionId) => ({ sessionId, ctx }),
          },
          (props: DshJobsTabProps) => createElement(JobsTab, props),
        ),
      ),
    'career-compass: jobs tab body',
  )

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab.title', () =>
        ctx.slots.register(
          {
            name: 'sidebar.right.pane.tab.title',
            key: JOBS_TAB_ID,
          },
          () => '岗位看板',
        ),
      ),
    'career-compass: jobs tab title',
  )

  // 2. Register .resume.yml DocumentPreview using bytes-complete loading for exact raw-byte SHA-256 parity
  const documentPreviews = getClientService(ctx, 'documentPreviews')
  if (documentPreviews) {
    ctx.effect(
      () =>
        documentPreviews.register({
          id: RESUME_PREVIEW_ID,
          extensions: ['resume.yml', 'resume.yaml'],
          priority: 'extension',
          title: () => '简历预览',
          loading: 'bytes-complete',
          wrap: false,
        }),
      'career-compass: resume preview definition',
    )

    ctx.effect(
      () =>
        ctx.slots.inject('sidebar.right.tab.document', () =>
          ctx.slots.register(
            {
              name: 'sidebar.right.tab.document',
              key: RESUME_PREVIEW_ID,
              inject: (sessionId: SessionId) => ({ sessionId, ctx }),
            },
            (props: DshResumePreviewProps) => createElement(ResumePreview, props),
          ),
        ),
      'career-compass: resume preview body',
    )
  }

  // 3. Register archived applications/<id>/resume.yml tab viewer with sibling frozen evidence.json
  ctx.effect(
    () =>
      ctx.sidebarRightTabs.register({
        id: ARCHIVED_RESUME_TAB_ID,
        kind: ARCHIVED_RESUME_TAB_KIND,
        priority: 'extension',
        patterns: ['**/applications/*/resume.yml', '**/applications/*/resume.yaml'],
        canOpen: (address) =>
          address.startsWith('dsh-resource://file/session/') && isArchivedResumePath(address),
        title: () => '归档简历',
      }),
    'career-compass: archived resume tab definition',
  )

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab', () =>
        ctx.slots.register(
          {
            name: 'sidebar.right.pane.tab',
            key: ARCHIVED_RESUME_TAB_ID,
            inject: (sessionId: SessionId) => ({ sessionId, ctx }),
          },
          (props: { sessionId: SessionId; ctx: ClientContext; tab?: { contentId?: string } }) =>
            createElement(ArchivedResumeTabBody, {
              sessionId: props.sessionId,
              ctx: props.ctx,
              resourceAddress: props.tab?.contentId ?? '',
            }),
        ),
      ),
    'career-compass: archived resume tab body',
  )

  // 4. Register global left-sidebar navigation entry and standalone main workbench page
  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: CAREER_PANEL_ID,
            order: 25,
            label: () => '求职工作台',
          },
          (props: { readonly size?: number }) => createElement(CareerNavIcon, props),
        ),
      ),
    'career-compass: sidebar panel entry',
  )

  ctx.effect(
    () =>
      ctx.slots.inject('main', () =>
        ctx.slots.register(
          {
            name: 'main',
            key: CAREER_PANEL_ID,
            inject: () => ({ ctx }),
          },
          (props: { readonly ctx: ClientContext }) => createElement(CareerMainPage, props),
        ),
      ),
    'career-compass: main workbench page',
  )
}

export { decorateAndSortJobs, derivePrimaryAction, getLocalTodayIso, STAGE_LABELS } from '../../ui/board-logic.ts'
export { sha256HexClient } from '../../ui/sha256.ts'
export { deriveEvidenceRelPath as deriveEvidenceResourceAddress } from '../../ui/ResumePreviewView.tsx'
export { createDshCareerAdapter } from './adapter.ts'
