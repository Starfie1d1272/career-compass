import { describe, expect, it } from 'vitest'
import {
  applyLayoutPreset,
  buildStandalonePrintHtml,
  compileResumeDocument,
  DEFAULT_LAYOUT_OPTIONS,
  parseResumeYaml,
  resolveLayoutTokens,
  usablePageHeight,
} from '../src/resume/index.ts'

describe('A4 layout tokens and density presets', () => {
  it('aligns default (balanced) tokens with career-bank baseline', () => {
    const tokens = resolveLayoutTokens(DEFAULT_LAYOUT_OPTIONS)
    expect(DEFAULT_LAYOUT_OPTIONS.pageMarginPx).toBe(48)
    expect(DEFAULT_LAYOUT_OPTIONS.spacingScale).toBe(1.12)
    expect(DEFAULT_LAYOUT_OPTIONS.fontScale).toBe(1.1)
    expect(DEFAULT_LAYOUT_OPTIONS.lineHeightScale).toBe(1.09)
    expect(DEFAULT_LAYOUT_OPTIONS.bulletGapScale).toBe(1.1)

    expect(tokens.page.widthPx).toBe(794)
    expect(tokens.page.heightPx).toBe(1123)
    expect(tokens.page.marginPx).toBe(48)
    expect(tokens.page.usableHeightPx).toBe(usablePageHeight(48))
    expect(tokens.font.body).toBe(10.5)
    expect(tokens.lineHeight).toBeCloseTo(1.58, 2)
    expect(tokens.font.name).toBe(24)
    expect(tokens.font.headline).toBe(11.5)
    expect(tokens.font.sectionHead).toBe(10.5)
    expect(tokens.font.entryTitle).toBe(11.5)
    expect(tokens.bulletMarginBottom).toBeCloseTo(2.2, 2)
  })

  it('orders compact < balanced < airy across font, line-height, spacing, and margins', () => {
    const compact = resolveLayoutTokens(applyLayoutPreset('compact'))
    const balanced = resolveLayoutTokens(applyLayoutPreset('balanced'))
    const airy = resolveLayoutTokens(applyLayoutPreset('airy'))

    expect(compact.page.marginPx).toBe(40)
    expect(balanced.page.marginPx).toBe(48)
    expect(airy.page.marginPx).toBe(52)

    expect(compact.font.body).toBeLessThan(balanced.font.body)
    expect(balanced.font.body).toBeLessThanOrEqual(airy.font.body)
    expect(balanced.font.name).toBeLessThan(airy.font.name)

    expect(compact.lineHeight).toBeLessThan(balanced.lineHeight)
    expect(balanced.lineHeight).toBeLessThan(airy.lineHeight)

    expect(compact.sectionGap).toBeLessThan(balanced.sectionGap)
    expect(balanced.sectionGap).toBeLessThan(airy.sectionGap)

    expect(compact.entryGap).toBeLessThan(balanced.entryGap)
    expect(balanced.entryGap).toBeLessThan(airy.entryGap)

    expect(compact.bulletMarginBottom).toBeLessThan(balanced.bulletMarginBottom)
    expect(balanced.bulletMarginBottom).toBeLessThan(airy.bulletMarginBottom)
  })

  it('propagates selected preset into standalone print HTML', () => {
    const parsed = parseResumeYaml(`
schema:
  version: "1.0"
document:
  title: 测试简历
  language: zh-hans
basics:
  name: 测试候选人
order:
  - education
sections:
  - id: education
    type: education
    items:
      - id: edu-1
        institution: 示例大学
        studyType: 本科
        area: 计算机科学
        startDate: "2022-09"
        endDate: "2026-06"
`)
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return
    const model = compileResumeDocument(parsed.document)

    const compactHtml = buildStandalonePrintHtml(model, applyLayoutPreset('compact'))
    const balancedHtml = buildStandalonePrintHtml(model, applyLayoutPreset('balanced'))
    const airyHtml = buildStandalonePrintHtml(model, applyLayoutPreset('airy'))

    expect(compactHtml).toContain('margin: 10.58mm;')
    expect(compactHtml).toContain('font-size: 9.5px;')
    expect(balancedHtml).toContain('margin: 12.7mm;')
    expect(balancedHtml).toContain('font-size: 10.5px;')
    expect(airyHtml).toContain('margin: 13.76mm;')
    expect(airyHtml).toContain('line-height: 1.62;')
  })

  it('remains backward compatible with legacy LayoutOptions lacking scale fields', () => {
    const tokens = resolveLayoutTokens({
      enabled: false,
      spacingScale: 1.0,
      marginPx: 40,
    })
    expect(tokens.page.marginPx).toBe(40)
    expect(tokens.font.body).toBe(10.5)
    expect(tokens.lineHeight).toBeCloseTo(1.58, 2)
  })

  it('embeds the offline print font for visible Han text without changing literal radicals', () => {
    const parsed = parseResumeYaml(`
schema:
  version: "1.0"
document:
  language: en
basics:
  name: Test candidate
  summary:
    - API demo — 行 and ⾏, 长门角 and ⻓⻔⻆.
sections: []
`)
    if (!parsed.ok) throw new Error(JSON.stringify(parsed.issues))
    const model = compileResumeDocument(parsed.document)
    const html = buildStandalonePrintHtml(model)
    expect(html).toContain('src: url(data:font/woff2;base64,d09GMg')
    expect(html).toContain("font-family: 'Compass CJK Print', 'Inter'")
    expect(html).toContain('API demo — 行 and ⾏, 长门角 and ⻓⻔⻆.')
    expect(buildStandalonePrintHtml({
      ...model,
      header: { ...model.header, summaryItems: [] },
    })).not.toContain('@font-face')
  })
})
