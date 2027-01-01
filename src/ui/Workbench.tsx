import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { WorkbenchData } from '../core/workbench.ts'
import type { CareerUiAdapter } from './adapter.ts'
import { JobsBoard } from './JobsBoard.tsx'
import { KnowledgeView, TextDocument } from './KnowledgeView.tsx'
import { HistoryView, MaterialsView } from './MaterialsView.tsx'
import { Relations } from './Relations.tsx'
import { Today } from './Today.tsx'
import { resolveResumeSelection } from './routes.ts'
import { documentTitle } from './labels.ts'

const tabs = { today: '今日', jobs: '岗位', knowledge: '知识库', graph: '图谱', resume: '材料', history: '投递' }
type Tab = keyof typeof tabs
type Route = { tab: Tab; id: string }

function initialRoute(web: boolean): Route {
  if (!web) return { tab: 'jobs', id: '' }
  const query = new URLSearchParams(window.location.search)
  const tab = query.get('tab') ?? ''
  if (query.get('resume')) return { tab: 'resume', id: query.get('resume')! }
  return { tab: Object.hasOwn(tabs, tab) ? tab as Tab : 'today', id: query.get('id') ?? '' }
}

function Reader({ adapter, path, title, close, version, archivedJd }: {
  adapter: CareerUiAdapter; path: string; title: string; close: () => void; version: number; archivedJd: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const binary = path.match(/\.(pdf|png|jpe?g|webp)$/i)?.[1].toLowerCase()
  const name = path.split('/').at(-1)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    if (!binary) return
    let live = true
    let blob = ''
    void adapter.readBytes(path).then(bytes => {
      if (!live) return
      if (!bytes) { setError('附件缺失'); return }
      const type = binary === 'pdf' ? 'application/pdf' : `image/${binary === 'jpg' ? 'jpeg' : binary}`
      blob = URL.createObjectURL(new Blob([Uint8Array.from(bytes)], { type }))
      setUrl(blob)
    }).catch(() => { if (live) setError('读取失败') })
    return () => { live = false; if (blob) URL.revokeObjectURL(blob) }
  }, [adapter, binary, path])
  return <dialog ref={dialog} className="cc-reader" onCancel={close} data-testid="dossier-reader-modal"
    onClick={event => { if (event.target === dialog.current) close() }} aria-label={title}>
    <div className="cc-bar">
      <strong>{title}</strong>
      {url && <a href={url} download={name}>下载</a>}
      {!binary && <button onClick={async () => {
        try {
          const bytes = await adapter.readBytes(path)
          if (!bytes) { setError('原件暂不可用'); return }
          const objectUrl = URL.createObjectURL(new Blob([Uint8Array.from(bytes)]))
          const link = document.createElement('a')
          link.href = objectUrl
          link.download = name || 'document'
          link.click()
          setTimeout(() => URL.revokeObjectURL(objectUrl), 0)
        } catch { setError('下载失败') }
      }}>下载原件</button>}
      <button className="cc-end" onClick={close}>关闭</button>
    </div>
    {binary ? <>
      {error}
      {url && (binary === 'pdf' ? <iframe title={title} src={url} /> : <img alt={title} src={url} />)}
    </> : <div className="cc-scroll cc-content">{error && <p role="alert">{error}</p>}<TextDocument adapter={adapter} path={path} version={version} archivedJd={archivedJd} /></div>}
  </dialog>
}

export function Workbench({ adapter, picker }: { adapter: CareerUiAdapter; picker?: ReactNode }) {
  const web = adapter.mode === 'web'
  const [route, setRoute] = useState(() => initialRoute(web))
  const [data, setData] = useState<WorkbenchData>()
  const [error, setError] = useState('')
  const [reader, setReader] = useState('')
  const seq = useRef(0)
  const refresh = useCallback(async () => {
    const version = ++seq.current
    try {
      const result = await adapter.loadWorkspace!()
      if (version === seq.current) {
        setData(result)
        setError('')
      }
    } catch (e) {
      if (version === seq.current) setError(String(e))
    }
  }, [adapter])
  useEffect(() => {
    void refresh()
    const paths = web ? ['career'] : ['career/jobs/jobs.csv', 'career/knowledge.yml', 'career/resumes',
      'career/experiences', 'career/materials', 'career/applications', 'career/forms',
      'career/profile.yml', 'career/preferences.md', 'career/reference', 'career/references', 'career/campus-knowledge']
    const stops = paths.map(path => adapter.watchPath(path, () => { void refresh() }))
    return () => { seq.current++; stops.forEach(stop => stop()) }
  }, [adapter, web, refresh])

  useEffect(() => {
    if (!web) return
    const url = new URL(window.location.href)
    for (const key of ['tab', 'resume', 'id']) url.searchParams.delete(key)
    if (route.tab === 'resume' && route.id) url.searchParams.set('resume', route.id)
    else {
      url.searchParams.set('tab', route.tab)
      if (route.id) url.searchParams.set('id', route.id)
    }
    window.history.replaceState(null, '', url)
  }, [route, web])

  const navigate = useCallback((tab: Tab, id = '') => {
    setReader('')
    setRoute({ tab, id })
  }, [])
  const view = useMemo<CareerUiAdapter>(() => ({
    ...adapter,
    openDocument(path) {
      const material = data?.materials.find(m => m.path === path || m.mapping === path || m.source === path)
      if (material) navigate('resume', material.path)
      else if (path === 'career/knowledge.yml') navigate('knowledge', 'personal')
      else if (path === 'career/jobs/jobs.csv') navigate('jobs')
      else setReader(path)
    },
  }), [adapter, data, navigate])
  const trace = (id: string) => navigate('graph', id)
  const pending = data?.impacts.filter(i => ['review', 'rewrite'].includes(i.state)).length
  const selected = data && route.id && !data.materials.some(m => m.path === route.id)
    ? resolveResumeSelection(route.id, data.resumeItems) : route.id
  return <div className="cc-shell">
    <header className="cc-header">
      <div className="cc-brand"><i aria-hidden="true" />Career Compass</div>
      <nav>
        {(Object.keys(tabs) as Tab[]).map(key => <button key={key} aria-current={route.tab === key ? 'page' : undefined}
          onClick={() => navigate(key)}>
          {tabs[key]}{key === 'today' && !!pending && <sup>{pending}</sup>}
        </button>)}
      </nav>
      {picker}
      <button onClick={() => void refresh()}>刷新</button>
    </header>
    {error && <div role="alert" className="cc-warn">{error}</div>}
    <main>
      {data && <>
        {route.tab === 'today' && (data.jobs.length || data.materials.length || data.experiences.length
          ? <Today adapter={view} data={data} refresh={refresh} openJob={id => navigate('jobs', id)}
            openApp={id => navigate('history', id)} /> : <JobsBoard adapter={view} data={data} refresh={refresh} />)}
        {route.tab === 'jobs' && <JobsBoard adapter={view} data={data} refresh={refresh} initialJob={route.id} />}
        {route.tab === 'knowledge' && <KnowledgeView data={data} adapter={view} initial={route.id} trace={trace} />}
        {route.tab === 'graph' && <Relations data={data} initial={route.id}
          open={view.openDocument} read={id => navigate('knowledge', id)} />}
        {route.tab === 'resume' && <MaterialsView data={data} adapter={view} selected={selected}
          setSelected={id => navigate('resume', id)} trace={trace} />}
        {route.tab === 'history' && <HistoryView data={data} adapter={view} initial={route.id} />}
      </>}
    </main>
    {reader && <Reader key={reader} path={reader} title={data ? documentTitle(data, reader) : '原件'}
      archivedJd={!!data?.applications.some(a => a.artifacts?.some(file => file.kind === 'jd' &&
        reader === `career/applications/${a.application_id}/${file.file}`))} adapter={view} close={() => setReader('')} version={seq.current} />}
  </div>
}
