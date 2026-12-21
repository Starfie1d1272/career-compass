import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { parseCsvObjects } from '../core/csv.ts'
import { jobFromCsvRow, type JobRecord, type JobStage } from '../core/job-types.ts'
import type { ApplicationSummaryItem } from '../core/applications.ts'
import type { AgentTriggerRequest, CareerUiAdapter } from './adapter.ts'
import {
  AVAILABILITY_LABELS,
  decorateAndSortJobs,
  getLocalTodayIso,
  parseDossierSummary,
  STAGE_LABELS,
  type JobSortMode,
} from './board-logic.ts'

export interface JobsBoardProps {
  readonly adapter: CareerUiAdapter
}

export function JobsBoard({ adapter }: JobsBoardProps): ReactNode {
  const [jobs, setJobs] = useState<JobRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const [dossierCache, setDossierCache] = useState<Record<string, string>>({})
  const [latestAppCache, setLatestAppCache] = useState<Record<string, ApplicationSummaryItem | null>>({})
  const [onlyFollowed, setOnlyFollowed] = useState(false)
  const [hideClosed, setHideClosed] = useState(false)
  const [sortMode, setSortMode] = useState<JobSortMode>('priority')
  const [stageFilter, setStageFilter] = useState<'all' | JobStage>('all')
  const [pendingKeys, setPendingKeys] = useState<Record<string, boolean>>({})
  const [statusNotice, setStatusNotice] = useState<string | null>(null)
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null)
  const expandedKeyRef = useRef<string | null>(null)
  const loadSeqRef = useRef(0)

  const jobsCsvPath = 'career/jobs/jobs.csv'

  const loadJobs = useCallback(async () => {
    const seq = ++loadSeqRef.current
    setError(null)
    try {
      const text = await adapter.readText(jobsCsvPath)
      if (seq !== loadSeqRef.current) return
      if (!text) {
        setJobs([])
      } else {
        const parsed = parseCsvObjects(text)
          .map(jobFromCsvRow)
          .filter((j) => j.job_key.length > 0)
        setJobs(parsed)
      }

      const currentExpanded = expandedKeyRef.current
      if (currentExpanded) {
        const [dossierText, apps] = await Promise.all([
          adapter.readText(`career/jobs/dossiers/${currentExpanded}.md`),
          adapter.listApplications(currentExpanded),
        ])
        if (seq !== loadSeqRef.current) return
        setDossierCache({ [currentExpanded]: dossierText ?? '暂无原文档案。' })
        setLatestAppCache({ [currentExpanded]: apps[0] ?? null })
      } else {
        setDossierCache({})
        setLatestAppCache({})
      }
    } catch (err) {
      if (seq !== loadSeqRef.current) return
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      if (seq === loadSeqRef.current) {
        setLoading(false)
      }
    }
  }, [adapter])

  useEffect(() => {
    void loadJobs()
    return adapter.watchPath(jobsCsvPath, () => {
      void loadJobs()
    })
  }, [adapter, loadJobs])

  const triggerAgentAction = useCallback(
    async (req: AgentTriggerRequest, pendingId: string) => {
      setPendingKeys((prev) => ({ ...prev, [pendingId]: true }))
      setStatusNotice(null)
      setCopiedPrompt(null)
      try {
        const res = await adapter.triggerAgent(req)
        setStatusNotice(res.message)
        if (res.mode === 'copied') {
          setCopiedPrompt(res.prompt)
        }
      } catch (err) {
        setStatusNotice(`操作失败：${err instanceof Error ? err.message : String(err)}`)
      } finally {
        setPendingKeys((prev) => {
          const next = { ...prev }
          delete next[pendingId]
          return next
        })
      }
    },
    [adapter],
  )

  const runMutation = useCallback(
    async (fn: () => Promise<{ ok: boolean; message?: string }>) => {
      setStatusNotice(null)
      const res = await fn()
      if (!res.ok) {
        setStatusNotice(res.message ?? '操作失败')
        return false
      }
      await loadJobs()
      return true
    },
    [loadJobs],
  )

  const toggleExpand = useCallback(
    async (jobKey: string) => {
      if (expandedKey === jobKey) {
        expandedKeyRef.current = null
        setExpandedKey(null)
        return
      }
      expandedKeyRef.current = jobKey
      setExpandedKey(jobKey)
      const needDossier = !(jobKey in dossierCache)
      const needApps = !(jobKey in latestAppCache)
      if (!needDossier && !needApps) return
      const [dossierText, apps] = await Promise.all([
        needDossier ? adapter.readText(`career/jobs/dossiers/${jobKey}.md`) : Promise.resolve(undefined),
        needApps ? adapter.listApplications(jobKey) : Promise.resolve(undefined),
      ])
      if (needDossier) {
        setDossierCache((prev) => ({
          ...prev,
          [jobKey]: dossierText ?? '暂无原文档案。',
        }))
      }
      if (needApps && apps) {
        setLatestAppCache((prev) => ({
          ...prev,
          [jobKey]: apps[0] ?? null,
        }))
      }
    },
    [adapter, dossierCache, expandedKey, latestAppCache],
  )

  const today = useMemo(() => getLocalTodayIso(), [])
  const decorated = useMemo(() => {
    const sorted = decorateAndSortJobs(jobs, today, sortMode)
    return sorted.filter((row) => {
      if (onlyFollowed && !row.job.followed) return false
      if (hideClosed && row.job.availability === 'closed') return false
      if (stageFilter !== 'all' && row.job.stage !== stageFilter) return false
      return true
    })
  }, [jobs, onlyFollowed, hideClosed, sortMode, stageFilter, today])

  const followedCount = useMemo(() => jobs.filter((j) => j.followed).length, [jobs])
  const closedCount = useMemo(() => jobs.filter((j) => j.availability === 'closed').length, [jobs])

  if (loading) {
    return <div className="dsh-career-root dsh-career-muted">正在加载本地岗位看板…</div>
  }

  if (jobs.length === 0) {
    return (
      <div className="dsh-career-root dsh-career-empty" data-testid="career-empty-state">
        <div className="dsh-career-empty-title">还没有岗位记录</div>
        <div className="dsh-career-empty-sub">直接从一段经历或一份 JD 开始，无需预填表格。</div>
        <div className="dsh-career-empty-actions">
          <button
            type="button"
            className="dsh-career-btn dsh-career-btn-primary"
            disabled={Boolean(pendingKeys.__empty_onboarding__)}
            onClick={() =>
              void triggerAgentAction(
                {
                  kind: 'onboarding',
                  prompt: '帮我梳理个人经历并探索合适的真实校招/实习方向。',
                },
                '__empty_onboarding__',
              )
            }
          >
            聊经历找方向
          </button>
          <button
            type="button"
            className="dsh-career-btn"
            disabled={Boolean(pendingKeys.__empty_jd__)}
            onClick={() =>
              void triggerAgentAction(
                {
                  kind: 'jd_tailor',
                  prompt: '我有一份目标 JD，请帮我对照已有经历并定制简历。',
                },
                '__empty_jd__',
              )
            }
          >
            粘贴 JD 改简历
          </button>
        </div>
        {statusNotice && <div className="dsh-career-notice">{statusNotice}</div>}
        {copiedPrompt && (
          <div className="dsh-career-copied-box">
            <code>{copiedPrompt}</code>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="dsh-career-root" data-testid="career-jobs-board">
      <div className="dsh-career-toolbar">
        <div className="dsh-career-toolbar-left">
          <span className="dsh-career-title">岗位看板</span>
          <span className="dsh-career-badge-count">
            {decorated.length}/{jobs.length}
          </span>
          <button
            type="button"
            className={`dsh-career-chip ${onlyFollowed ? 'is-active' : ''}`}
            onClick={() => setOnlyFollowed((v) => !v)}
          >
            关注 ({followedCount})
          </button>
          <button
            type="button"
            data-testid="toggle-hide-closed"
            aria-pressed={hideClosed}
            className={`dsh-career-chip ${hideClosed ? 'is-active' : ''}`}
            onClick={() => setHideClosed((v) => !v)}
          >
            {closedCount > 0 ? `隐藏已关闭 (${closedCount})` : '隐藏已关闭'}
          </button>
          <select
            aria-label="排序方式"
            data-testid="jobs-sort-select"
            className="dsh-career-select"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as JobSortMode)}
          >
            <option value="priority">默认优先级</option>
            <option value="verified_at">最近核验</option>
          </select>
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
              disabled={Boolean(pendingKeys.__recheck_followed__)}
              onClick={() =>
                void triggerAgentAction(
                  {
                    kind: 'recheck_followed',
                    prompt: `请批量复查我关注的 ${followedCount} 个岗位（仅汇总变化和未核实项，失败保留上次核验日，不把失败标为关闭）。`,
                  },
                  '__recheck_followed__',
                )
              }
            >
              {pendingKeys.__recheck_followed__ ? '发送中…' : '复查关注岗位'}
            </button>
          )}
          <button type="button" className="dsh-career-btn" onClick={() => void loadJobs()}>
            刷新
          </button>
        </div>
      </div>

      {error && <div className="dsh-career-error">{error}</div>}
      {statusNotice && (
        <div className="dsh-career-notice">
          <span>{statusNotice}</span>
          {copiedPrompt && (
            <button
              type="button"
              className="dsh-career-link"
              style={{ marginLeft: 8 }}
              onClick={() => {
                setStatusNotice(null)
                setCopiedPrompt(null)
              }}
            >
              关闭
            </button>
          )}
          {copiedPrompt && <div className="dsh-career-copied-box"><code>{copiedPrompt}</code></div>}
        </div>
      )}

      <div className="dsh-career-list">
        {decorated.map(({ job, badgeLabel, primaryAction }) => {
          const isExpanded = expandedKey === job.job_key
          const actionPendingId = `${job.job_key}:${primaryAction.kind}`
          const isPending = Boolean(pendingKeys[actionPendingId])
          const dossierRaw = dossierCache[job.job_key]
          const dossierSummary = dossierRaw ? parseDossierSummary(dossierRaw) : null
          const latestApp = latestAppCache[job.job_key]

          return (
            <div key={job.job_key} className="dsh-career-row" data-job-key={job.job_key}>
              <div className="dsh-career-row-main">
                <button
                  type="button"
                  aria-label={job.followed ? '取消关注' : '关注岗位'}
                  className={`dsh-career-star ${job.followed ? 'is-followed' : ''}`}
                  onClick={() => void runMutation(() => adapter.toggleFollow(job.job_key))}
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
                    {job.availability === 'closed' && (
                      <span className="dsh-career-badge-closed">已关闭</span>
                    )}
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
                      onClick={() => void runMutation(() => adapter.markApplied(job.job_key))}
                    >
                      {primaryAction.label}
                    </button>
                  ) : primaryAction.kind === 'tailor_resume' ? (
                    <button
                      type="button"
                      className="dsh-career-btn dsh-career-btn-primary"
                      disabled={isPending}
                      onClick={() =>
                        void triggerAgentAction(
                          {
                            kind: 'tailor_resume',
                            jobKey: job.job_key,
                            prompt: `请为岗位 ${job.job_key}（${job.company} · ${job.role}）定制简历，调用 career_validate_resume 并打开预览。`,
                          },
                          actionPendingId,
                        )
                      }
                    >
                      {isPending ? '发送中…' : primaryAction.label}
                    </button>
                  ) : primaryAction.kind === 'mock_interview' ? (
                    <button
                      type="button"
                      className="dsh-career-btn"
                      disabled={isPending}
                      onClick={() =>
                        void triggerAgentAction(
                          {
                            kind: 'mock_interview',
                            jobKey: job.job_key,
                            prompt: `请帮我准备岗位 ${job.job_key}（${job.company} · ${job.role}）的模拟面试，优先使用最近一次申请材料并追问证据薄弱处。`,
                          },
                          actionPendingId,
                        )
                      }
                    >
                      {isPending ? '发送中…' : primaryAction.label}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="dsh-career-btn"
                      onClick={() => void toggleExpand(job.job_key)}
                    >
                      {isExpanded ? '收起' : primaryAction.label}
                    </button>
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="dsh-career-row-detail" data-testid={`job-detail-${job.job_key}`}>
                  <div className="dsh-career-detail-controls">
                    <label>
                      进度：
                      <select
                        className="dsh-career-select"
                        value={job.stage}
                        onChange={(e) =>
                          void runMutation(() =>
                            adapter.updateStage(job.job_key, e.target.value as JobStage),
                          )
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
                      onClick={() => adapter.openDocument(`career/resumes/${job.job_key}.resume.yml`)}
                    >
                      打开简历预览
                    </button>
                    <button
                      type="button"
                      className="dsh-career-btn"
                      onClick={() => adapter.openDocument(`career/jobs/dossiers/${job.job_key}.md`)}
                    >
                      打开完整档案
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
                  </div>

                  <div className="dsh-career-detail-grid">
                    <div className="dsh-career-detail-card">
                      <div className="dsh-career-detail-label">判断结论</div>
                      <div>{job.assessment || '待补充'}</div>
                    </div>
                    <div className="dsh-career-detail-card">
                      <div className="dsh-career-detail-label">状态与核验时间</div>
                      <div>
                        {AVAILABILITY_LABELS[job.availability]} · 上次核验 {job.verified_at || '未核实'}
                      </div>
                      {job.next_action && (
                        <div className="dsh-career-meta" style={{ marginTop: 2 }}>
                          下一步：{job.next_action}
                        </div>
                      )}
                    </div>
                  </div>

                  {dossierSummary && (
                    <div className="dsh-career-detail-card">
                      <div className="dsh-career-detail-label">原文摘要</div>
                      <div>{dossierSummary.jdExcerpt}</div>
                      {(dossierSummary.department || dossierSummary.channel || dossierSummary.channelSource) && (
                        <div className="dsh-career-meta" style={{ marginTop: 4 }}>
                          {dossierSummary.department && <span>部门：{dossierSummary.department} · </span>}
                          {dossierSummary.channel && <span>渠道：{dossierSummary.channel} · </span>}
                          {dossierSummary.channelSource && <span>出处：{dossierSummary.channelSource}</span>}
                        </div>
                      )}
                    </div>
                  )}

                  {latestApp && (
                    <div className="dsh-career-detail-card" data-testid={`latest-app-${job.job_key}`}>
                      <div className="dsh-career-detail-label">最近一次历史申请</div>
                      <div className="dsh-career-app-row">
                        <div>
                          <code>{latestApp.application_id}</code>
                          <span className="dsh-career-meta" style={{ marginLeft: 8 }}>
                            投递日：{latestApp.applied_at || '未指定'} · {latestApp.material_source}
                          </span>
                          {latestApp.latest_note && (
                            <div className="dsh-career-meta">{latestApp.latest_note}</div>
                          )}
                        </div>
                        {latestApp.has_resume && (
                          <button
                            type="button"
                            className="dsh-career-btn"
                            onClick={() => adapter.openDocument(latestApp.resume_rel_path)}
                          >
                            查看归档简历
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
