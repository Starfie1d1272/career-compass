/**
 * Paginated A4 paper shell — adapted from career-bank (MIT, commit 8756e38).
 * Measures flattened resume blocks in a single unpaginated container first
 * (avoiding duplicate DOM nodes for accessibility and tests), then splits them
 * into explicit 794×1123px A4 sheets with visual page-break indicators.
 */
import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import type { LayoutTokens } from './layout.ts'
import {
  computePaginationMetrics,
  packBlocksToPages,
  type PageData,
  type PaginationMetrics,
} from './paginate-pack.ts'

export interface PaginatedPaperProps {
  readonly children: ReactNode
  readonly fontFamily: string
  readonly color: string
  readonly fontSize: number
  readonly lineHeight: number
  readonly page: LayoutTokens['page']
  readonly continuationPaddingTop: number
  readonly ruleLightColor: string
  readonly templateId: string
  readonly measureKey: string
  readonly printMode?: boolean
  readonly allowSectionSplit?: boolean
  readonly allowSubsectionSplit?: boolean
  readonly onMetricsChange?: (metrics: PaginationMetrics) => void
}

/** Strip block spacing at the top of a page; page margin provides the inset. */
function renderPageBlock(
  child: ReactNode,
  blockIdx: number,
  pageIdx: number,
  continuationPaddingTop: number,
  ruleLightColor: string,
): ReactNode {
  if (!isValidElement(child)) return child
  if (blockIdx !== 0) return child

  const props = child.props as {
    style?: CSSProperties
    className?: string
    'data-section-start'?: string
  }
  const style = props.style ?? {}
  const isSectionStart = props['data-section-start'] === 'true'
  const isContinuation = pageIdx > 0 && blockIdx === 0 && !isSectionStart

  if (isContinuation) {
    const nextClassName = `${props.className ?? ''} paginate-continuation`.trim()
    return cloneElement(child, {
      className: nextClassName,
      style: {
        ...style,
        paddingTop: continuationPaddingTop,
        borderTop: `0.5px solid ${ruleLightColor}`,
      },
    } as { className: string; style: CSSProperties })
  }

  if (!style.paddingTop) return child

  return cloneElement(child, {
    style: { ...style, paddingTop: 0 },
  } as { style: CSSProperties })
}

export function PaginatedPaper({
  children,
  fontFamily,
  color,
  fontSize,
  lineHeight,
  page,
  continuationPaddingTop,
  ruleLightColor,
  templateId,
  measureKey,
  printMode = false,
  allowSectionSplit = true,
  allowSubsectionSplit = false,
  onMetricsChange,
}: PaginatedPaperProps): ReactNode {
  const measureRef = useRef<HTMLDivElement>(null)
  const onMetricsChangeRef = useRef(onMetricsChange)
  onMetricsChangeRef.current = onMetricsChange

  const fullMeasureKey = `${measureKey}|${page.widthPx}x${page.heightPx}@${page.marginPx}|${allowSectionSplit}|${allowSubsectionSplit}`
  const [state, setState] = useState<{
    key: string
    pages: PageData[]
    measured: boolean
  }>({
    key: fullMeasureKey,
    pages: [],
    measured: false,
  })

  const isMeasuredForKey = state.measured && state.key === fullMeasureKey
  const childArray = Children.toArray(children)

  useEffect(() => {
    let cancelled = false
    let timerId: ReturnType<typeof setTimeout> | null = null

    setState((prev) =>
      prev.key === fullMeasureKey && !prev.measured
        ? prev
        : { key: fullMeasureKey, pages: [], measured: false },
    )

    const measure = () => {
      if (cancelled || !measureRef.current) return
      const blocks = Array.from(measureRef.current.children) as HTMLElement[]
      if (blocks.length === 0) {
        setState({ key: fullMeasureKey, pages: [{ startIdx: 0, endIdx: 0 }], measured: true })
        onMetricsChangeRef.current?.({
          pageCount: 1,
          contentHeightPx: 0,
          usableHeightPx: page.usableHeightPx,
          pageHeightPx: page.heightPx,
          fillRatio: 0,
          overflowPx: 0,
          lastPageFillRatio: 0,
          pageHeights: [0],
        })
        return
      }

      const pageList = packBlocksToPages(blocks, {
        usableHeight: page.usableHeightPx,
        allowSectionSplit,
        allowSubsectionSplit,
      })
      const metrics = computePaginationMetrics(blocks, pageList, page.usableHeightPx, page.heightPx)
      setState({ key: fullMeasureKey, pages: pageList, measured: true })
      onMetricsChangeRef.current?.(metrics)
    }

    const scheduleMeasure = async () => {
      try {
        if (typeof document !== 'undefined' && document.fonts?.ready) {
          await document.fonts.ready
        }
      } catch {
        // Ignore font loading errors in restricted or jsdom environments.
      }
      if (cancelled) return
      timerId = setTimeout(measure, 30)
    }

    void scheduleMeasure()

    return () => {
      cancelled = true
      if (timerId !== null) clearTimeout(timerId)
    }
  }, [fullMeasureKey, page.usableHeightPx, page.heightPx, allowSectionSplit, allowSubsectionSplit])

  const baseSheetStyle: CSSProperties = {
    width: '100%',
    maxWidth: page.widthPx,
    minHeight: page.heightPx,
    margin: '0 auto',
    padding: page.marginPx,
    boxSizing: 'border-box',
    background: '#ffffff',
    color,
    fontFamily,
    fontSize,
    lineHeight,
    boxShadow: printMode ? 'none' : '0 2px 12px rgba(15, 23, 42, 0.10)',
  }

  if (!isMeasuredForKey) {
    return (
      <div className="cc-paginated-stack">
        <div
          ref={measureRef}
          className="dsh-career-paper paper"
          data-template={templateId}
          data-page-index={0}
          style={{ ...baseSheetStyle, height: 'auto' }}
        >
          {childArray}
        </div>
      </div>
    )
  }

  return (
    <div className="cc-paginated-stack">
      {state.pages.map((pageData, pageIdx) => (
        <div key={pageIdx} className="cc-page-slot">
          {pageIdx > 0 && (
            <div
              className="no-print cc-page-divider"
              style={{ maxWidth: page.widthPx }}
              data-testid={`page-divider-${pageIdx + 1}`}
            >
              <div className="cc-page-divider-line" />
              <span className="cc-page-divider-label">第 {pageIdx + 1} 页</span>
              <div className="cc-page-divider-line" />
            </div>
          )}

          <div
            className="dsh-career-paper paper"
            data-template={templateId}
            data-page-index={pageIdx}
            style={{
              ...baseSheetStyle,
              height: page.heightPx,
              overflow: printMode ? 'hidden' : 'visible',
            }}
          >
            <div className="page-content">
              {childArray
                .slice(pageData.startIdx, pageData.endIdx)
                .map((child, blockIdx) =>
                  renderPageBlock(
                    child,
                    blockIdx,
                    pageIdx,
                    continuationPaddingTop,
                    ruleLightColor,
                  ),
                )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
