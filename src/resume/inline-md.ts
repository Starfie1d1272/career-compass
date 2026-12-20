import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: false })

const SINGLE_TILDE_RE = /(^|[^~])~(?!~)([^~\n]+?)~(?!~)/g

function normalize(text: string): string {
  return text.replace(SINGLE_TILDE_RE, (_, lead, body) => `${lead}~~${body}~~`)
}

export function renderInlineMd(text: string): string {
  return marked.parseInline(normalize(text), { async: false }) as string
}

export function inlineMdProps(text: string) {
  return { dangerouslySetInnerHTML: { __html: renderInlineMd(text) } }
}
