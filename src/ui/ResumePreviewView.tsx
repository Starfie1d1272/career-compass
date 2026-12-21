import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  applyLayoutPreset,
  buildStandalonePrintHtml,
  compileResumeDocument,
  LAYOUT_PRESET_ITEMS,
  parseResumeYaml,
  ResumeRenderer,
  type EvidenceStatus,
  type LayoutPresetId,
  type PaginationMetrics,
} from '../resume/index.ts'
import type { EvidenceFile } from '../core/evidence.ts'
import type { CareerUiAdapter } from './adapter.ts'
import { sha256HexClient } from './sha256.ts'

export interface ResumePreviewViewProps {
  readonly resumeRelPath: string
  readonly rawBytes: Uint8Array | null
  readonly adapter: CareerUiAdapter
}

export function isArchivedResumePath(pathOrAddress: string): boolean {
  return /\/applications\/[^/]+\/resume\.ya?ml$/i.test(pathOrAddress.replaceAll('\\', '/'))
}

/**
 * Derive sibling evidence relative path from a workspace `.resume.yml` or archived `resume.yml` path.
 */
export function deriveEvidenceRelPath(resumePath: string): string | null {
  const normalized = resumePath.replaceAll('\\', '/')
  if (normalized.endsWith('.resume.yml')) {
    return `${normalized.slice(0, -'.resume.yml'.length)}.evidence.json`
  }
  if (normalized.endsWith('.resume.yaml')) {
    return `${normalized.slice(0, -'.resume.yaml'.length)}.evidence.json`
  }
  if (normalized.endsWith('/resume.yml') || normalized.endsWith('/resume.yaml')) {
    const slash = normalized.lastIndexOf('/')
    return `${normalized.slice(0, slash)}/evidence.json`
  }
  return null
}

function extractExperienceTitle(markdown: string | null | undefined, fallbackId: string): string {
  if (markdown) {
    const fmMatch = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (fmMatch) {
      const titleMatch = fmMatch[1].match(/^\s*title\s*:\s*(.+?)\s*$/m)
      if (titleMatch) {
        let title = titleMatch[1].trim()
        if (
          (title.startsWith('"') && title.endsWith('"')) ||
          (title.startsWith("'") && title.endsWith("'"))
        ) {
          title = title.slice(1, -1).trim()
        }
        if (title) return title
      }
    }
  }
  return `${fallbackId}.md`
}

function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

function triggerIsolatedPrint(html: string): boolean {
  if (typeof document === 'undefined') return false
  try {
    const iframe = document.createElement('iframe')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = '0'
    iframe.setAttribute('aria-hidden', 'true')
    document.body.appendChild(iframe)
    const win = iframe.contentWindow
    if (!win) {
      iframe.remove()
      return false
    }
    win.document.open()
    win.document.write(html)
    win.document.close()
    win.focus()
    win.print()
    setTimeout(() => iframe.remove(), 1500)
    return true
  } catch {
    return false
  }
}

function downloadHtmlFile(html: string, filename: string): void {
  if (typeof document === 'undefined') return
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export function ResumePreviewView({
  resumeRelPath,
  rawBytes,
  adapter,
}: ResumePreviewViewProps): ReactNode {
  const isArchived = useMemo(() => isArchivedResumePath(resumeRelPath), [resumeRelPath])
  const evidenceRelPath = useMemo(() => deriveEvidenceRelPath(resumeRelPath), [resumeRelPath])

  const [yamlHash, setYamlHash] = useState<string | null>(null)
  const [evidenceRaw, setEvidenceRaw] = useState<string | null>(null)
  const [expCache, setExpCache] = useState<Record<string, string | null>>({})
  const [activePointer, setActivePointer] = useState<string | null>(null)
  const [activeText, setActiveText] = useState<string>('')
  const [printNotice, setPrintNotice] = useState<string | null>(null)
  const [layoutPreset, setLayoutPreset] = useState<LayoutPresetId>('balanced')
  const [paginationMetrics, setPaginationMetrics] = useState<PaginationMetrics | null>(null)

  const layoutOptions = useMemo(() => applyLayoutPreset(layoutPreset), [layoutPreset])

  const rawYaml = useMemo(() => {
    if (!rawBytes) return ''
    return new TextDecoder('utf-8').decode(rawBytes)
  }, [rawBytes])

  useEffect(() => {
    let cancelled = false
    if (!rawBytes || rawBytes.byteLength === 0) {
      setYamlHash(null)
      return
    }
    void sha256HexClient(rawBytes).then((hex) => {
      if (!cancelled) setYamlHash(hex)
    })
    return () => {
      cancelled = true
    }
  }, [rawBytes])

  useEffect(() => {
    if (!evidenceRelPath) {
      setEvidenceRaw(null)
      return
    }
    let cancelled = false
    const loadEvidence = async () => {
      const bytes = await adapter.readBytes(evidenceRelPath)
      if (!cancelled) {
        setEvidenceRaw(bytes ? new TextDecoder('utf-8').decode(bytes) : null)
      }
    }
    void loadEvidence()
    const dispose = adapter.watchPath(evidenceRelPath, () => {
      void loadEvidence()
    })
    return () => {
      cancelled = true
      dispose()
    }
  }, [adapter, evidenceRelPath])

  const parsed = useMemo(() => {
    if (!rawBytes) return null
    return parseResumeYaml(rawYaml)
  }, [rawBytes, rawYaml])

  const model = useMemo(() => {
    if (!parsed || !parsed.ok) return null
    return compileResumeDocument(parsed.document)
  }, [parsed])

  const evidenceState = useMemo(() => {
    if (!evidenceRaw) {
      return { status: 'absent' as const, file: null as EvidenceFile | null }
    }
    try {
      const file = JSON.parse(evidenceRaw) as EvidenceFile
      if (!file || typeof file !== 'object' || !file.resume_sha256) {
        return { status: 'invalid' as const, file: null }
      }
      if (yamlHash && file.resume_sha256 !== yamlHash) {
        return { status: 'stale' as const, file: null }
      }
      return { status: 'valid' as const, file }
    } catch {
      return { status: 'invalid' as const, file: null }
    }
  }, [evidenceRaw, yamlHash])

  // Load referenced experience markdown so frontmatter titles resolve in both modes;
  // drift warnings are still restricted to live drafts below (never archived snapshots).
  useEffect(() => {
    if (evidenceState.status !== 'valid' || !evidenceState.file) return
    const sourceIds = new Set<string>()
    for (const claim of evidenceState.file.claims ?? []) {
      for (const src of claim.sources ?? []) {
        if (src.id) sourceIds.add(src.id)
      }
    }
    const missingIds = [...sourceIds].filter((id) => !(id in expCache))
    if (missingIds.length === 0) return

    let cancelled = false
    void Promise.all(
      missingIds.map(async (id) => {
        const text = await adapter.readText(`career/experiences/${id}.md`)
        return [id, text] as const
      }),
    ).then((entries) => {
      if (cancelled) return
      setExpCache((prev) => {
        const next = { ...prev }
        for (const [id, text] of entries) next[id] = text
        return next
      })
    })
    return () => {
      cancelled = true
    }
  }, [adapter, evidenceState, expCache, isArchived])

  const { pointerStatus, driftedPointers } = useMemo(() => {
    const map = new Map<string, EvidenceStatus>()
    const drifted = new Map<string, string>()
    if (evidenceState.status !== 'valid' || !evidenceState.file) {
      return { pointerStatus: map, driftedPointers: drifted }
    }
    for (const claim of evidenceState.file.claims ?? []) {
      if (!claim.pointer) continue
      const sources = Array.isArray(claim.sources) ? claim.sources : []
      if (!claim.verified || sources.length === 0 || sources.some((s) => !(s.quote ?? '').trim())) {
        map.set(claim.pointer, 'needs_review')
        continue
      }
      if (!isArchived) {
        let driftReason: string | null = null
        for (const src of sources) {
          if (!(src.id in expCache)) continue
          const expText = expCache[src.id]
          const expLabel = extractExperienceTitle(expText, src.id)
          if (expText === null) {
            driftReason = `经历源文件「${expLabel}」已缺失，请重新核验。`
            break
          }
          if (!normalizeWhitespace(expText).includes(normalizeWhitespace(src.quote))) {
            driftReason = `原经历摘录已变化（${expLabel}），请重新核验。`
            break
          }
        }
        if (driftReason) {
          map.set(claim.pointer, 'needs_review')
          drifted.set(claim.pointer, driftReason)
          continue
        }
      }
      map.set(claim.pointer, 'verified')
    }
    return { pointerStatus: map, driftedPointers: drifted }
  }, [evidenceState, expCache, isArchived])

  const selectedClaim = useMemo(() => {
    if (!activePointer || evidenceState.status !== 'valid' || !evidenceState.file) return null
    return evidenceState.file.claims.find((c) => c.pointer === activePointer) ?? null
  }, [activePointer, evidenceState])

  if (!rawBytes) {
    return <div className="dsh-career-root dsh-career-muted">等待读取简历 YAML 字节…</div>
  }

  if (!parsed || !parsed.ok || !model) {
    return (
      <div className="dsh-career-root dsh-career-error-panel" data-testid="resume-parse-error">
        <div className="dsh-career-error-title">简历 YAML 解析或校验失败（已隐藏旧预览）</div>
        <ul className="dsh-career-issue-list">
          {(parsed && !parsed.ok ? parsed.issues : [{ path: '/', message: '未知错误' }]).map(
            (issue, i) => (
              <li key={i}>
                <code>{issue.path}</code>
                {issue.line ? <span>（第 {issue.line} 行）</span> : null}：{issue.message}
              </li>
            ),
          )}
        </ul>
      </div>
    )
  }

  const driftMessage = activePointer ? driftedPointers.get(activePointer) : undefined

  const handlePrint = () => {
    const html = buildStandalonePrintHtml(model, layoutOptions)
    const ok = triggerIsolatedPrint(html)
    setPrintNotice(ok ? '已调起隔离打印视图（不含宿主界面与证据标记）。' : '无法调起打印，请使用“导出 HTML”。')
  }

  const handleExportHtml = () => {
    const html = buildStandalonePrintHtml(model, layoutOptions)
    const safeName = (model.documentTitle || model.header.name || 'resume').replace(/[^\p{L}\p{N}_-]+/gu, '-')
    downloadHtmlFile(html, `${safeName}.print.html`)
    setPrintNotice('已导出自包含打印 HTML，可在系统浏览器打开后打印为 PDF。')
  }

  return (
    <div className="dsh-career-root" data-testid="resume-preview">
      <div className="dsh-career-toolbar">
        <div className="dsh-career-toolbar-left">
          <span className="dsh-career-title">{model.documentTitle || model.header.name}</span>
          {isArchived && <span className="dsh-career-badge-archived">归档快照（冻结证据）</span>}
          {paginationMetrics && paginationMetrics.contentHeightPx > 0 && (
            paginationMetrics.pageCount === 1 ? (
              <span
                className={paginationMetrics.fillRatio >= 0.75 ? 'dsh-career-badge-ok' : 'dsh-career-badge-count'}
                data-testid="pagination-metrics-badge"
              >
                {`1 页 · ${Math.round(paginationMetrics.fillRatio * 100)}%`}
              </span>
            ) : (
              <span className="dsh-career-reminder" data-testid="pagination-metrics-badge">
                {paginationMetrics.overflowPx > 0
                  ? `${paginationMetrics.pageCount} 页 · 超出 ${paginationMetrics.overflowPx}px`
                  : `${paginationMetrics.pageCount} 页 · 末页 ${Math.round(paginationMetrics.lastPageFillRatio * 100)}%`}
              </span>
            )
          )}
          {evidenceState.status === 'valid' && (
            <span className="dsh-career-badge-ok">证据已关联</span>
          )}
          {evidenceState.status === 'stale' && (
            <span className="dsh-career-reminder" data-testid="evidence-stale-banner">
              证据摘要已过期，已隐藏旧映射
            </span>
          )}
        </div>
        <div className="dsh-career-toolbar-right">
          <div className="dsh-career-preset-group" role="group" aria-label="排版密度">
            {LAYOUT_PRESET_ITEMS.map((item) => {
              const active = layoutPreset === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`layout-preset-${item.id}`}
                  aria-pressed={active}
                  className={`dsh-career-chip${active ? ' is-active' : ''}`}
                  onClick={() => setLayoutPreset(item.id)}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
          <button type="button" className="dsh-career-btn dsh-career-btn-primary" onClick={handlePrint}>
            保存 PDF
          </button>
          <button type="button" className="dsh-career-btn" onClick={handleExportHtml}>
            导出 HTML
          </button>
        </div>
      </div>

      {printNotice && <div className="dsh-career-notice">{printNotice}</div>}

      {activePointer && (
        <div className="dsh-career-evidence-drawer" data-testid="evidence-detail-drawer">
          <div className="dsh-career-evidence-head">
            <strong className="dsh-career-evidence-title">
              {selectedClaim && selectedClaim.sources.length === 1
                ? extractExperienceTitle(expCache[selectedClaim.sources[0].id], selectedClaim.sources[0].id)
                : selectedClaim && selectedClaim.sources.length > 1
                  ? '经历原文出处'
                  : '原文出处'}
            </strong>
            <button type="button" className="dsh-career-link" onClick={() => setActivePointer(null)}>
              关闭
            </button>
          </div>
          {selectedClaim ? (
            <div>
              {selectedClaim.sources.map((src, i) => (
                <div key={i} className="dsh-career-quote">
                  {selectedClaim.sources.length > 1 && (
                    <div className="dsh-career-meta">
                      {extractExperienceTitle(expCache[src.id], src.id)}
                    </div>
                  )}
                  <blockquote>{src.quote ? `“${src.quote}”` : '（摘录为空）'}</blockquote>
                </div>
              ))}
              {driftMessage && (
                <div className="dsh-career-reminder" data-testid="evidence-drift-warning">
                  待复核：{driftMessage}
                </div>
              )}
              {!selectedClaim.verified && selectedClaim.issue && !driftMessage && (
                <div className="dsh-career-reminder">待核对：{selectedClaim.issue}</div>
              )}
            </div>
          ) : (
            <div className="dsh-career-meta">
              {evidenceState.status === 'stale'
                ? '证据摘要与当前正文不符，请重新运行校验更新。'
                : `待核对：该陈述“${activeText}”暂无唯一证据映射。`}
            </div>
          )}
        </div>
      )}

      <div className="dsh-career-canvas">
        <ResumeRenderer
          model={model}
          layout={layoutOptions}
          pointerStatus={pointerStatus}
          activePointer={activePointer}
          onSelectPointer={(pointer, text) => {
            setActivePointer(pointer)
            setActiveText(text)
          }}
          onMetricsChange={setPaginationMetrics}
        />
      </div>
    </div>
  )
}
