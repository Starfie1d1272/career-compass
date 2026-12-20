import type { RenderHeader } from './models.ts'
import { isSafeHref } from './inline-md.ts'

export interface HeaderContactPart {
  readonly label: string
  readonly href?: string
}

export function isSafeImageSrc(rawUrl: string | undefined): boolean {
  if (!rawUrl) return false
  const trimmed = rawUrl.trim()
  return (
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,/i.test(trimmed)
  )
}

/**
 * Shared header contact list used by BOTH React `ResumeRenderer` and standalone
 * print HTML export so phone, email (`mailto:`), personal website URL (`basics.url`),
 * and social links render identically in preview, browser print, and exported HTML.
 */
export function buildHeaderContactParts(header: RenderHeader): HeaderContactPart[] {
  const parts: HeaderContactPart[] = []
  const seen = new Set<string>()

  const pushUnique = (label: string, href?: string) => {
    const cleanLabel = label.trim()
    if (!cleanLabel) return
    const key = `${cleanLabel}\0${href ?? ''}`
    if (seen.has(key)) return
    seen.add(key)
    const safe = href && isSafeHref(href) ? href.trim() : undefined
    parts.push(safe ? { label: cleanLabel, href: safe } : { label: cleanLabel })
  }

  if (header.contactLine1) {
    pushUnique(header.contactLine1)
  }

  if (header.contactLinks.length > 0) {
    for (const link of header.contactLinks) {
      pushUnique(link.label, link.url)
    }
  } else if (header.contactLine2) {
    pushUnique(header.contactLine2, `mailto:${header.contactLine2}`)
  }

  for (const social of header.socialLinks) {
    pushUnique(social.label, social.url)
  }

  return parts
}
