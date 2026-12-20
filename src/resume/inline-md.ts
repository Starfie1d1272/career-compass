/**
 * Safe, zero-dependency inline Markdown renderer shared by preview and print HTML.
 * Escapes all raw HTML first, then permits only safe links (http/https/mailto),
 * bold, italic, strikethrough, and inline code.
 */

export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function isSafeHref(rawUrl: string): boolean {
  const trimmed = rawUrl.trim()
  return /^(?:https?:\/\/|mailto:)/i.test(trimmed)
}

export function renderInlineMd(text: string): string {
  // 1. Escape raw HTML completely so tags like <script> or <img onerror=...> never render.
  let out = escapeHtml(text)

  // 2. Preserve inline code spans before processing emphasis/links.
  const codeTokens: string[] = []
  out = out.replace(/`([^`\n]+)`/g, (_, code: string) => {
    const idx = codeTokens.length
    codeTokens.push(`<code>${code}</code>`)
    return `\u0000CODE${idx}\u0000`
  })

  // 3. Safe links: [label](url) — allow only http(s):// and mailto:
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, url: string) => {
    const unescapedUrl = url.replaceAll('&amp;', '&')
    if (!isSafeHref(unescapedUrl)) {
      return label
    }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
  })

  // 4. Bold (**text** or __text__)
  out = out.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/__([^_\n]+?)__/g, '<strong>$1</strong>')

  // 5. Strikethrough (~~text~~ or single ~text~)
  out = out.replace(/~~([^~\n]+?)~~/g, '<del>$1</del>')
  out = out.replace(/(^|[^~])~(?!~)([^~\n]+?)~(?!~)/g, '$1<del>$2</del>')

  // 6. Italic (*text*)
  out = out.replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>')

  // 7. Restore inline code spans
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx: string) => codeTokens[Number(idx)] ?? '')

  return out
}

export function inlineMdProps(text: string) {
  return { dangerouslySetInnerHTML: { __html: renderInlineMd(text) } }
}
