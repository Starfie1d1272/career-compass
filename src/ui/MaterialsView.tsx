import { useEffect, useState } from 'react'
import type { WorkbenchData } from '../core/workbench.ts'
import type { Material } from '../core/workspace.ts'
import type { CareerUiAdapter } from './adapter.ts'
import { TextDocument } from './KnowledgeView.tsx'
import { ResumePreviewView } from './ResumePreviewView.tsx'

const kinds = { form_evidence: '网申证据', form_plan: '网申选材', jd: 'JD', pdf: 'PDF', resume: '简历', evidence: '证据', web_form: '网申', rules: '招聘规则', receipt: '回执', plan: '选材' }
const states = { submitted: '实际提交', draft: '当时草稿', read_back: '页面回读', unconfirmed: '待核实', snapshot: '冻结' }
const coverage = { complete: '全部字段', partial: '部分字段', unknown: '范围待核' }

export function HistoryView({ data, adapter, initial }: {
  data: WorkbenchData; adapter: CareerUiAdapter; initial: string
}) {
  const [selected, setSelected] = useState(initial)
  const app = data.applications.find(a => a.application_id === selected) ?? data.applications[0]
  const position = (key?: string) => {
    const job = data.jobs.find(j => j.job_key === key)
    return job ? `${job.company} · ${job.role}` : key
  }
  if (!app) return <div className="cc-empty">暂无投递</div>
  const base = `career/applications/${app.application_id}`
  const damaged = new Set(data.issues.filter(i => i.code === 'archive_drift').map(i => i.path))
  const form = app.artifacts?.find(a => a.kind === 'web_form' && !damaged.has(`${base}/${a.file}`))
  return <section className="cc-split">
    <aside className="cc-scroll cc-index">
      {data.applications.map(a => <button key={a.application_id} aria-pressed={app.application_id === a.application_id}
        onClick={() => setSelected(a.application_id)}>
        {a.title || position(a.job_key)}<small>{a.applied_at || '日期待核'} · {a.material_source}</small>
      </button>)}
    </aside>
    <div key={app.application_id} className="cc-scroll cc-content">
      <h2>{app.title || position(app.job_key)}</h2>
      <div className="cc-inline">
        <strong>{app.applied_at || '日期待核'}</strong>
        <span>{app.confirmation === 'user' ? '本人确认已投' : '历史投递'}</span>
        <span>{app.artifacts?.some(a => a.kind === 'receipt' && !damaged.has(`${base}/${a.file}`)) ? '有回执' : '回执待核'}</span>
        {app.cities?.join('、')} {app.channel}
      </div>
      <small>{app.application_id}</small>
      <div className="cc-artifacts">
        {app.artifacts?.map(a => <button className="cc-line" key={a.file} onClick={() => adapter.openDocument(`${base}/${a.file}`)}>
          <strong>{kinds[a.kind]}</strong>
          <small>{damaged.has(`${base}/${a.file}`) ? '附件已变' : states[a.state]}{a.coverage && ` · ${coverage[a.coverage]}`}</small>
          <span>{a.file} ↗</span>
        </button>)}
      </div>
      <h3>跟进</h3>
      {app.latest_note && <p>{app.latest_note}</p>}
      <button className="cc-action" onClick={() => adapter.openDocument(app.outcome_rel_path)}>全部记录 ↗</button>
      {form && <section className="cc-form-preview">
        <TextDocument path={`${base}/${form.file}`} adapter={adapter} />
      </section>}
    </div>
  </section>
}

function Compare({ materials, first, open }: { materials: Material[]; first: string; open: (path: string) => void }) {
  const [left, setLeft] = useState(first)
  const [right, setRight] = useState('')
  const [changes, setChanges] = useState(false)
  const a = materials.find(m => m.path === left) ?? materials[0]
  const b = materials.find(m => m.path === right && m !== a) ?? materials.find(m => m !== a)
  if (!a || !b) return <div className="cc-empty">不足两份</div>
  const common = new Set(a.claims.filter(c => b.claims.some(o => o.text === c.text)).map(c => c.text))
  const side = (item: Material, other: Material, change: (s: string) => void) =>
    <section className="cc-scroll">
      <div className="cc-bar">
        <select value={item.path} aria-label={item === a ? '左稿' : '右稿'} onChange={e => change(e.target.value)}>
          {materials.filter(m => m !== other).map(m => <option key={m.path} value={m.path}>
            {m.title} · {m.application || m.id}
          </option>)}
        </select>
        <button onClick={() => open(item.path)}>打开 ↗</button>
      </div>
      <div className="cc-inset">
        <p>{item.focus?.join(' · ')}</p>
        {item.reason && <blockquote>{item.reason}</blockquote>}
        <div className="cc-order">{item.order.join('  →  ')}</div>
        {item.claims.map((claim, i) => {
          const shared = common.has(claim.text)
          if (changes && shared) return null
          return <details key={i} className={shared ? 'cc-equal' : 'cc-different'}>
            <summary>{claim.text}</summary>
            {claim.reason && <p>{claim.reason}</p>}
            {claim.sources.map((s, j) => <blockquote key={j}>{s.quote}</blockquote>)}
          </details>
        })}
      </div>
    </section>
  return <div className="cc-pane">
    <div className="cc-bar">
      <strong>相同原句 {common.size}</strong>
      <button aria-pressed={changes} onClick={() => setChanges(!changes)}>仅看差异</button>
      <button onClick={() => { setLeft(b.path); setRight(a.path) }}>交换 ↔</button>
    </div>
    <div className="cc-compare">{side(a, b, setLeft)}{side(b, a, setRight)}</div>
  </div>
}

function Resume({ data, adapter, material, trace }: {
  data: WorkbenchData; adapter: CareerUiAdapter; material: Material; trace: (id: string) => void
}) {
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let live = true
    void adapter.readBytes(material.path).then(value => {
      if (live) { setBytes(value); setError(value ? '' : '文件缺失') }
    }).catch(() => { if (live) setError('读取失败') })
    return () => { live = false }
  }, [adapter, material.path, material.updatedAt])
  if (error) return <div className="cc-empty">{error}</div>
  return <ResumePreviewView adapter={adapter} resumeRelPath={material.path} rawBytes={bytes}
    impacts={data.impacts} trace={trace} mapping={material.mapping ?? null} />
}

export function MaterialsView({ data, adapter, selected, setSelected, trace }: {
  data: WorkbenchData; adapter: CareerUiAdapter; selected: string; setSelected: (path: string) => void
  trace: (id: string) => void
}) {
  const [mode, setMode] = useState<'resume' | 'form' | 'compare'>(
    data.materials.find(m => m.path === selected)?.kind ?? 'resume')
  const [query, setQuery] = useState('')
  const items = data.materials.filter(m => m.kind === mode)
  const current = items.find(m => m.path === selected) ?? items[0]
  const shown = items.filter(m => `${m.title} ${m.id}`.toLowerCase().includes(query.toLowerCase()))
  const choose = (path: string) => {
    const item = data.materials.find(m => m.path === path)
    if (item) setMode(item.kind)
    setSelected(path)
  }
  return <div className="cc-pane">
    <div className="cc-bar">
      <button aria-pressed={mode === 'resume'} onClick={() => { setMode('resume'); setQuery('') }}>简历</button>
      <button aria-pressed={mode === 'form'} onClick={() => { setMode('form'); setQuery('') }}>网申</button>
      <button aria-pressed={mode === 'compare'} onClick={() => setMode('compare')}>稿件对照</button>
      {current?.source && <button onClick={() => adapter.openDocument(current.source!)}>选材源稿 ↗</button>}
      {current && <select className="cc-mobile-picker" aria-label="选择材料" value={current.path} onChange={e => choose(e.target.value)}>
        {items.map(m => <option value={m.path} key={m.path}>{m.title} · {m.application || m.id}</option>)}
      </select>}
    </div>
    {mode === 'compare'
      ? <Compare materials={data.materials.filter(m => m.kind === 'resume')} first={selected} open={choose} />
      : current ? <section className="cc-split cc-materials">
        <aside className="cc-index cc-scroll" data-testid="resume-sidebar">
          <input type="search" value={query} placeholder="搜索材料" onChange={e => setQuery(e.target.value)} />
          {[false, true].map(frozen => {
            const list = shown.filter(m => !!m.application === frozen)
            if (!list.length) return null
            return <div key={String(frozen)}>
              <h3>{frozen ? '历史' : '现役'} · {list.length}</h3>
              {list.map(m => <button key={m.path} aria-pressed={current.path === m.path} onClick={() => choose(m.path)}>
                {m.title}<small>{m.application || m.id}</small>
              </button>)}
            </div>
          })}
        </aside>
        {current.kind === 'resume'
          ? <Resume key={current.path} material={current} adapter={adapter} data={data} trace={trace} />
          : <div className="cc-content cc-scroll"><TextDocument path={current.path} adapter={adapter} version={current.updatedAt} /></div>}
      </section> : <div className="cc-empty">暂无材料</div>}
  </div>
}
