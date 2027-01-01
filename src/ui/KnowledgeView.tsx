import { useEffect, useState } from 'react'
import { parse } from 'yaml'
import { JD_LABELS, readDescription } from '../core/dossier.ts'
import type { Knowledge } from '../core/knowledge.ts'
import type { WorkbenchData } from '../core/workbench.ts'
import type { CareerUiAdapter } from './adapter.ts'
import { journalText, documentTitle, experienceTitle, jobTitle, materialSubtitle, recordText } from './labels.ts'
import { MarkdownReader } from './MarkdownReader.tsx'

const typeLabels = {
  fact: '事实', preference: '偏好', constraint: '约束', expression: '表达', decision: '决策', assessment: '判断',
}
const actors = { user: '本人', agent: 'Agent', third_party: '第三方', record: '记录' }
const states = { proposed: '待确认', confirmed: '已确认', disputed: '有争议', retracted: '已撤回' }
const scopeLabels = {
  internship: '实习', full_time: '正式工作', discover_jobs: '岗位发现', tailor_resume: '简历',
  fill_form: '网申', interview: '面试', explore: '探索',
}

const profileLabels: Record<string, string> = {
  name: '姓名', school: '学校', degree: '学历', graduation_year: '毕业年份',
  location_preferences: '意向城市', email: '邮箱', phone: '电话', constraints: '求职约束',
  english_name: '英文名', area: '专业方向', graduation_date: '毕业日期', url: '链接',
  profiles: '个人主页', username: '用户名',
}

function Profile({ text }: { text: string }) {
  try {
    const profile = parse(text)
    if (!profile || typeof profile !== 'object' || Array.isArray(profile)) return <p>个人资料待核</p>
    const value = (field: unknown): React.ReactNode => Array.isArray(field)
      ? <ul>{field.map((item, i) => <li key={i}>{value(item)}</li>)}</ul>
      : field && typeof field === 'object'
        ? <dl>{Object.entries(field).map(([key, item]) => <div key={key}><dt>{profileLabels[key] || key.replaceAll('_', ' ')}</dt><dd>{value(item)}</dd></div>)}</dl>
        : String(field ?? '')
    const { schema_version, ...fields } = profile
    return value(fields)
  } catch { return <p>个人资料待核</p> }
}

export function TextDocument({ path, adapter, version, archivedJd }: { path: string; adapter: CareerUiAdapter; version?: number; archivedJd?: boolean }) {
  const [text, setText] = useState('')
  useEffect(() => {
    let live = true
    setText('')
    void adapter.readText(path).then(value => {
      if (live) setText(value ?? '文件缺失')
    }).catch(() => { if (live) setText('读取失败') })
    return () => { live = false }
  }, [path, adapter, version])
  if (!text) return null
  if (path === 'career/profile.yml') return <Profile text={text} />
  if (archivedJd) {
    const description = readDescription(text)
    if (description.text || description.rules) return <>
      <h2>{JD_LABELS[description.kind]}</h2>
      {description.date && <small>{description.date}</small>}
      <MarkdownReader content={description.text} />
      {description.rules && <><h3>当批规则与门槛</h3><MarkdownReader content={description.rules} /></>}
    </>
  }
  // The legacy outcome header duplicates manifest metadata. Show the journal itself.
  const outcome = path.endsWith('/outcome.md')
  const journal = outcome ? text.match(/^## 跟进与反馈日志\s*$/m) : null
  const body = outcome
    ? journalText(journal ? text.slice(journal.index! + journal[0].length) : text).trim() || '暂无跟进记录'
    : text
  if (/\.(?:ya?ml|json|csv)$/i.test(path)) return <p>结构化原件可下载。</p>
  return path.endsWith('.md')
    ? <MarkdownReader content={body.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replaceAll('<!-- end:jd -->', '')} />
    : <pre className="cc-code">{text}</pre>
}

function Entry({ entry, data, open }: {
  entry: Knowledge; data: WorkbenchData; open: (path: string) => void
}) {
  const key = `${entry.id}@${entry.revision}`
  const linked = data.materials.filter(m => m.claims.some(c => [...(c.supports ?? []), c.expression]
    .some(p => p?.id === entry.id && p.revision === entry.revision)))
  const scope = entry.scope
  const current = data.current.includes(key)
  return <article className="cc-record">
    <div className="cc-inline">
      <strong>{typeLabels[entry.kind]}</strong>
      <small>{actors[entry.author]} · {current ? states[entry.status] : '历史'}</small>
      {scope?.job && <small>{jobTitle(data, scope.job) || '岗位待关联'}</small>}
      {scope?.employment && <small>{scopeLabels[scope.employment]}</small>}
      {scope?.task && <small>{scopeLabels[scope.task]}</small>}
      {(entry.valid_from || entry.valid_until) && <small>{entry.valid_from || '…'} — {entry.valid_until || '…'}</small>}
    </div>
    <p>{entry.text}</p>
    {entry.reason && <p>{entry.reason}</p>}
    {entry.limits?.map(limit => <div className="cc-warn" key={limit}>{limit}</div>)}
    <details>
      <summary>来源与引用 · {linked.length}</summary>
      <small>{entry.recorded_at.slice(0, 10)}</small>
      {entry.origin && (entry.origin.startsWith('career/') ?
        <button onClick={() => open(entry.origin!.split('#')[0])}>{documentTitle(data, entry.origin.split('#')[0])} ↗</button> :
        <p>{entry.origin}</p>)}
      {entry.sources?.map((s, i) => <blockquote key={i}>{s.quote}
        <button onClick={() => open(`career/experiences/${s.id}.md`)}>{experienceTitle(data, s.id)} ↗</button></blockquote>)}
      {entry.supports?.map(pin => {
        return <blockquote key={pin.id}>{recordText(data, pin.id, pin.revision)}</blockquote>
      })}
      {linked.map(m => <button className="cc-line" key={m.path} onClick={() => open(m.path)}>
        <span>{m.title}</span><small>{materialSubtitle(data, m)}</small>
      </button>)}
    </details>
  </article>
}

const groups = ['完整经历', '事实与证据', '判断', '认可表达', '使用历史', '修订'] as const
type Group = typeof groups[number]

export function KnowledgeView({ data, adapter, initial, trace }: {
  data: WorkbenchData; adapter: CareerUiAdapter; initial: string; trace: (id: string) => void
}) {
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState(initial || data.experiences[0]?.id || '')
  const [tab, setTab] = useState<Group>(data.experiences.some(e => e.id === selected) ? '完整经历' : '判断')
  const selectedDoc = data.experiences.find(e => e.id === selected)
  const query = filter.trim().toLowerCase()
  const found = data.experiences.filter(e => [e.id, e.title, ...e.tags,
    ...data.records.filter(r => r.sources?.some(s => s.id === e.id)).map(r => r.text)].join(' ').toLowerCase().includes(query))
  const records = [...data.records].reverse().filter(r => !selectedDoc ||
    r.sources?.some(s => s.id === selectedDoc.id) || r.supports?.some(pin =>
      data.records.find(ref => ref.id === pin.id && ref.revision === pin.revision)?.sources?.some(s => s.id === selectedDoc.id)))
  const history = data.materials.filter(m => m.claims.some(c => c.sources.some(s => s.id === selected)))
  const current = records.filter(r => data.current.includes(`${r.id}@${r.revision}`))
  const list = tab === '修订' ? records : current.filter(r => tab === '事实与证据' ? r.kind === 'fact' :
    tab === '认可表达' ? r.kind === 'expression' && r.status === 'confirmed' : !['fact', 'expression'].includes(r.kind))
  const keys = new Set(data.materials.flatMap(m => m.claims.flatMap(c => c.sources.map(s => s.id))))
  return <section className="cc-split">
    <aside className="cc-index cc-scroll">
      <input type="search" placeholder="搜索经历或参考文件名" aria-label="搜索经历或参考文件名" value={filter} onChange={e => setFilter(e.target.value)} />
      <button aria-pressed={!selectedDoc} onClick={() => { setSelected(''); setTab('判断') }}>个人判断与约束</button>
      {found.map(e => <button key={e.id} aria-pressed={selected === e.id}
        onClick={() => { setSelected(e.id); setTab('完整经历') }}>
        {e.title}
        {keys.has(e.id) && <small>{data.materials.filter(m => m.claims.some(c => c.sources.some(s => s.id === e.id))).length} 份材料</small>}
      </button>)}
      {!!data.references.length && <details open={!!query}>
        <summary>参考原件</summary>
        {data.references.filter(path => path.toLowerCase().includes(query)).map(path =>
          <button key={path} onClick={() => adapter.openDocument(path)}>{path.split('/').at(-1)} ↗</button>)}
      </details>}
    </aside>
    <div className="cc-pane">
      <div className="cc-bar">
        {groups.filter(g => selectedDoc || !['完整经历', '使用历史'].includes(g)).map(g =>
          <button key={g} aria-pressed={g === tab} onClick={() => setTab(g)}>{g}</button>)}
        {selectedDoc && keys.has(selected) && <button className="cc-action" onClick={() => trace(selected)}>引文追踪 →</button>}
      </div>
      <div className="cc-scroll cc-content" key={selected + tab}>
        {selectedDoc && tab === '完整经历' ? <TextDocument adapter={adapter} path={selectedDoc.path} /> :
          tab === '使用历史' ? <>
            <h2>{selectedDoc?.title}</h2>
            {history.map(m => <details key={m.path}>
              <summary>{m.title} · {materialSubtitle(data, m)}</summary>
              {m.claims.filter(c => c.sources.some(s => s.id === selected)).map((c, i) => <p key={i}>{c.text}</p>)}
              <button onClick={() => adapter.openDocument(m.path)}>打开材料 ↗</button>
            </details>)}
            {!history.length && <div className="cc-empty">无引用</div>}
          </> : <>
            <h2>{selectedDoc?.title ?? '个人判断与约束'}</h2>
            {list.map(entry => <Entry key={`${entry.id}@${entry.revision}`} entry={entry} data={data} open={adapter.openDocument} />)}
            {!list.length && <div className="cc-empty">暂无记录</div>}
            {!selectedDoc && <div className="cc-inline">
              {data.originals.prior_search_scope && <small>此前的求职范围：{data.originals.prior_search_scope.text}</small>}
              {data.originals.preferences && <button onClick={() => adapter.openDocument(data.originals.preferences!)}>偏好原文 ↗</button>}
              {data.originals.profile && <button onClick={() => adapter.openDocument(data.originals.profile!)}>个人资料 ↗</button>}
            </div>}
          </>}
      </div>
    </div>
  </section>
}
