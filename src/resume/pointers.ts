/**
 * Shared raw-index JSON Pointer rules for both compiler and evidence validator.
 *
 * Contract §4.3:
 * Pointers are computed over raw YAML indices BEFORE filtering `visible: false`,
 * BEFORE `order` reordering, and BEFORE pagination.
 */
import type { ResumeDocument, Section } from './schema.ts'

export interface BulletPointerEntry {
  readonly pointer: string
  readonly text: string
  readonly sectionId: string
  readonly sectionType: Section['type'] | 'basics'
  readonly itemName?: string
  readonly itemId?: string
  readonly rawSectionIndex: number
  readonly rawItemIndex: number
  readonly rawBulletIndex: number
}

export function makeBasicsSummaryPointer(rawBulletIndex: number): string {
  return `/basics/summary/${rawBulletIndex}`
}

export function makeBulletPointer(
  rawSectionIndex: number,
  rawItemIndex: number,
  rawBulletIndex: number,
): string {
  return `/sections/${rawSectionIndex}/items/${rawItemIndex}/summary/${rawBulletIndex}`
}

function getItemLabel(sectionType: Section['type'], item: Record<string, unknown>): string | undefined {
  if (sectionType === 'work' || sectionType === 'projects' || sectionType === 'awards') {
    return typeof item.name === 'string' ? item.name : undefined
  }
  if (sectionType === 'education') {
    return typeof item.institution === 'string' ? item.institution : undefined
  }
  return undefined
}

/**
 * Enumerate every VISIBLE summary bullet in raw YAML index order.
 * Hidden sections (`section.visible === false`) and hidden items
 * (`item.visible === false`) are skipped, while preserving raw array indices
 * for all subsequent visible siblings.
 */
export function enumerateVisibleBullets(doc: ResumeDocument): BulletPointerEntry[] {
  const entries: BulletPointerEntry[] = []

  // Basics summary bullets
  if (Array.isArray(doc.basics.summary)) {
    doc.basics.summary.forEach((text, bi) => {
      if (typeof text === 'string' && text.length > 0) {
        entries.push({
          pointer: makeBasicsSummaryPointer(bi),
          text,
          sectionId: 'basics',
          sectionType: 'basics',
          itemName: doc.basics.name,
          rawSectionIndex: -1,
          rawItemIndex: -1,
          rawBulletIndex: bi,
        })
      }
    })
  } else if (typeof doc.basics.summary === 'string' && doc.basics.summary.length > 0) {
    entries.push({
      pointer: '/basics/summary',
      text: doc.basics.summary,
      sectionId: 'basics',
      sectionType: 'basics',
      itemName: doc.basics.name,
      rawSectionIndex: -1,
      rawItemIndex: -1,
      rawBulletIndex: 0,
    })
  }

  // Section item summary bullets (raw index preserved even if earlier items/sections are hidden)
  doc.sections.forEach((section, si) => {
    if (section.visible === false) return
    if (section.type === 'langAndInterests' || section.type === 'skills' || section.type === 'certificates') {
      return
    }
    section.items.forEach((item, ii) => {
      if (item.visible === false) return
      const summary = item.summary
      if (!Array.isArray(summary)) return
      const itemRecord = item as unknown as Record<string, unknown>
      const itemName = getItemLabel(section.type, itemRecord)
      const itemId = typeof item.id === 'string' ? item.id : undefined
      summary.forEach((text, bi) => {
        if (typeof text === 'string' && text.length > 0) {
          entries.push({
            pointer: makeBulletPointer(si, ii, bi),
            text,
            sectionId: section.id,
            sectionType: section.type,
            itemName,
            itemId,
            rawSectionIndex: si,
            rawItemIndex: ii,
            rawBulletIndex: bi,
          })
        }
      })
    })
  })

  return entries
}
