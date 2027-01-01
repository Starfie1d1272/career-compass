import type { ReactNode } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { isSafeHref } from '../resume/inline-md.ts'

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

const components: Components = {
  a({ href, children }) {
    return href && isSafeHref(href)
      ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
      : <>{children}</>
  },
  img({ src, alt }) {
    return src && isSafeHref(src)
      ? <a href={src} target="_blank" rel="noopener noreferrer">{alt || '图片'}</a>
      : <>{alt}</>
  },
  table({ node: _node, ...props }) {
    return <div className="cc-md-table"><table {...props} /></div>
  },
}

export interface MarkdownReaderProps {
  readonly content: string
}

export function MarkdownReader({ content }: MarkdownReaderProps): ReactNode {
  return <article className="cc-md-reader">
    <Markdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
      {stripFrontmatter(content).body}
    </Markdown>
  </article>
}
