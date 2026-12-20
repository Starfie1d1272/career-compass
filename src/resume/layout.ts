/**
 * Page geometry & layout tokens — adapted from career-bank (MIT, commit 8756e38).
 */
export const Paper = {
  /** A4 width in CSS px at 96dpi (210mm). */
  widthPx: 794,
  /** A4 height in CSS px at 96dpi (297mm). */
  heightPx: 1123,
  /** Default page margin in CSS px (~11.5mm). */
  marginPx: 44,
} as const

export function usablePageHeight(marginPx: number = Paper.marginPx): number {
  return Paper.heightPx - marginPx * 2
}

export interface LayoutOptions {
  readonly enabled: boolean
  readonly spacingScale: number
  readonly marginPx: number
}

export const DEFAULT_LAYOUT_OPTIONS: LayoutOptions = {
  enabled: false,
  spacingScale: 1.0,
  marginPx: Paper.marginPx,
}

export interface LayoutTokens {
  readonly page: {
    readonly widthPx: number
    readonly heightPx: number
    readonly marginPx: number
    readonly usableHeightPx: number
  }
  readonly font: {
    readonly name: number
    readonly headline: number
    readonly sectionHead: number
    readonly entryTitle: number
    readonly body: number
    readonly meta: number
  }
  readonly lineHeight: number
  readonly sectionGap: number
  readonly entryGap: number
  readonly continuationPaddingTop: number
}

export function resolveLayoutTokens(options: LayoutOptions = DEFAULT_LAYOUT_OPTIONS): LayoutTokens {
  const s = Math.max(0.75, Math.min(1.25, options.spacingScale))
  const marginPx = options.marginPx ?? Paper.marginPx
  return {
    page: {
      widthPx: Paper.widthPx,
      heightPx: Paper.heightPx,
      marginPx,
      usableHeightPx: usablePageHeight(marginPx),
    },
    font: {
      name: 22,
      headline: 11.5,
      sectionHead: 10.5,
      entryTitle: 10.5,
      body: 9.8,
      meta: 9,
    },
    lineHeight: Number((1.42 * (options.enabled ? 0.96 : 1)).toFixed(2)),
    sectionGap: Math.round(14 * s),
    entryGap: Math.round(8 * s),
    continuationPaddingTop: Math.round(8 * s),
  }
}
