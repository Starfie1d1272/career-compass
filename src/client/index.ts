import { createElement } from 'react'
import type { ClientContext, DocumentPreviewProps, SessionId } from '../types/dsh.ts'
import { JOBS_TAB_ID, JOBS_TAB_KIND, JobsTab } from './JobsTab.tsx'
import { RESUME_PREVIEW_ID, ResumePreview } from './ResumePreview.tsx'
import './styles.css'

export const inject = [
  'slots',
  'remote',
  'remote.commands',
  'remote.workspaceFiles',
  'sidebarRight',
  'sidebarRightTabs',
] as const

export function apply(ctx: ClientContext): void {
  // 1. Register Jobs Board right-sidebar tab
  ctx.effect(
    () =>
      ctx.sidebarRightTabs.register({
        id: JOBS_TAB_ID,
        kind: JOBS_TAB_KIND,
        priority: 'extension',
        title: () => '岗位看板',
      }),
    'dsh-career: jobs tab definition',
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
          (props: { sessionId: SessionId; ctx: ClientContext }) =>
            createElement(JobsTab, props),
        ),
      ),
    'dsh-career: jobs tab body',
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
    'dsh-career: jobs tab title',
  )

  // 2. Register .resume.yml DocumentPreview (matches both workspace & archived resumes)
  if (ctx.documentPreviews) {
    ctx.effect(
      () =>
        ctx.documentPreviews!.register({
          id: RESUME_PREVIEW_ID,
          extensions: ['resume.yml', 'resume.yaml'],
          priority: 'extension',
          title: () => '简历预览',
          loading: 'text-pages',
          wrap: false,
        }),
      'dsh-career: resume preview definition',
    )

    ctx.effect(
      () =>
        ctx.slots.inject('sidebar.right.tab.document', () =>
          ctx.slots.register(
            {
              name: 'sidebar.right.tab.document',
              key: RESUME_PREVIEW_ID,
            },
            (props: DocumentPreviewProps) => createElement(ResumePreview, props),
          ),
        ),
      'dsh-career: resume preview body',
    )
  }
}

export { JobsTab, JOBS_TAB_ID, JOBS_TAB_KIND } from './JobsTab.tsx'
export { ResumePreview, RESUME_PREVIEW_ID, deriveEvidenceResourceAddress } from './ResumePreview.tsx'
export { decorateAndSortJobs, derivePrimaryAction, getLocalTodayIso, STAGE_LABELS } from './board-logic.ts'
export { sha256HexClient } from './sha256.ts'
