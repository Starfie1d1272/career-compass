import { useState } from 'react'
import type { WorkbenchData } from '../core/workbench.ts'
import type { Impact } from '../core/impact.ts'
import type { CareerUiAdapter } from './adapter.ts'
import { applicationTitle, documentTitle } from './labels.ts'
import { decorateAndSortJobs, getLocalTodayIso } from './board-logic.ts'

const labels: Record<string, string> = {
  invalid_profile: '个人资料格式', employment_conflict: '工作类型冲突', invalid_library: '知识库格式', invalid_archive: '归档格式', invalid_jobs: '岗位格式',
  missing_evidence: '缺少证据', metadata_drift: '档案差异', missing_jd: '缺少 JD', orphan_evidence: '孤立证据',
  orphan_dossier: '孤立档案', stage_drift: '进度不一致', missing_application: '缺少归档', unknown_job: '岗位未关联',
  missing_dossier: '缺少档案', source_changed: '原文已变', invalid_resume: '简历格式', missing_output: '待生成',
  edited_output: '生成稿已变', pending_render: '选材已变', quote_changed: '引文已变', invalid_evidence: '证据格式',
  evidence_drift: '证据已过期', missing_source: '来源缺失', unverified: '待核对', unlisted_artifact: '未登记附件',
  archive_drift: '附件已变', unmapped_claim: '陈述待核', identity_mismatch: '标识冲突', invalid_plan: '选材格式',
  duplicate_job: '重复岗位', missing_log: '缺少跟进记录', orphan_claim: '孤立陈述', invalid_frontmatter: '元数据格式',
}

function ReviewRow({ item, data, adapter, refresh }: {
  item: Impact; data: WorkbenchData; adapter: CareerUiAdapter; refresh: () => Promise<void>
}) {
  const [reason, setReason] = useState(item.reason ?? '')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const versions = data.records.filter(r => r.id === item.id && r.revision <= item.revision)
  async function save(verdict: 'accurate' | 'rewrite') {
    if (!adapter.review) return
    setBusy(true)
    try {
      const result = await adapter.review(item.fingerprint, verdict, reason)
      if (result.ok) await refresh()
      else setMessage(result.message || '保存失败')
    } catch (error) { setMessage(String(error)) } finally { setBusy(false) }
  }
  return <details>
    <summary>
      <small>{item.state === 'rewrite' ? '待改写' : item.state === 'accurate' ? '已复核' :
        item.relation === 'direct' ? '直接依赖' : '可能相关'} · {data.materials.find(m => m.path === item.path)?.title}</small>
      <div>{item.text}</div>
    </summary>
    {versions.slice(-2).map(r => <blockquote key={r.revision}><small>{r.recorded_at.slice(0, 10)}</small> {r.text}</blockquote>)}
    <div className="cc-bar">
      <button onClick={() => adapter.openDocument(item.path)}>打开材料 ↗</button>
      {adapter.review && <>
        <input placeholder="补充理由（可选）" value={reason} onChange={e => setReason(e.target.value)} />
        <button disabled={busy} onClick={() => void save('accurate')}>仍准确</button>
        <button disabled={busy} onClick={() => void save('rewrite')}>待改写</button>
      </>}
    </div>
    {message && <span role="alert">{message}</span>}
  </details>
}

export function Today({ data, adapter, openJob, openApp, refresh }: {
  data: WorkbenchData; adapter: CareerUiAdapter; openJob: (key: string) => void; openApp: (id: string) => void
  refresh: () => Promise<void>
}) {
  const [showDone, setShowDone] = useState(false)
  const pending = data.impacts.filter(i => ['review', 'rewrite'].includes(i.state))
  const reviews = showDone ? data.impacts.filter(i => i.state === 'accurate') : pending
  const rows = decorateAndSortJobs(data.jobs).filter(({ job, badge }) =>
    (data.eligible.includes(job.job_key) && (job.followed || job.stage === 'preparing' || !!badge)) ||
    (badge === 'due_follow_up' && ['applied', 'interview'].includes(job.stage)))
  return <div className="cc-scroll">
    <div className="cc-today">
      <section>
        <div className="cc-inline"><h2>{getLocalTodayIso()}</h2>
          {data.constraints.map(rule => rule.origin?.startsWith('career/') ?
            <button key={rule.id} onClick={() => adapter.openDocument(rule.origin!.split('#')[0])}>{rule.text} ↗</button> :
            <small key={rule.id}>{rule.text}</small>)}
        </div>
        {data.unresolved.map(id => <p className="cc-warn" key={id}>求职范围待确认 · {data.records.find(r => r.id === id)?.text || '请核对个人约束'}</p>)}
        {!!data.conditional?.length && <small>工作类型待核 · {data.conditional.length}</small>}
        <h3>待办 · {rows.length}</h3>
        {rows.map(({ job, badgeLabel }) => <button key={job.job_key} className="cc-line" onClick={() => openJob(job.job_key)}>
          <span><strong>{job.company}</strong> · {job.role}
            {job.next_action && <small>{job.next_action}</small>}</span>
          <small>{badgeLabel ?? (job.stage === 'preparing' ? '准备中' : '已关注')}</small>
        </button>)}
        {!!data.recheck.length && <>
          <h3>待复查 · {data.recheck.length}</h3>
          {data.recheck.map(({ job, reason }) => <button key={job.job_key} className="cc-line" onClick={() => openJob(job.job_key)}>
            <span><strong>{job.company}</strong> · {job.role}</span>
            <small>{reason === 'deadline_passed' ? '已过原截止日' : reason === 'archive_unverified' ? '投递归档待核' : '地点或远程条件待核'}</small>
          </button>)}
        </>}
        <h3>最近投递</h3>
        {data.applications.slice(0, 5).map(app => {
          return <button key={app.application_id} className="cc-line" onClick={() => openApp(app.application_id)}>
            <span>{applicationTitle(data, app)}</span>
            <small>{app.applied_at || '日期待核'}</small>
          </button>
        })}
      </section>
      <section>
        <div className="cc-inline">
          <h2>修订影响</h2>
          <button aria-pressed={!showDone} onClick={() => setShowDone(false)}>待复核 {pending.length}</button>
          <button aria-pressed={showDone} onClick={() => setShowDone(true)}>已复核</button>
        </div>
        {reviews.map(item => <ReviewRow key={item.fingerprint} item={item} data={data} adapter={adapter} refresh={refresh} />)}
        <h3>资料检查 · {data.issues.length}</h3>
        {data.issues.map((issue, i) => <button key={i} className="cc-line" onClick={() => {
          const app = data.applications.find(a => issue.path.startsWith(`career/applications/${a.application_id}/`))
          if (app) openApp(app.application_id)
          else if (issue.job_key) openJob(issue.job_key)
          else adapter.openDocument(issue.path)
        }}>
          <span>{labels[issue.code] ?? '资料待核'}<small>{documentTitle(data, issue.path)}</small></span>
          <small>{issue.severity === 'error' ? '异常' : '待核'}</small>
        </button>)}
        <h3>近期材料</h3>
        {data.materials.filter(m => !m.application).slice(0, 5).map(m =>
          <button key={m.path} className="cc-line" onClick={() => adapter.openDocument(m.path)}>
            <span>{m.title}</span><small>{m.kind === 'resume' ? '简历' : '网申'} ↗</small>
          </button>)}
      </section>
    </div>
  </div>
}
