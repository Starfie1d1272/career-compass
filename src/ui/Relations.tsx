import { useMemo, useState } from 'react'
import type { ResolvedEvidenceClaim } from '../core/evidence.ts'
import type { WorkbenchData } from '../core/workbench.ts'
import type { Material } from '../core/workspace.ts'

interface Node { key: string; label: string; sub?: string }
interface Link {
  source: string
  sentence: string
  material: Material
  claim: ResolvedEvidenceClaim
}

function network(data: WorkbenchData, materials: Material[], source: string) {
  const sources = new Map<string, Node>()
  const sentences = new Map<string, Node>()
  const drafts = new Map<string, Node>()
  const links: Link[] = []
  const titles = new Map(data.experiences.map(e => [e.id, e.title]))
  for (const material of materials) {
    for (const claim of material.claims) {
      const seen = new Set<string>()
      for (const ref of claim.sources) {
        if (source && ref.id !== source) continue
        const key = source ? 'quote:' + ref.quote : ref.id
        if (seen.has(key)) continue
        seen.add(key)
        const sentence = 'sentence:' + claim.text
        sources.set(key, { key, label: source ? ref.quote : titles.get(ref.id) ?? ref.id })
        if (source) sentences.set(sentence, { key: sentence, label: claim.text })
        drafts.set(material.path, { key: material.path, label: material.title, sub: material.application || material.id })
        links.push({ source: key, sentence, material, claim })
      }
    }
  }
  for (const node of [...sources.values(), ...sentences.values()]) {
    const paths = links.filter(link => link.source === node.key || link.sentence === node.key).map(link => link.material.path)
    node.sub = `${new Set(paths).size} 份`
  }
  return { sources: [...sources.values()], sentences: [...sentences.values()], drafts: [...drafts.values()], links }
}

function connected(link: Link, key: string) {
  return link.source === key || link.sentence === key || link.material.path === key
}

function Network({ sources, sentences, drafts, links, selected, pick }: ReturnType<typeof network> & {
  selected: string; pick: (key: string) => void
}) {
  const [hover, setHover] = useState('')
  const focus = hover || selected
  const height = Math.max(320, Math.max(sources.length, sentences.length, drafts.length) * 42)
  const lit = new Set(links.filter(link => connected(link, focus))
    .flatMap(link => [link.source, link.sentence, link.material.path]))
  const column = (nodes: Node[]) => <div className="cc-nodes">
    {nodes.map(node => <button key={node.key} aria-pressed={node.key === selected}
      className={lit.has(node.key) ? 'cc-near' : ''} title={node.label}
      onMouseEnter={() => setHover(node.key)} onMouseLeave={() => setHover('')}
      onFocus={() => setHover(node.key)} onBlur={() => setHover('')} onClick={() => { pick(node.key); setHover('') }}>
      <span>{node.label}</span><small>{node.sub}</small>
    </button>)}
  </div>
  function curves(left: Node[], right: Node[]) {
    const positions = (nodes: Node[]) => new Map(nodes.map((n, i) => [n.key, height * (i + 0.5) / nodes.length]))
    const from = positions(left)
    const to = positions(right)
    const edges = new Map<string, { d: string; count: number; active: boolean }>()
    for (const link of links) {
      const start = from.get(left === sources ? link.source : link.sentence)!
      const end = to.get(right === drafts ? link.material.path : link.sentence)!
      const d = `M0 ${start} C46 ${start} 54 ${end} 100 ${end}`
      const edge = edges.get(d) ?? { d, count: 0, active: false }
      edge.count++
      edge.active ||= connected(link, focus)
      edges.set(d, edge)
    }
    return <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
      {[...edges.values()].sort((a, b) => Number(a.active) - Number(b.active)).map(({ d, active, count }) =>
        <path key={d} d={d} className={active ? 'cc-lit' : ''} fill="none"
          strokeWidth={active ? 1.5 + Math.min(3, Math.sqrt(count) / 1.5) : 1} vectorEffect="non-scaling-stroke" />)}
    </svg>
  }
  return <div className={sentences.length ? 'cc-network cc-trace' : 'cc-network'} style={{ height }}>
    {column(sources)}
    {sentences.length ? <>{curves(sources, sentences)}{column(sentences)}{curves(sentences, drafts)}</> : curves(sources, drafts)}
    {column(drafts)}
  </div>
}

export function Relations({ data, initial, open, read }: {
  data: WorkbenchData; initial: string; open: (path: string) => void; read: (id: string) => void
}) {
  const [source, setSource] = useState(initial)
  const [focus, setFocus] = useState('')
  const [history, setHistory] = useState(false)
  const [filter, setFilter] = useState('')
  const graph = useMemo(() => network(data, data.materials.filter(m => !!m.application === history &&
    `${m.title} ${m.id}`.toLowerCase().includes(filter.toLowerCase())), source), [data, history, filter, source])
  const { sources, sentences, drafts, links } = graph
  const selected = links.some(link => connected(link, focus)) ? focus : (source ? sources[0] : drafts[0])?.key ?? ''
  const draft = drafts.find(m => m.key === selected)
  const doc = data.experiences.find(e => e.id === (source || selected))
  const related = links.filter(link => connected(link, selected))
  const groups = Object.groupBy(related, link => draft ? link.source : link.material.path)
  const detail = source && [...sources, ...sentences].find(n => n.key === selected)?.label
  const count = new Set(links.map(link => JSON.stringify([link.source, link.material.path]))).size
  function trace(id: string) { setFocus(''); setSource(id) }
  return <section className="cc-pane">
    <div className="cc-bar">
      <button aria-pressed={!source} onClick={() => trace('')}>关系总览</button>
      <select aria-label="追踪引文" value={source} onChange={e => trace(e.target.value)}>
        <option value="">引文追踪</option>
        {data.experiences.map(e => <option value={e.id} key={e.id}>{e.title}</option>)}
      </select>
      <button aria-pressed={history} onClick={() => setHistory(!history)}>历史投递</button>
      <input type="search" placeholder="筛选材料" aria-label="筛选材料" value={filter} onChange={e => setFilter(e.target.value)} />
      <span className="cc-count">{count} 组关联</span>
    </div>
    {links.length ? <div className="cc-graph-grid">
      <div className="cc-scroll cc-net-stage">
        <div className="cc-net-labels">
          <strong>{source ? '摘录' : '经历'} · {sources.length}</strong>
          {!!source && <strong>原句 · {sentences.length}</strong>}
          <strong>{history ? '归档' : '现役稿'} · {drafts.length}</strong>
        </div>
        <Network {...graph} selected={selected} pick={setFocus} />
      </div>
      <aside key={selected} className="cc-scroll cc-graph-detail">
        <h2>{draft?.label || doc?.title || selected}</h2>
        <div className="cc-inline">
          {draft && <button onClick={() => open(draft.key)}>打开材料 ↗</button>}
          {doc && <button onClick={() => read(doc.id)}>完整经历 ↗</button>}
          {!draft && !source && <button onClick={() => trace(selected)}>追踪引文 →</button>}
        </div>
        {detail && <blockquote>{detail}</blockquote>}
        {Object.entries(groups).map(([key, group]) => {
          const material = group![0].material
          const label = draft ? sources.find(n => n.key === key)?.label : material.title
          const claims = [...new Set(group!.map(item => item.claim))]
          return <details key={key} open={Object.keys(groups).length < 3 || !!detail}>
            <summary>{label ?? key} <small>· {claims.length}</small></summary>
            {claims.map((claim, index) => <div className="cc-citation" key={index}>
              {claim.text !== detail && claim.text}
              {claim.expression && <small>{claim.expression.id} · r{claim.expression.revision}</small>}
              {claim.supports?.map(pin => {
                const fact = data.records.find(r => r.id === pin.id && r.revision === pin.revision)
                return <small key={pin.id}>{pin.id} · r{pin.revision} {fact?.text}</small>
              })}
              {claim.reason && <small>{claim.reason}</small>}
            </div>)}
            <div className="cc-inline">
              {!draft && <button onClick={() => open(material.path)}>打开材料 ↗</button>}
              {draft && !source && <button onClick={() => trace(key)}>追踪引文 →</button>}
            </div>
          </details>
        })}
      </aside>
    </div> : <div className="cc-empty">无关联</div>}
  </section>
}
