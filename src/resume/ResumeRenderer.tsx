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
  /** When true, hides all interactive evidence styling for clean PDF printing. */
  readonly printMode?: boolean
}

function renderBulletRow(
  bullet: RenderBullet,
  template: ResumeTemplateStyle,
  opts: {
    pointerStatus?: ReadonlyMap<string, EvidenceStatus>
    activePointer?: string | null
    onSelectPointer?: (pointer: string, text: string) => void
    printMode?: boolean
  },
): ReactNode {
  const status = !opts.printMode ? (opts.pointerStatus?.get(bullet.pointer) ?? 'none') : 'none'
  const isActive = !opts.printMode && opts.activePointer === bullet.pointer
  const interactive = !opts.printMode && typeof opts.onSelectPointer === 'function'

  const style: CSSProperties = {
    display: 'flex',
    gap: 6,
    alignItems: 'flex-start',
    marginBottom: 2,
    borderRadius: 3,
    padding: interactive ? '1px 3px' : 0,
    marginLeft: interactive ? -3 : 0,
    cursor: interactive ? 'pointer' : 'default',
    backgroundColor: isActive
      ? 'rgba(37, 99, 235, 0.10)'
      : status === 'needs_review'
        ? 'rgba(217, 119, 6, 0.08)'
        : 'transparent',
    outline: isActive ? '1px solid rgba(37, 99, 235, 0.45)' : 'none',
  }

  return (
    <li
      key={bullet.pointer}
      data-pointer={bullet.pointer}
      data-evidence-status={status}
      style={style}
      onClick={
        interactive
          ? (e) => {
              e.stopPropagation()
              opts.onSelectPointer?.(bullet.pointer, bullet.text)
            }
          : undefined
      }
    >
      <span style={{ color: template.colors.meta, flexShrink: 0 }}>{template.bullet.marker}</span>
      <span style={{ flex: 1, minWidth: 0 }} className="md-inline" {...inlineMdProps(bullet.text)} />
      {!opts.printMode && status === 'verified' && (
        <span
          title="已有来源摘录"
          style={{
            fontSize: 9,
            color: '#166534',
            background: '#dcfce7',
            borderRadius: 3,
            padding: '0 4px',
            flexShrink: 0,
            lineHeight: '15px',
          }}
        >
          证
        </span>
      )}
      {!opts.printMode && status === 'needs_review' && (
        <span
          title="待核对来源"
          style={{
            fontSize: 9,
            color: '#92400e',
            background: '#fef3c7',
            borderRadius: 3,
            padding: '0 4px',
            flexShrink: 0,
            lineHeight: '15px',
          }}
        >
          ?
        </span>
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

function renderSection(
  section: RenderSection,
  lang: string,
  template: ResumeTemplateStyle,
  tokens: ReturnType<typeof resolveLayoutTokens>,
  bulletOpts: Parameters<typeof renderBulletRow>[2],
): ReactNode {
  return (
    <section
      key={section.id}
      data-section-id={section.id}
      style={{ marginTop: tokens.sectionGap }}
    >
      <SectionHeading title={section.title} template={template} fontSize={tokens.font.sectionHead} />

      {section.variant === 'entries' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.entryGap }}>
          {section.entries.map((entry) => (
            <article key={entry.id} className="paginate-subsection">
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
          ))}
        </div>
      )}

      {section.variant === 'skills' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {section.skills.map((skill) => (
            <div key={skill.id} style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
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
          ))}
        </div>
      )}

      {section.variant === 'certificates' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {section.certificates.map((cert) => (
            <div key={cert.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ color: template.colors.entry }}>
                <strong>{cert.name}</strong>
                {cert.issuer ? ` · ${cert.issuer}` : ''}
              </span>
              <span style={{ fontSize: tokens.font.meta, color: template.colors.meta, whiteSpace: 'nowrap' }}>
                {formatDate(cert.date, lang)}
              </span>
            </div>
          ))}
        </div>
      )}

      {section.variant === 'awards' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {section.awards.map((award) => (
            <article key={award.id} className="paginate-subsection">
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
          ))}
        </div>
      )}

      {section.variant === 'langAndInterests' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {section.rows.map((row) => (
            <div key={row.id} style={{ display: 'flex', gap: 8 }}>
              <span style={{ fontWeight: 600, color: template.colors.entry, minWidth: 96 }}>
                {row.label}
              </span>
              <span style={{ color: template.colors.body }}>{row.value}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export function ResumeRenderer({
  model,
  layout = DEFAULT_LAYOUT_OPTIONS,
  pointerStatus,
  activePointer,
  onSelectPointer,
  printMode = false,
}: ResumeRendererProps): ReactNode {
  const template = getResumeTemplate(model.templateId)
  const tokens = resolveLayoutTokens(layout)
  const bulletOpts = { pointerStatus, activePointer, onSelectPointer, printMode }

  const contactParts = buildHeaderContactParts(model.header)
  const photoSrc = isSafeImageSrc(model.header.photo) ? model.header.photo!.trim() : null

  return (
    <div
      className="dsh-career-paper paper"
      data-template={model.templateId}
      style={{
        width: '100%',
        maxWidth: tokens.page.widthPx,
        minHeight: tokens.page.heightPx,
        margin: '0 auto',
        padding: tokens.page.marginPx,
        boxSizing: 'border-box',
        background: '#ffffff',
        color: template.colors.body,
        fontFamily: model.fontFamily,
        fontSize: tokens.font.body,
        lineHeight: tokens.lineHeight,
        boxShadow: printMode ? 'none' : '0 2px 12px rgba(15, 23, 42, 0.10)',
      }}
    >
      <header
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
      </header>

      {model.header.summaryItems.length > 0 && (
        <ul style={{ margin: '8px 0 0', padding: 0, listStyle: 'none' }}>
          {model.header.summaryItems.map((bullet) => renderBulletRow(bullet, template, bulletOpts))}
        </ul>
      )}

      {model.sections.map((section) =>
        renderSection(section, model.lang, template, tokens, bulletOpts),
      )}
    </div>
  )
}
