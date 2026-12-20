import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  buildStandalonePrintHtml,
  compileResumeDocument,
  parseResumeYaml,
  ResumeRenderer,
  type EvidenceStatus,
} from '../resume/index.ts'
import type { EvidenceFile } from '../host/evidence.ts'
import type { DocumentPreviewProps } from '../types/dsh.ts'
import { sha256HexClient } from './sha256.ts'

export const RESUME_PREVIEW_ID = 'dsh-career/resume-preview'

/**
 * Derive sibling evidence resource address from a `.resume.yml` or archived `resume.yml` address.
 */
export function deriveEvidenceResourceAddress(resourceAddress: string): string | null {
  if (resourceAddress.endsWith('.resume.yml')) {
    return `${resourceAddress.slice(0, -'.resume.yml'.length)}.evidence.json`
  }
  if (resourceAddress.endsWith('.resume.yaml')) {
    return `${resourceAddress.slice(0, -'.resume.yaml'.length)}.evidence.json`
  }
  if (resourceAddress.endsWith('/resume.yml') || resourceAddress.endsWith('/resume.yaml')) {
    const slash = resourceAddress.lastIndexOf('/')
    return `${resourceAddress.slice(0, slash)}/evidence.json`
  }
  return null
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

export function ResumePreview({
  content,
  resourceAddress,
  addResource,
  useResource,
}: DocumentPreviewProps): ReactNode {
  const evidenceAddress = useMemo(
    () => deriveEvidenceResourceAddress(resourceAddress),
    [resourceAddress],
  )

  useEffect(() => {
    if (evidenceAddress) {
      addResource(evidenceAddress)
    }
  }, [addResource, evidenceAddress])

  const evidenceResource = useResource(evidenceAddress ?? '')
  const rawYaml = content.kind === 'text' ? content.text : ''

  const [yamlHash, setYamlHash] = useState<string | null>(null)
  const [activePointer, setActivePointer] = useState<string | null>(null)
  const [activeText, setActiveText] = useState<string>('')
  const [excludedOpen, setExcludedOpen] = useState(false)
  const [printNotice, setPrintNotice] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!rawYaml) {
      setYamlHash(null)
      return
    }
    void sha256HexClient(rawYaml).then((hex) => {
      if (!cancelled) setYamlHash(hex)
    })
    return () => {
      cancelled = true
    }
  }, [rawYaml])

  const parsed = useMemo(() => {
    if (content.kind !== 'text') return null
    return parseResumeYaml(rawYaml)
  }, [content.kind, rawYaml])

  const model = useMemo(() => {
    if (!parsed || !parsed.ok) return null
    return compileResumeDocument(parsed.document)
  }, [parsed])

  const evidenceState = useMemo(() => {
    const rawText = evidenceResource?.value?.text
    if (!rawText) {
      return { status: 'absent' as const, file: null as EvidenceFile | null }
    }
    try {
      const file = JSON.parse(rawText) as EvidenceFile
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
  }, [evidenceResource?.value?.text, yamlHash])

  const pointerStatus = useMemo(() => {
    const map = new Map<string, EvidenceStatus>()
    if (evidenceState.status !== 'valid' || !evidenceState.file) return map
    for (const claim of evidenceState.file.claims ?? []) {
      if (claim.pointer) {
        map.set(claim.pointer, claim.verified ? 'verified' : 'needs_review')
      }
    }
    return map
  }, [evidenceState])

  const selectedClaim = useMemo(() => {
    if (!activePointer || evidenceState.status !== 'valid' || !evidenceState.file) return null
    return evidenceState.file.claims.find((c) => c.pointer === activePointer) ?? null
  }, [activePointer, evidenceState])

  if (content.kind !== 'text') {
    return <div className="dsh-career-root dsh-career-muted">等待读取简历 YAML 文本…</div>
  }

  // Contract §3.3: On error, NEVER show stale preview as current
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

  const excludedItems = evidenceState.status === 'valid' ? (evidenceState.file?.excluded ?? []) : []

  const handlePrint = () => {
    const html = buildStandalonePrintHtml(model)
    const ok = triggerIsolatedPrint(html)
    setPrintNotice(ok ? '已调起隔离打印视图（不含宿主界面与证据标记）。' : '无法调起打印，请使用“导出打印 HTML”。')
  }

  const handleExportHtml = () => {
    const html = buildStandalonePrintHtml(model)
    const safeName = (model.documentTitle || model.header.name || 'resume').replace(/[^\p{L}\p{N}_-]+/gu, '-')
    downloadHtmlFile(html, `${safeName}.print.html`)
    setPrintNotice('已导出自包含打印 HTML，可在系统浏览器打开后打印为 PDF。')
  }

  return (
    <div className="dsh-career-root" data-testid="resume-preview">
      <div className="dsh-career-toolbar">
        <div className="dsh-career-toolbar-left">
          <span className="dsh-career-title">{model.documentTitle || model.header.name}</span>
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
          <button type="button" className="dsh-career-btn dsh-career-btn-primary" onClick={handlePrint}>
            打印 / 保存 PDF
          </button>
          <button type="button" className="dsh-career-btn" onClick={handleExportHtml}>
            导出打印 HTML
          </button>
        </div>
      </div>

      {printNotice && <div className="dsh-career-notice">{printNotice}</div>}

      {excludedItems.length > 0 && (
        <div className="dsh-career-excluded" data-testid="excluded-claims-bar">
          <button
            type="button"
            className="dsh-career-excluded-toggle"
            onClick={() => setExcludedOpen((v) => !v)}
            aria-expanded={excludedOpen}
          >
            <span>{excludedOpen ? '▾' : '▸'} 已拦截 {excludedItems.length} 条无依据陈述（未写入正文）</span>
          </button>
          {excludedOpen && (
            <ul className="dsh-career-excluded-list">
              {excludedItems.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.text}</strong>
                  <span className="dsh-career-meta"> — {item.reason}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {activePointer && (
        <div className="dsh-career-evidence-drawer" data-testid="evidence-detail-drawer">
          <div className="dsh-career-evidence-head">
            <span>
              证据定位 <code>{activePointer}</code>
            </span>
            <button type="button" className="dsh-career-link" onClick={() => setActivePointer(null)}>
              关闭
            </button>
          </div>
          {selectedClaim ? (
            <div>
              {selectedClaim.sources.map((src, i) => (
                <div key={i} className="dsh-career-quote">
                  <div className="dsh-career-meta">来源：experiences/{src.id}.md</div>
                  <blockquote>“{src.quote}”</blockquote>
                </div>
              ))}
              {!selectedClaim.verified && selectedClaim.issue && (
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
          pointerStatus={pointerStatus}
          activePointer={activePointer}
          onSelectPointer={(pointer, text) => {
            setActivePointer(pointer)
            setActiveText(text)
          }}
        />
      </div>
    </div>
  )
}
