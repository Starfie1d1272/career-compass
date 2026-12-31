import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { parseCsvObjects } from '../core/csv.ts'
import { JD_LABELS, dossierSummary, locationOptions } from '../core/dossier.ts'
import { jobFromCsvRow, type JobRecord, type JobStage } from '../core/job-types.ts'
import type { ApplicationSummaryItem } from '../core/application-types.ts'
import type { WorkbenchData } from '../core/workbench.ts'
import type { AgentTriggerRequest, CareerUiAdapter } from './adapter.ts'
import { AVAILABILITY_LABELS, decorateAndSortJobs, STAGE_LABELS, type JobSortMode } from './board-logic.ts'

export interface JobsBoardProps {
  adapter: CareerUiAdapter
  data?: WorkbenchData
  initialJob?: string
  refresh?: () => Promise<void>
}

export function JobsBoard({ adapter, data, initialJob, refresh }: JobsBoardProps) {
  const [standalone, setStandalone] = useState<JobRecord[]>([])
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(initialJob ?? '')
  const [details, setDetails] = useState<{
    key: string; summary: ReturnType<typeof dossierSummary>; latest?: ApplicationSummaryItem
  }>()
  const [revision, setRevision] = useState(0)
  const [followed, setFollowed] = useState(false)
  const [hideClosed, setHideClosed] = useState(false)
  const [inScope, setInScope] = useState(false)
  const [sort, setSort] = useState<JobSortMode>('priority')
  const [stage, setStage] = useState<'all' | JobStage>('all')
  const [filter, setFilter] = useState('')
  const [busy, setBusy] = useState('')
  const [notice, setNotice] = useState('')
  const [prompt, setPrompt] = useState('')
  const request = useRef(0)
  const jobs = data?.jobs ?? standalone

  const reload = useCallback(async () => {
    if (refresh) return refresh()
    const seq = ++request.current
    const raw = await adapter.readText('career/jobs/jobs.csv')
    if (seq !== request.current) return
    setStandalone(parseCsvObjects(raw ?? '').map(jobFromCsvRow).filter(j => j.job_key))
    setRevision(n => n + 1)
  }, [adapter, refresh])

  useEffect(() => {
    if (data) return
    const fetch = () => { void reload().catch(e => setError(String(e))) }
    fetch()
    return adapter.watchPath('career/jobs/jobs.csv', fetch)
  }, [adapter, reload, data])

  useEffect(() => {
    if (!expanded) return
    let live = true
    const applications = data ? data.applications.filter(a => a.job_key === expanded) : adapter.listApplications(expanded)
    void Promise.all([adapter.readText(`career/jobs/dossiers/${expanded}.md`), applications])
      .then(([md, apps]) => {
        if (live) setDetails({ key: expanded, summary: dossierSummary(md ?? ''), latest: apps[0] })
      }).catch(e => { if (live) setError(String(e)) })
    return () => { live = false }
  }, [adapter, expanded, data, revision])

  async function run(id: string, action: () => Promise<{ ok: boolean; message?: string; prompt?: string }>, reloadAfter = false) {
    setBusy(id)
    setPrompt('')
    setNotice('')
    setError('')
    try {
      const result = await action()
      if (!result.ok) setError(result.message || '操作失败')
      else if (reloadAfter) await reload()
      else {
        setNotice(result.message || '')
        setPrompt(result.prompt ?? '')
      }
    } catch (e) { setError(String(e)) } finally { setBusy('') }
  }

  function ask(kind: AgentTriggerRequest['kind'], text: string, jobKey?: string) {
    void run(jobKey ?? kind, () => adapter.triggerAgent({ kind, prompt: text, jobKey }))
  }

  const rows = useMemo(() => {
    const query = filter.trim().toLowerCase()
    return decorateAndSortJobs(jobs, undefined, sort).filter(({ job }) => {
      if (followed && !job.followed || hideClosed && job.availability === 'closed') return false
      if (stage !== 'all' && job.stage !== stage) return false
      if (inScope && !data?.eligible.includes(job.job_key)) return false
      const options = locationOptions(job.location)
      const cities = (job.cities ?? options.cities).filter(c => ![...options.excluded_cities, ...(job.excluded_cities ?? [])].includes(c))
      return !query || [job.company, job.role, job.job_key, job.batch, ...cities].join(' ').toLowerCase().includes(query)
    })
  }, [jobs, filter, followed, hideClosed, inScope, stage, sort, data])

  const feedback = <>
    {error && <div role="alert" className="cc-warn">{error}</div>}
    {notice && <button className="cc-notice" onClick={() => { setNotice(''); setPrompt('') }}>{notice} ×</button>}
    {prompt && <textarea readOnly aria-label="指令" value={prompt} onFocus={e => e.currentTarget.select()} />}
  </>
  if (jobs.length === 0) return <div className="cc-empty" data-testid="career-empty-state">
    <button className="cc-action" onClick={() => ask('onboarding', '帮我梳理经历并探索适合的真实岗位。')}>聊经历找方向</button>
    <button className="cc-action" onClick={() => ask('jd_tailor', '我有一份目标 JD，请帮我对照经历并定制简历。')}>粘贴 JD 改简历</button>
    {feedback}
  </div>

  return <div className="cc-board" data-testid="career-jobs-board">
    <div className="cc-bar">
      <input type="search" aria-label="搜索岗位" placeholder="岗位、公司、城市" value={filter} onChange={e => setFilter(e.target.value)} />
      <select aria-label="按阶段筛选" value={stage} onChange={e => setStage(e.target.value as JobStage | 'all')}>
        <option value="all">全部阶段</option>
        {Object.entries(STAGE_LABELS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
      <select aria-label="排序方式" data-testid="jobs-sort-select" value={sort} onChange={e => setSort(e.target.value as JobSortMode)}>
        <option value="priority">优先级</option><option value="verified_at">最近核验</option>
      </select>
      <button aria-pressed={followed} onClick={() => setFollowed(!followed)}>已关注</button>
      <button data-testid="toggle-hide-closed" aria-pressed={hideClosed} onClick={() => setHideClosed(!hideClosed)}>隐藏已关闭</button>
      {data && <button aria-pressed={inScope} onClick={() => setInScope(!inScope)}>当前候选</button>}
      <span className="cc-count">{rows.length} / {jobs.length}</span>
      {jobs.some(j => j.followed) && <button disabled={!!busy} onClick={() => ask('recheck_followed',
        '复查我关注的岗位，汇总变化和未核实项。保留上次成功核验日。')}>复查关注岗位</button>}
      {!data && <button onClick={() => void reload()}>刷新</button>}
    </div>
    {feedback}
    <div className="cc-scroll cc-job-list">
      {rows.map(({ job, badgeLabel, primaryAction }) => {
        const key = job.job_key
        const isOpen = expanded === key
        const toggle = () => setExpanded(isOpen ? '' : key)
        const detail = isOpen && details?.key === key ? details : null
        const latest = detail?.latest
        const action = () => {
          if (primaryAction.kind === 'view_progress') return toggle()
          if (primaryAction.kind === 'mark_applied') return void run(key, () => adapter.markApplied(key), true)
          if (primaryAction.kind === 'tailor_resume') return ask('tailor_resume',
            `用 career_context 读取岗位 ${key}，定制简历，核对证据后打开预览。`, key)
          ask('mock_interview', `准备 ${key} 模拟面试，先读取最近一次投递的 career_context。`, key)
        }
        return <div key={key} className="dsh-career-row" data-job-key={key}>
          <div className="cc-job-row">
            <button className="cc-star" aria-label={job.followed ? '取消关注' : '关注岗位'} aria-pressed={job.followed}
              onClick={() => void run(key, () => adapter.toggleFollow(key), true)} disabled={!!busy}>{job.followed ? '★' : '☆'}</button>
            <button className="cc-job-summary" onClick={toggle} aria-expanded={isOpen}>
              <strong>{job.company}</strong>
              <span>{job.role}<small>{job.location}</small></span>
              <span className="cc-stage">{STAGE_LABELS[job.stage]}</span>
              <span className="cc-job-date">{job.availability === 'closed' ? '已关闭' : badgeLabel || job.deadline || job.verified_at}</span>
            </button>
            <button className="cc-action" disabled={!!busy} onClick={action}>{primaryAction.label}</button>
          </div>
          {isOpen && <div className="cc-job-detail" data-testid={`job-detail-${key}`}>
            <div className="cc-bar">
              <select aria-label="进度" value={job.stage} disabled={!!busy} onChange={e => {
                const value = e.target.value as JobStage
                void run(key, () => adapter.updateStage(key, value), true)
              }}>{Object.entries(STAGE_LABELS).map(([name, label]) => <option key={name} value={name}>{label}</option>)}</select>
              <button onClick={() => adapter.openDocument(`career/jobs/dossiers/${key}.md`)}>岗位档案</button>
              {data?.materials.filter(m => m.job === key && !m.application).map(m =>
                <button key={m.path} onClick={() => adapter.openDocument(m.path)}>{m.kind === 'form' ? '网申' : '简历'} · {m.id}</button>)}
              {/^https?:\/\//i.test(job.source_url) && <a href={job.source_url} target="_blank" rel="noreferrer">招聘页 ↗</a>}
              <small>{[job.batch, detail?.summary.department, detail?.summary.channel, AVAILABILITY_LABELS[job.availability],
                job.verified_at && `核验 ${job.verified_at}`, job.deadline && `截止 ${job.deadline}`].filter(Boolean).join(' · ')}</small>
            </div>
            {detail?.summary.jdExcerpt && <p><strong>{JD_LABELS[detail.summary.jdKind]}</strong>　{detail.summary.jdExcerpt}</p>}
            {job.assessment && <p>{job.assessment}</p>}
            {job.next_action && <p>{job.next_action}</p>}
            {latest && <div data-testid={`latest-app-${key}`}>
              <button onClick={() => adapter.openDocument(latest.outcome_rel_path)}>{latest.applied_at || '日期待核'} · {latest.application_id}</button>
              {latest.has_resume && <button onClick={() => adapter.openDocument(latest.resume_rel_path)}>归档简历</button>}
              {latest.latest_note && <p>{latest.latest_note}</p>}
            </div>}
          </div>}
        </div>
      })}
      {!rows.length && <div className="cc-empty">无匹配</div>}
    </div>
  </div>
}
