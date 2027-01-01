import { useEffect, useState } from 'react'
import type { WorkbenchData } from '../core/workbench.ts'
import type { Material } from '../core/workspace.ts'
import type { CareerUiAdapter } from './adapter.ts'
import { TextDocument } from './KnowledgeView.tsx'
import { ResumePreviewView } from './ResumePreviewView.tsx'
import { journalText, applicationTitle, artifactLabels, materialSubtitle, experienceTitle } from './labels.ts'

const states = { submitted: '实际提交', draft: '当时草稿', read_back: '页面回读', unconfirmed: '待核实', snapshot: '投递时保存' }
const coverage = { complete: '全部字段', partial: '部分字段', unknown: '范围待核' }

export function HistoryView({ data, adapter, initial }: {
  data: WorkbenchData; adapter: CareerUiAdapter; initial: string
}) {
  const [selected, setSelected] = useState(initial)
  const app = data.applications.find(a => a.application_id === selected) ?? data.applications[0]
  if (!app) return <div className="cc-empty">暂无投递</div>
  const base = `career/applications/${app.application_id}`
  const damaged = new Set(data.issues.filter(i => i.code === 'archive_drift').map(i => i.path))
  const artifacts = (app.artifacts ?? []).filter(a => Object.hasOwn(artifactLabels, a.kind))
  const forms = artifacts.filter(a => a.kind === 'web_form' && !damaged.has(`${base}/${a.file}`))
  const ordered = ['pdf', 'resume', 'jd', 'web_form', 'receipt', 'rules'].flatMap(kind => artifacts.filter(a => a.kind === kind))
  return <section className="cc-split">
    <aside className="cc-scroll cc-index">
      {data.applications.map(a => <button key={a.application_id} aria-pressed={app.application_id === a.application_id}
        onClick={() => setSelected(a.application_id)}>
        {applicationTitle(data, a)}<small>{a.applied_at || '日期待核'}</small>
      </button>)}
    </aside>
    <div key={app.application_id} className="cc-scroll cc-content">
      <h2>{applicationTitle(data, app)}</h2>
      <div className="cc-inline">
        <strong>{app.applied_at || '日期待核'}</strong>
        <span>{app.confirmation === 'user' ? '已投递' : '历史投递'}</span>
        {app.cities?.join('、')} {app.channel}
      </div>
      <div className="cc-artifacts">
        {ordered.map(a => {
          const path = `${base}/${a.file}`
          const changed = damaged.has(path)
          return <button className="cc-line" key={a.file} disabled={changed} onClick={() => adapter.openDocument(path)}>
            <strong>{artifactLabels[a.kind as keyof typeof artifactLabels]}</strong>
            <small>{changed ? '附件待核' : states[a.state]}{a.coverage && ` · ${coverage[a.coverage]}`}</small>
            <span>{changed ? '' : '查看 ↗'}</span>
          </button>
        })}
      </div>
      {forms.map(form => <section className="cc-form-preview" key={form.file}>
        <h3>网申字段 · {states[form.state]}</h3>
        <TextDocument path={`${base}/${form.file}`} adapter={adapter} />
        {data.materials.some(m => m.path === `${base}/${form.file}` && m.claims.some(c => c.sources.length)) &&
          <button onClick={() => adapter.openDocument(`${base}/${form.file}`)}>查看字段出处 ↗</button>}
      </section>)}
      <h3>跟进</h3>
      {app.latest_note && <p>{journalText(app.latest_note)}</p>}
      <button className="cc-action" onClick={() => adapter.openDocument(app.outcome_rel_path)}>全部记录 ↗</button>
    </div>
  </section>
}

function Compare({ data, materials, first, open }: { data: WorkbenchData; materials: Material[]; first: string; open: (path: string) => void }) {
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
            {m.title} · {materialSubtitle(data, m)}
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
    impacts={data.impacts} records={data.records} trace={trace} mapping={material.mapping ?? null} />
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

      {current && <select className="cc-mobile-picker" aria-label="选择材料" value={current.path} onChange={e => choose(e.target.value)}>
        {items.map(m => <option value={m.path} key={m.path}>{m.title} · {materialSubtitle(data, m)}</option>)}
      </select>}
    </div>
    {mode === 'compare'
      ? <Compare data={data} materials={data.materials.filter(m => m.kind === 'resume')} first={selected} open={choose} />
      : current ? <section className="cc-split cc-materials">
        <aside className="cc-index cc-scroll" data-testid="resume-sidebar">
          <input type="search" value={query} placeholder="搜索材料" onChange={e => setQuery(e.target.value)} />
          {[false, true].map(frozen => {
            const list = shown.filter(m => !!m.application === frozen)
            if (!list.length) return null
            return <div key={String(frozen)}>
              <h3>{frozen ? '历史投递' : '当前材料'} · {list.length}</h3>
              {list.map(m => <button key={m.path} aria-pressed={current.path === m.path} onClick={() => choose(m.path)}>
                {m.title}<small>{materialSubtitle(data, m)}</small>
              </button>)}
            </div>
          })}
        </aside>
        {current.kind === 'resume'
          ? <Resume key={current.path} material={current} adapter={adapter} data={data} trace={trace} />
          : <div className="cc-content cc-scroll"><TextDocument path={current.path} adapter={adapter} version={current.updatedAt} />
            {current.claims.some(c => c.sources.length) && <section className="cc-form-preview">
              <h3>字段出处</h3>
              {current.claims.filter(c => c.sources.length).map((claim, i) => <details key={i}>
                <summary>{claim.text}</summary>
                {claim.sources.map((source, j) => <blockquote key={j}>{source.quote}
                  <button onClick={() => adapter.openDocument(`career/experiences/${source.id}.md`)}>{experienceTitle(data, source.id)}{current.application ? "（当前经历）" : ""} ↗</button>
                </blockquote>)}
              </details>)}
            </section>}
          </div>}
      </section> : <div className="cc-empty">暂无材料</div>}
  </div>
}
