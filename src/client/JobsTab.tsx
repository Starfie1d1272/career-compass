import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { parseCsvObjects } from '../host/csv.ts'
import { jobFromCsvRow, type JobRecord, type JobStage } from '../shared/job-types.ts'
import type { ClientContext, SessionId } from '../types/dsh.ts'
import { decorateAndSortJobs, getLocalTodayIso, STAGE_LABELS } from './board-logic.ts'

export const JOBS_TAB_ID = 'dsh-career/jobs'
export const JOBS_TAB_KIND = 'career-jobs'

export interface JobsTabProps {
  readonly sessionId: SessionId
  readonly ctx: ClientContext
}

export function JobsTab({ sessionId, ctx }: JobsTabProps): ReactNode {
  const [jobs, setJobs] = useState<JobRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const [dossierCache, setDossierCache] = useState<Record<string, string>>({})
  const [onlyFollowed, setOnlyFollowed] = useState(false)
  const [stageFilter, setStageFilter] = useState<'all' | JobStage>('all')
  const [handledKeys, setHandledKeys] = useState<Record<string, string>>({})
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const jobsCsvPath = 'career/jobs/jobs.csv'
  const jobsResourceAddress = `dsh-resource://file/session/${sessionId}/${jobsCsvPath}`

  const loadJobs = useCallback(async () => {
    setError(null)
    try {
      const res = await ctx.remote.workspaceFiles.read(sessionId, jobsCsvPath, { offset: 1 })
      if (!res.ok) {
        // Missing career/jobs/jobs.csv in a brand-new workspace is normal empty state
        setJobs([])
      } else {
        const parsed = parseCsvObjects(res.value.text ?? '')
          .map(jobFromCsvRow)
          .filter((j) => j.job_key.length > 0)
        setJobs(parsed)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [ctx.remote.workspaceFiles, sessionId])

  useEffect(() => {
    void loadJobs()
    const handle = ctx.resources?.observe?.(jobsResourceAddress)
    if (!handle) return
    return handle.subscribe(() => {
      void loadJobs()
    })
  }, [ctx.resources, jobsResourceAddress, loadJobs])

  const sendPrompt = useCallback(
    async (text: string, markKey?: string, markLabel?: string) => {
      if (!ctx.remote.session) {
        setStatusNotice('当前宿主未提供会话发送接口，请将指令粘贴到对话中。')
        return
      }
      const res = await ctx.remote.session.prompt({
        sessionId,
        content: [{ type: 'text', text }],
      })
      if (!res.ok) {
        setStatusNotice(`发送失败：${res.error.message}`)
        return
      }
      if (markKey) {
        setHandledKeys((prev) => ({ ...prev, [markKey]: markLabel ?? '已在对话中处理' }))
      }
      setStatusNotice('已交给当前对话处理。')
    },
    [ctx.remote.session, sessionId],
  )

  const runCommand = useCallback(
    async (line: string) => {
      setStatusNotice(null)
      const res = await ctx.remote.commands.execute(sessionId, line, [])
      if (!res.ok) {
        setStatusNotice(`操作失败：${res.error.message} (${res.error.code})`)
        return false
      }
      if (!res.value) {
        setStatusNotice(`命令未注册：${line}`)
        return false
      }
      if (res.value.result.kind === 'error') {
        setStatusNotice(res.value.result.text ?? '操作失败')
        return false
      }
      await loadJobs()
      return true
    },
    [ctx.remote.commands, loadJobs, sessionId],
  )

  const toggleExpand = useCallback(
    async (jobKey: string) => {
      if (expandedKey === jobKey) {
        setExpandedKey(null)
        return
      }
      setExpandedKey(jobKey)
      if (!dossierCache[jobKey]) {
        const res = await ctx.remote.workspaceFiles.read(
          sessionId,
          `career/jobs/dossiers/${jobKey}.md`,
          { offset: 1 },
        )
        setDossierCache((prev) => ({
          ...prev,
          [jobKey]: res.ok ? (res.value.text || '档案为空。') : '暂无原文档案。',
        }))
      }
    },
    [ctx.remote.workspaceFiles, dossierCache, expandedKey, sessionId],
  )

  const today = useMemo(() => getLocalTodayIso(), [])
  const decorated = useMemo(() => {
    const sorted = decorateAndSortJobs(jobs, today)
    return sorted.filter((row) => {
      if (onlyFollowed && !row.job.followed) return false
      if (stageFilter !== 'all' && row.job.stage !== stageFilter) return false
      return true
    })
  }, [jobs, onlyFollowed, stageFilter, today])

  const followedCount = useMemo(() => jobs.filter((j) => j.followed).length, [jobs])

  if (loading) {
    return <div className="dsh-career-root dsh-career-muted">正在加载本地岗位看板…</div>
  }

  // Contract §3.2 empty state: only empty state + 2 quick entry buttons
  if (jobs.length === 0) {
    return (
      <div className="dsh-career-root dsh-career-empty" data-testid="career-empty-state">
        <div className="dsh-career-empty-title">还没有岗位记录</div>
        <div className="dsh-career-empty-sub">直接从一段经历或一份 JD 开始，无需预填表格。</div>
        <div className="dsh-career-empty-actions">
          <button
            type="button"
            className="dsh-career-btn dsh-career-btn-primary"
            onClick={() => void sendPrompt('帮我梳理个人经历并探索合适的真实校招/实习方向。')}
          >
            聊经历找方向
          </button>
          <button
            type="button"
            className="dsh-career-btn"
            onClick={() => void sendPrompt('我有一份目标 JD，请帮我对照已有经历并定制简历。')}
          >
            粘贴 JD 改简历
          </button>
        </div>
        {statusNotice && <div className="dsh-career-notice">{statusNotice}</div>}
      </div>
    )
  }

  return (
    <div className="dsh-career-root" data-testid="career-jobs-board">
      <div className="dsh-career-toolbar">
        <div className="dsh-career-toolbar-left">
          <span className="dsh-career-title">岗位看板</span>
          <span className="dsh-career-badge-count">{decorated.length}/{jobs.length}</span>
          <button
            type="button"
            className={`dsh-career-chip ${onlyFollowed ? 'is-active' : ''}`}
            onClick={() => setOnlyFollowed((v) => !v)}
          >
            关注 ({followedCount})
          </button>
          <select
            aria-label="按阶段筛选"
            className="dsh-career-select"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as 'all' | JobStage)}
          >
            <option value="all">全部阶段</option>
            {(Object.keys(STAGE_LABELS) as JobStage[]).map((stage) => (
              <option key={stage} value={stage}>
                {STAGE_LABELS[stage]}
              </option>
            ))}
          </select>
        </div>
        <div className="dsh-career-toolbar-right">
          {followedCount > 0 && (
            <button
              type="button"
              className="dsh-career-btn"
              disabled={Boolean(handledKeys['__recheck_followed__'])}
              onClick={() =>
                void sendPrompt(
                  `请批量复查我关注的 ${followedCount} 个岗位（仅汇总变化和未核实项，失败保留上次核验日，不把失败标为关闭）。`,
                  '__recheck_followed__',
                  '复查已交对话',
                )
              }
            >
              {handledKeys['__recheck_followed__'] ?? '复查关注岗位'}
            </button>
          )}
          <button type="button" className="dsh-career-btn" onClick={() => void loadJobs()}>
            刷新
          </button>
        </div>
      </div>

      {error && <div className="dsh-career-error">{error}</div>}
      {statusNotice && <div className="dsh-career-notice">{statusNotice}</div>}

      <div className="dsh-career-list">
        {decorated.map(({ job, badgeLabel, primaryAction }) => {
          const isExpanded = expandedKey === job.job_key
          const handledText = handledKeys[`${job.job_key}:${primaryAction.kind}`]
          return (
            <div key={job.job_key} className="dsh-career-row" data-job-key={job.job_key}>
              <div className="dsh-career-row-main">
                <button
                  type="button"
                  aria-label={job.followed ? '取消关注' : '关注岗位'}
                  className={`dsh-career-star ${job.followed ? 'is-followed' : ''}`}
                  onClick={() => void runCommand(`/career toggle-follow ${job.job_key}`)}
                >
                  {job.followed ? '★' : '☆'}
                </button>

                <button
                  type="button"
                  className="dsh-career-row-summary"
                  onClick={() => void toggleExpand(job.job_key)}
                >
                  <div className="dsh-career-row-title">
                    <strong>{job.company}</strong>
                    <span className="dsh-career-sep">·</span>
                    <span>{job.role}</span>
                    {job.location && <span className="dsh-career-meta">{job.location}</span>}
                    {badgeLabel && <span className="dsh-career-reminder">{badgeLabel}</span>}
                  </div>
                  <div className="dsh-career-row-sub">
                    <span className="dsh-career-stage">{STAGE_LABELS[job.stage]}</span>
                    {job.deadline && <span className="dsh-career-meta">截止 {job.deadline}</span>}
                    {job.assessment && <span className="dsh-career-assessment">{job.assessment}</span>}
                  </div>
                </button>

                <div className="dsh-career-row-action">
                  {primaryAction.kind === 'mark_applied' ? (
                    <button
                      type="button"
                      className="dsh-career-btn dsh-career-btn-primary"
                      onClick={() => void runCommand(`/career mark-applied ${job.job_key}`)}
                    >
                      {primaryAction.label}
                    </button>
                  ) : primaryAction.kind === 'tailor_resume' ? (
                    <button
                      type="button"
                      className="dsh-career-btn dsh-career-btn-primary"
                      disabled={Boolean(handledText)}
                      onClick={() =>
                        void sendPrompt(
                          `请为岗位 ${job.job_key}（${job.company} · ${job.role}）定制简历，调用 career_validate_resume 并打开预览。`,
                          `${job.job_key}:${primaryAction.kind}`,
                          '已在对话中处理',
                        )
                      }
                    >
                      {handledText ?? primaryAction.label}
                    </button>
                  ) : primaryAction.kind === 'mock_interview' ? (
                    <button
                      type="button"
                      className="dsh-career-btn"
                      disabled={Boolean(handledText)}
                      onClick={() =>
                        void sendPrompt(
                          `请帮我准备岗位 ${job.job_key}（${job.company} · ${job.role}）的模拟面试，优先使用最近一次申请材料并追问证据薄弱处。`,
                          `${job.job_key}:${primaryAction.kind}`,
                          '已在对话中处理',
                        )
                      }
                    >
                      {handledText ?? primaryAction.label}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="dsh-career-btn"
                      onClick={() => void toggleExpand(job.job_key)}
                    >
                      {isExpanded ? '收起' : '查看复盘'}
                    </button>
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="dsh-career-row-detail">
                  <div className="dsh-career-detail-controls">
                    <label>
                      进度：
                      <select
                        className="dsh-career-select"
                        value={job.stage}
                        onChange={(e) =>
                          void runCommand(`/career update-status ${job.job_key} ${e.target.value}`)
                        }
                      >
                        {(Object.keys(STAGE_LABELS) as JobStage[]).map((stage) => (
                          <option key={stage} value={stage}>
                            {STAGE_LABELS[stage]}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      className="dsh-career-btn"
                      onClick={() =>
                        ctx.sidebarRight.openResource(
                          `dsh-resource://file/session/${sessionId}/career/resumes/${job.job_key}.resume.yml`,
                        )
                      }
                    >
                      打开简历预览
                    </button>
                    {job.source_url && (
                      <a
                        className="dsh-career-link"
                        href={job.source_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        查看原链接
                      </a>
                    )}
                    <span className="dsh-career-meta">
                      上次核验：{job.verified_at || '未核实'}
                    </span>
                  </div>
                  <pre className="dsh-career-dossier">
                    {dossierCache[job.job_key] ?? '正在读取档案…'}
                  </pre>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
