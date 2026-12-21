import type { ReactNode } from 'react'
import { inlineMdProps } from '../resume/inline-md.ts'

function stripFrontmatter(markdown: string): { frontmatter: string | null; body: string } {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { frontmatter: null, body: markdown }
  return { frontmatter: match[1], body: markdown.slice(match[0].length) }
}

export function extractMarkdownTitle(markdown: string, fallback: string): string {
  const { frontmatter, body } = stripFrontmatter(markdown)
  if (frontmatter) {
    const titleMatch = frontmatter.match(/^\s*title\s*:\s*(.+?)\s*$/m)
    if (titleMatch) {
      let title = titleMatch[1].trim()
      if (
        (title.startsWith('"') && title.endsWith('"')) ||
        (title.startsWith("'") && title.endsWith("'"))
      ) {
        title = title.slice(1, -1).trim()
      }
      if (title) return title
    }
  }
  const headingMatch = body.match(/^\s*#\s+(.+?)\s*$/m)
  if (headingMatch?.[1]) {
    return headingMatch[1].trim()
  }
  return fallback
}

/**
 * Turn bare http(s) URLs into Markdown links without touching existing `[label](url)` links
 * or inline code spans, then render safely via shared `inlineMdProps`.
 */
function autoLinkBareUrls(line: string): string {
  const protectedTokens: string[] = []
  let out = line.replace(/`[^`\n]+`|\[[^\]]+\]\([^)\s]+\)/g, (token) => {
    const idx = protectedTokens.length
    protectedTokens.push(token)
    return `\u0000PROT${idx}\u0000`
  })
  out = out.replace(/https?:\/\/[^\s<>)\]]+/g, (rawUrl) => {
    const trimmed = rawUrl.replace(/[.,;:!?，。；：！？]+$/, '')
    const trailing = rawUrl.slice(trimmed.length)
    return `[${trimmed}](${trimmed})${trailing}`
  })
  return out.replace(/\u0000PROT(\d+)\u0000/g, (_, idx: string) => protectedTokens[Number(idx)] ?? '')
}

type Block =
  | { kind: 'heading'; level: 1 | 2 | 3 | 4; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'blockquote'; lines: string[] }
  | { kind: 'code'; lang: string; code: string }
  | { kind: 'hr' }
  | { kind: 'paragraph'; text: string }

function parseBlocks(markdown: string): Block[] {
  const { body } = stripFrontmatter(markdown)
  const lines = body.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []

  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    // Fenced code block
    const fence = trimmed.match(/^```([\w-]*)\s*$/)
    if (fence) {
      const lang = fence[1] ?? ''
      const codeLines: string[] = []
      i += 1
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i])
        i += 1
      }
      if (i < lines.length) i += 1
      blocks.push({ kind: 'code', lang, code: codeLines.join('\n') })
      continue
    }

    // Heading
    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/)
    if (heading) {
      blocks.push({
        kind: 'heading',
        level: heading[1].length as 1 | 2 | 3 | 4,
        text: heading[2].trim(),
      })
      i += 1
      continue
    }

    // Horizontal rule
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ kind: 'hr' })
      i += 1
      continue
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      blocks.push({ kind: 'blockquote', lines: quoteLines })
      continue
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''))
        i += 1
      }
      blocks.push({ kind: 'ul', items })
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i += 1
      }
      blocks.push({ kind: 'ol', items })
      continue
    }

    // Paragraph
    const paraLines: string[] = []
    while (i < lines.length) {
      const cur = lines[i].trim()
      if (
        !cur ||
        /^```/.test(cur) ||
        /^#{1,4}\s+/.test(cur) ||
        /^(?:-{3,}|\*{3,}|_{3,})$/.test(cur) ||
        cur.startsWith('>') ||
        /^[-*+]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur)
      ) {
        break
      }
      paraLines.push(cur)
      i += 1
    }
    blocks.push({ kind: 'paragraph', text: paraLines.join(' ') })
  }

  return blocks
}

export interface MarkdownReaderProps {
  readonly content: string
}

export function MarkdownReader({ content }: MarkdownReaderProps): ReactNode {
  const blocks = parseBlocks(content)

  return (
    <article className="cc-md-reader">
      {blocks.map((block, idx) => {
        switch (block.kind) {
          case 'heading': {
            const props = inlineMdProps(autoLinkBareUrls(block.text))
            if (block.level === 1) return <h1 key={idx} {...props} />
            if (block.level === 2) return <h2 key={idx} {...props} />
            if (block.level === 3) return <h3 key={idx} {...props} />
            return <h4 key={idx} {...props} />
          }
          case 'ul':
            return (
              <ul key={idx}>
                {block.items.map((item, j) => (
                  <li key={j} {...inlineMdProps(autoLinkBareUrls(item))} />
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={idx}>
                {block.items.map((item, j) => (
                  <li key={j} {...inlineMdProps(autoLinkBareUrls(item))} />
                ))}
              </ol>
            )
          case 'blockquote':
            return (
              <blockquote key={idx}>
                {block.lines.map((line, j) => (
                  <p key={j} {...inlineMdProps(autoLinkBareUrls(line))} />
                ))}
              </blockquote>
            )
          case 'code':
            return (
              <pre key={idx}>
                <code>{block.code}</code>
              </pre>
            )
          case 'hr':
            return <hr key={idx} />
          case 'paragraph':
            return <p key={idx} {...inlineMdProps(autoLinkBareUrls(block.text))} />
        }
      })}
    </article>
  )
}
