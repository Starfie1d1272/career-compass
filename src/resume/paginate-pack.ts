/**
 * Deterministic pagination packer — adapted from career-bank (MIT, commit 8756e38).
 */
import { usablePageHeight } from './layout.ts'

export interface PageSlice {
  readonly startIdx: number
  readonly endIdx: number
  readonly heights: number[]
}

export interface PackableBlock {
  readonly index: number
  readonly height: number
  readonly pointer?: string
}

/**
 * Pure block-to-page packer. Preserves every block's index and optional pointer
 * untouched across page breaks.
 */
export function packBlocksByHeight(
  heights: readonly number[],
  maxHeight: number = usablePageHeight(),
): PageSlice[] {
  if (heights.length === 0) return []
  const pages: PageSlice[] = []
  let startIdx = 0
  let currentHeight = 0
  let pageHeights: number[] = []

  for (let i = 0; i < heights.length; i++) {
    const h = Math.max(0, heights[i] ?? 0)
    if (pageHeights.length > 0 && currentHeight + h > maxHeight) {
      pages.push({ startIdx, endIdx: i, heights: pageHeights })
      startIdx = i
      currentHeight = 0
      pageHeights = []
    }
    pageHeights.push(h)
    currentHeight += h
  }

  if (pageHeights.length > 0) {
    pages.push({ startIdx, endIdx: heights.length, heights: pageHeights })
  }
  return pages
}

export function packBlocksPreservingPointers<T extends { readonly pointer?: string }>(
  blocks: readonly (T & { readonly height: number })[],
  maxHeight: number = usablePageHeight(),
): Array<Array<T & { readonly height: number }>> {
  const slices = packBlocksByHeight(
    blocks.map((b) => b.height),
    maxHeight,
  )
  return slices.map((slice) => blocks.slice(slice.startIdx, slice.endIdx))
}
