/**
 * Pure inline React renderer for compiled Resume RenderModel.
 * Every visible bullet carries `data-pointer={bullet.pointer}` (raw YAML JSON Pointer)
 * so evidence clicks remain invariant across hidden items, `order` sorting, and pagination.
 *
 * Adapted from career-bank (MIT, commit 8756e38).
 */
import type { CSSProperties, ReactNode } from 'react'
import type { RenderBullet, RenderModel, RenderSection } from './models.ts'
import { formatDate, formatDateRange } from './format-date.ts'
import { inlineMdProps } from './inline-md.ts'
import { DEFAULT_LAYOUT_OPTIONS, resolveLayoutTokens, type LayoutOptions } from './layout.ts'
import { PaginatedPaper } from './PaginatedPaper.tsx'
import type { PaginationMetrics } from './paginate-pack.ts'
import { buildHeaderContactParts, isSafeImageSrc } from './resume-parts.ts'
import { getResumeTemplate, type ResumeTemplateStyle } from './templates.ts'

export type EvidenceStatus = 'verified' | 'needs_review' | 'none'

export interface ResumeRendererProps {
  readonly model: RenderModel
  readonly layout?: LayoutOptions
  /** Optional evidence status map keyed STRICTLY by raw YAML JSON Pointer. */
  readonly pointerStatus?: ReadonlyMap<string, EvidenceStatus>
  /** Currently selected pointer for highlight feedback. */
  readonly activePointer?: string | null
  /** Fired when user clicks a bullet carrying a source pointer. */
  readonly onSelectPointer?: (pointer: string, text: string) => void
  readonly onCopyReference?: (pointer: string) => void
  /** When true, hides all interactive evidence styling for clean PDF printing. */
  readonly printMode?: boolean
  /** Fired after measuring real A4 page packing. */
  readonly onMetricsChange?: (metrics: PaginationMetrics) => void
}

function renderBulletRow(
  bullet: RenderBullet,
  template: ResumeTemplateStyle,
  opts: {
    pointerStatus?: ReadonlyMap<string, EvidenceStatus>
    activePointer?: string | null
    onSelectPointer?: (pointer: string, text: string) => void
    onCopyReference?: (pointer: string) => void
    printMode?: boolean
    bulletMarginBottom?: number
  },
): ReactNode {
  const status = !opts.printMode ? (opts.pointerStatus?.get(bullet.pointer) ?? 'none') : 'none'
  const isActive = !opts.printMode && opts.activePointer === bullet.pointer
  const interactive = !opts.printMode && typeof opts.onSelectPointer === 'function'

  const style: CSSProperties = {
    display: 'flex',
    gap: 6,
    alignItems: 'flex-start',
    marginBottom: opts.bulletMarginBottom ?? 2,
    borderRadius: 3,
    padding: interactive ? '1px 3px' : 0,
    marginLeft: interactive ? -3 : 0,
    cursor: interactive ? 'pointer' : 'default',
  }

  const classNames = !opts.printMode
    ? [
        'dsh-career-bullet',
        interactive ? 'is-interactive' : '',
        isActive ? 'is-active' : '',
        status === 'needs_review' ? 'is-needs-review' : '',
      ]
        .filter(Boolean)
        .join(' ')
    : undefined

  return (
    <li
      key={bullet.pointer}
      className={classNames}
      data-pointer={bullet.pointer}
      data-evidence-status={status}
      style={style}
      onClick={
        interactive
          ? (e) => {
              if (e.currentTarget.ownerDocument.getSelection()?.isCollapsed === false) return
              e.stopPropagation()
              opts.onSelectPointer?.(bullet.pointer, bullet.text)
            }
          : undefined
      }
    >
      <span style={{ color: template.colors.meta, flexShrink: 0 }}>{template.bullet.marker}</span>
      <span style={{ flex: 1, minWidth: 0 }} className="md-inline" {...inlineMdProps(bullet.text)} />
      {interactive && (
        <>
          {opts.onCopyReference && (
            <button
              type="button"
              className="dsh-career-bullet-action is-copy"
              title="复制引用，粘贴回 AI 对话"
              aria-label={`复制引用：${bullet.text}`}
              onClick={(event) => {
                event.stopPropagation()
                opts.onCopyReference?.(bullet.pointer)
              }}
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="8" y="8" width="13" height="13" rx="2.5" />
                <path d="M15.5 5V4.5A2 2 0 0 0 13.5 2.5h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="dsh-career-bullet-action is-source"
            title={status === 'needs_review' ? '查看出处（待核对）' : '查看出处'}
            aria-label={`查看出处：${bullet.text}`}
            onClick={(event) => {
              event.stopPropagation()
              opts.onSelectPointer?.(bullet.pointer, bullet.text)
            }}
          >
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" />
            </svg>
          </button>
        </>
      )}
      {!opts.printMode && status === 'verified' && (
        <span
          className="dsh-career-ev-dot is-verified"
          title="点击查看经历原文出处"
          aria-hidden="true"
        />
      )}
      {!opts.printMode && status === 'needs_review' && (
        <span
          className="dsh-career-ev-dot is-review"
          title="待核对来源"
          aria-hidden="true"
        />
      )}
    </li>
  )
}

function SectionHeading({
  title,
  template,
  fontSize,
}: {
  title: string
  template: ResumeTemplateStyle
  fontSize: number
}): ReactNode {
  if (template.section.mode === 'inline-rule') {
    return (
      <div
        className="sec-head"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 6,
          breakAfter: 'avoid',
          pageBreakAfter: 'avoid',
        }}
      >
        <span
          style={{
            fontSize,
            fontWeight: template.section.fontWeight,
            letterSpacing: template.section.letterSpacing,
            color: template.colors.sectionHead,
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </span>
        <span
          style={{
            flex: 1,
            height: template.section.ruleThickness,
            background: template.colors.rule,
          }}
        />
      </div>
    )
  }

  return (
    <div
      className="sec-head"
      style={{
        fontSize,
        fontWeight: template.section.fontWeight,
        textTransform: template.section.uppercase ? 'uppercase' : 'none',
        letterSpacing: template.section.letterSpacing,
        color: template.colors.sectionHead,
        borderBottom: `${template.section.ruleThickness}px solid ${template.colors.rule}`,
        paddingBottom: 2,
        marginBottom: 6,
        breakAfter: 'avoid',
        pageBreakAfter: 'avoid',
      }}
    >
      {title}
    </div>
  )
}

function subsectionBlock(
  key: string,
  sectionId: string,
  children: ReactNode,
  options: {
    paddingTop?: number
    sectionStart?: boolean
    subsectionId?: string
  } = {},
): ReactNode {
  const { paddingTop = 0, sectionStart = false, subsectionId } = options
  return (
    <div
      key={key}
      className="paginate-block paginate-subsection"
      data-section-id={sectionId}
      data-section-start={sectionStart ? 'true' : undefined}
      data-subsection-id={subsectionId}
      style={paddingTop > 0 ? { paddingTop } : undefined}
    >
      {children}
    </div>
  )
}

function emitSectionBlocks(
  section: RenderSection,
  blocks: ReactNode[],
  lang: string,
  template: ResumeTemplateStyle,
  tokens: ReturnType<typeof resolveLayoutTokens>,
  bulletOpts: Parameters<typeof renderBulletRow>[2],
): void {
  if (section.variant === 'entries') {
    section.entries.forEach((entry, idx) => {
      const isFirst = idx === 0
      blocks.push(
        subsectionBlock(
          `${section.id}-${entry.id}`,
          section.id,
          <>
            {isFirst && (
              <SectionHeading
                title={section.title}
                template={template}
                fontSize={tokens.font.sectionHead}
              />
            )}
            <article>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 10,
                  marginBottom: 2,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: tokens.font.entryTitle,
                      fontWeight: template.entry.titleWeight,
                      color: template.colors.entry,
                    }}
                  >
                    {entry.title}
                  </span>
                  {entry.subtitle && (
                    <span
                      style={{
                        fontSize: tokens.font.meta,
                        fontWeight: template.entry.subtitleWeight,
                        fontStyle: template.entry.subtitleItalic ? 'italic' : 'normal',
                        color: template.colors.meta,
                        marginLeft: 8,
                      }}
                    >
                      {entry.subtitle}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: tokens.font.meta,
                    color: template.colors.meta,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {formatDateRange(entry.startDate, entry.endDate, lang)}
                </span>
              </div>

              {entry.bulletItems.length > 0 && (
                <ul style={{ margin: '2px 0 0', padding: 0, listStyle: 'none' }}>
                  {entry.bulletItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts))}
                </ul>
              )}

              {entry.keywords.length > 0 && (
                <div
                  style={{
                    fontSize: tokens.font.meta - 0.5,
                    color: template.colors.subtle,
                    marginTop: 2,
                  }}
                >
                  {entry.keywords.join(template.keywords.separator)}
                </div>
              )}
            </article>
          </>,
          {
            paddingTop: isFirst ? tokens.sectionGap : tokens.entryGap,
            sectionStart: isFirst,
            subsectionId: `${section.id}-${entry.id}`,
          },
        ),
      )
    })
    return
  }

  if (section.variant === 'skills') {
    section.skills.forEach((skill, idx) => {
      const isFirst = idx === 0
      blocks.push(
        subsectionBlock(
          `${section.id}-skill-${skill.id}`,
          section.id,
          <>
            {isFirst && (
              <SectionHeading
                title={section.title}
                template={template}
                fontSize={tokens.font.sectionHead}
              />
            )}
            <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
              <span
                style={{
                  fontWeight: 600,
                  color: template.colors.entry,
                  minWidth: Math.min(120, template.skill.labelWidth),
                  flexShrink: 0,
                }}
              >
                {skill.name}
                {skill.level ? ` (${skill.level})` : ''}
              </span>
              <span style={{ color: template.colors.body }}>
                {skill.keywords.join(template.keywords.separator)}
              </span>
            </div>
          </>,
          {
            paddingTop: isFirst ? tokens.sectionGap : 3,
            sectionStart: isFirst,
            subsectionId: `${section.id}-skill-${skill.id}`,
          },
        ),
      )
    })
    return
  }

  if (section.variant === 'certificates') {
    section.certificates.forEach((cert, idx) => {
      const isFirst = idx === 0
      blocks.push(
        subsectionBlock(
          `${section.id}-cert-${cert.id}`,
          section.id,
          <>
            {isFirst && (
              <SectionHeading
                title={section.title}
                template={template}
                fontSize={tokens.font.sectionHead}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ color: template.colors.entry }}>
                <strong>{cert.name}</strong>
                {cert.issuer ? ` · ${cert.issuer}` : ''}
              </span>
              <span style={{ fontSize: tokens.font.meta, color: template.colors.meta, whiteSpace: 'nowrap' }}>
                {formatDate(cert.date, lang)}
              </span>
            </div>
          </>,
          {
            paddingTop: isFirst ? tokens.sectionGap : 3,
            sectionStart: isFirst,
            subsectionId: `${section.id}-cert-${cert.id}`,
          },
        ),
      )
    })
    return
  }

  if (section.variant === 'awards') {
    section.awards.forEach((award, idx) => {
      const isFirst = idx === 0
      blocks.push(
        subsectionBlock(
          `${section.id}-award-${award.id}`,
          section.id,
          <>
            {isFirst && (
              <SectionHeading
                title={section.title}
                template={template}
                fontSize={tokens.font.sectionHead}
              />
            )}
            <article>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ color: template.colors.entry }}>
                  <strong>{award.name}</strong>
                  {award.awarder ? ` · ${award.awarder}` : ''}
                </span>
                <span style={{ fontSize: tokens.font.meta, color: template.colors.meta, whiteSpace: 'nowrap' }}>
                  {formatDate(award.date, lang)}
                </span>
              </div>
              {award.bulletItems.length > 0 && (
                <ul style={{ margin: '2px 0 0', padding: 0, listStyle: 'none' }}>
                  {award.bulletItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts))}
                </ul>
              )}
            </article>
          </>,
          {
            paddingTop: isFirst ? tokens.sectionGap : 5,
            sectionStart: isFirst,
            subsectionId: `${section.id}-award-${award.id}`,
          },
        ),
      )
    })
    return
  }

  section.rows.forEach((row, idx) => {
    const isFirst = idx === 0
    blocks.push(
      subsectionBlock(
        `${section.id}-row-${row.id}`,
        section.id,
        <>
          {isFirst && (
            <SectionHeading
              title={section.title}
              template={template}
              fontSize={tokens.font.sectionHead}
            />
          )}
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ fontWeight: 600, color: template.colors.entry, minWidth: 96 }}>
              {row.label}
            </span>
            <span style={{ color: template.colors.body }}>{row.value}</span>
          </div>
        </>,
        {
          paddingTop: isFirst ? tokens.sectionGap : 3,
          sectionStart: isFirst,
          subsectionId: `${section.id}-row-${row.id}`,
        },
      ),
    )
  })
}

export function ResumeRenderer({
  model,
  layout = DEFAULT_LAYOUT_OPTIONS,
  pointerStatus,
  activePointer,
  onSelectPointer,
  onCopyReference,
  printMode = false,
  onMetricsChange,
}: ResumeRendererProps): ReactNode {
  const template = getResumeTemplate(model.templateId)
  const tokens = resolveLayoutTokens(layout)
  const bulletOpts = {
    pointerStatus,
    activePointer,
    onSelectPointer,
    onCopyReference,
    printMode,
    bulletMarginBottom: tokens.bulletMarginBottom,
  }

  const contactParts = buildHeaderContactParts(model.header)
  const photoSrc = isSafeImageSrc(model.header.photo) ? model.header.photo!.trim() : null

  const blocks: ReactNode[] = []

  blocks.push(
    <header
      key="header"
      className="paginate-block"
      style={{
        display: 'flex',
        flexDirection: template.header.layout === 'stacked' ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: template.header.layout === 'stacked' ? 'flex-start' : 'flex-end',
        gap: 10,
        paddingBottom: 6,
        borderBottom: `1px solid ${template.colors.ruleLight}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        {photoSrc && (
          <img
            src={photoSrc}
            alt={model.header.name}
            style={{
              width: 56,
              height: 70,
              objectFit: 'cover',
              borderRadius: 4,
              flexShrink: 0,
            }}
          />
        )}
        <div style={{ minWidth: 0 }}>
          <h1
            style={{
              margin: 0,
              fontSize: Math.round(tokens.font.name * template.header.nameScale),
              fontWeight: template.header.nameWeight,
              color: template.colors.name,
              lineHeight: 1.2,
            }}
          >
            {model.header.name}
          </h1>
          {model.header.headline && (
            <div style={{ fontSize: tokens.font.headline, color: template.colors.meta, marginTop: 2 }}>
              {model.header.headline}
            </div>
          )}
        </div>
      </div>

      {contactParts.length > 0 && (
        <div
          style={{
            fontSize: tokens.font.meta,
            color: template.colors.meta,
            maxWidth: template.header.contactMaxWidth,
            textAlign: template.header.layout === 'stacked' ? 'left' : 'right',
          }}
        >
          {contactParts.map((part, idx) => (
            <span key={`${part.label}-${idx}`}>
              {idx > 0 ? template.header.socialSeparator : null}
              {part.href ? (
                <a
                  href={part.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: template.colors.ruleLight }}
                >
                  {part.label}
                </a>
              ) : (
                part.label
              )}
            </span>
          ))}
        </div>
      )}
    </header>,
  )

  if (model.header.summaryItems.length > 0) {
    blocks.push(
      <div key="summary" className="paginate-block" style={{ paddingTop: 8 }}>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {model.header.summaryItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts))}
        </ul>
      </div>,
    )
  }

  for (const section of model.sections) {
    emitSectionBlocks(section, blocks, model.lang, template, tokens, bulletOpts)
  }

  const measureKey = [
    model.templateId,
    model.documentTitle,
    model.fontFamily,
    model.lang,
    model.header.name,
    model.header.headline,
    model.header.summaryItems.length,
    JSON.stringify(model.header.summaryItems.map((b) => b.text)),
    JSON.stringify(
      model.sections.map((s) => {
        if (s.variant === 'entries') {
          return [s.id, s.title, s.entries.map((e) => [e.id, e.title, e.subtitle, e.bulletItems.map((b) => b.text), e.keywords])]
        }
        if (s.variant === 'skills') {
          return [s.id, s.title, s.skills.map((k) => [k.id, k.name, k.keywords])]
        }
        if (s.variant === 'certificates') {
          return [s.id, s.title, s.certificates.map((c) => [c.id, c.name, c.issuer, c.date])]
        }
        if (s.variant === 'awards') {
          return [s.id, s.title, s.awards.map((a) => [a.id, a.name, a.awarder, a.bulletItems.map((b) => b.text)])]
        }
        return [s.id, s.title, s.rows.map((r) => [r.id, r.label, r.value])]
      }),
    ),
    tokens.font.body,
    tokens.lineHeight,
    tokens.sectionGap,
    tokens.entryGap,
    tokens.bulletMarginBottom,
    tokens.page.marginPx,
  ].join('|')

  return (
    <PaginatedPaper
      fontFamily={model.fontFamily}
      color={template.colors.body}
      fontSize={tokens.font.body}
      lineHeight={tokens.lineHeight}
      page={tokens.page}
      continuationPaddingTop={tokens.continuationPaddingTop}
      ruleLightColor={template.colors.ruleLight}
      templateId={model.templateId}
      measureKey={measureKey}
      printMode={printMode}
      onMetricsChange={onMetricsChange}
    >
      {blocks}
    </PaginatedPaper>
  )
}
