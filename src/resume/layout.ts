/**
 * Page geometry & layout tokens — adapted from career-bank (MIT, commit 8756e38).
 */
export const Paper = {
  /** A4 width in CSS px at 96dpi (210mm). */
  widthPx: 794,
  /** A4 height in CSS px at 96dpi (297mm). */
  heightPx: 1123,
  /** Default page margin in CSS px (~12.7mm). */
  marginPx: 48,
} as const

export function usablePageHeight(marginPx: number = Paper.marginPx): number {
  return Paper.heightPx - marginPx * 2
}

export function scalePx(base: number, scale: number): number {
  // Half-pixel precision keeps 9–11px resume body text smooth across presets.
  return Math.round(base * scale * 2) / 2
}

export function scaleLine(base: number, scale: number): number {
  return Math.round(base * scale * 100) / 100
}

export type LayoutPresetId = 'compact' | 'balanced' | 'airy'

export interface LayoutOptions {
  readonly enabled: boolean
  readonly spacingScale: number
  readonly marginPx: number
  readonly fontScale?: number
  readonly lineHeightScale?: number
  readonly bulletGapScale?: number
  readonly pageMarginPx?: number
}

export const DEFAULT_LAYOUT_OPTIONS: LayoutOptions = {
  enabled: false,
  spacingScale: 1.12,
  fontScale: 1.1,
  lineHeightScale: 1.09,
  bulletGapScale: 1.1,
  pageMarginPx: 48,
  marginPx: 48,
}

export const COMPACT_LAYOUT_OPTIONS: LayoutOptions = {
  enabled: true,
  spacingScale: 0.8,
  fontScale: 0.95,
  lineHeightScale: 0.95,
  bulletGapScale: 0.85,
  pageMarginPx: 32,
  marginPx: 32,
}

export const AIRY_LAYOUT_OPTIONS: LayoutOptions = {
  enabled: true,
  spacingScale: 1.2,
  fontScale: 1.12,
  lineHeightScale: 1.12,
  bulletGapScale: 1.18,
  pageMarginPx: 52,
  marginPx: 52,
}

export const LAYOUT_PRESETS: Record<LayoutPresetId, LayoutOptions> = {
  compact: COMPACT_LAYOUT_OPTIONS,
  balanced: DEFAULT_LAYOUT_OPTIONS,
  airy: AIRY_LAYOUT_OPTIONS,
}

export const LAYOUT_PRESET_ITEMS: ReadonlyArray<{
  readonly id: LayoutPresetId
  readonly label: string
}> = [
  { id: 'compact', label: '紧凑' },
  { id: 'balanced', label: '默认' },
  { id: 'airy', label: '舒展' },
]

export function applyLayoutPreset(presetId: LayoutPresetId): LayoutOptions {
  const preset = LAYOUT_PRESETS[presetId] ?? DEFAULT_LAYOUT_OPTIONS
  return { ...preset }
}

const TypographyBaseline = {
  font: {
    name: 22,
    headline: 10.5,
    sectionHead: 9.5,
    entryTitle: 10.5,
    body: 9.5,
    meta: 9,
  },
  lineHeight: 1.45,
  sectionGap: 14,
  entryGap: 8,
  bulletMarginBottom: 2,
  continuationPaddingTop: 8,
} as const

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
  readonly bulletMarginBottom: number
  readonly continuationPaddingTop: number
}

export function resolveLayoutTokens(options: LayoutOptions = DEFAULT_LAYOUT_OPTIONS): LayoutTokens {
  const s = Math.max(0.7, Math.min(1.3, options.spacingScale))
  const fontScale = Math.max(0.85, Math.min(1.15, options.fontScale ?? DEFAULT_LAYOUT_OPTIONS.fontScale!))
  const lineHeightScale = Math.max(
    0.9,
    Math.min(1.2, options.lineHeightScale ?? DEFAULT_LAYOUT_OPTIONS.lineHeightScale!),
  )
  const bulletGapScale = Math.max(
    0.7,
    Math.min(1.3, options.bulletGapScale ?? DEFAULT_LAYOUT_OPTIONS.bulletGapScale!),
  )
  const marginPx = options.pageMarginPx ?? options.marginPx ?? Paper.marginPx

  return {
    page: {
      widthPx: Paper.widthPx,
      heightPx: Paper.heightPx,
      marginPx,
      usableHeightPx: usablePageHeight(marginPx),
    },
    font: {
      name: scalePx(TypographyBaseline.font.name, fontScale),
      headline: scalePx(TypographyBaseline.font.headline, fontScale),
      sectionHead: scalePx(TypographyBaseline.font.sectionHead, fontScale),
      entryTitle: scalePx(TypographyBaseline.font.entryTitle, fontScale),
      body: scalePx(TypographyBaseline.font.body, fontScale),
      meta: scalePx(TypographyBaseline.font.meta, fontScale),
    },
    lineHeight: scaleLine(TypographyBaseline.lineHeight, lineHeightScale),
    sectionGap: Math.round(TypographyBaseline.sectionGap * s),
    entryGap: Math.round(TypographyBaseline.entryGap * s),
    bulletMarginBottom: Number((TypographyBaseline.bulletMarginBottom * bulletGapScale).toFixed(2)),
    continuationPaddingTop: Math.round(TypographyBaseline.continuationPaddingTop * s),
  }
}
