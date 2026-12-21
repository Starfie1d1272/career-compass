/**
 * Build a completely isolated, self-contained A4 print HTML document from the
 * same compiled RenderModel, shared contact/photo helpers, and safe inline Markdown
 * renderer — free of host themes, chrome, buttons, or evidence badges.
 */
import type { RenderModel } from './models.ts'
import { formatDate, formatDateRange } from './format-date.ts'
import { escapeHtml, renderInlineMd } from './inline-md.ts'
import { DEFAULT_LAYOUT_OPTIONS, resolveLayoutTokens, type LayoutOptions } from './layout.ts'
import { buildHeaderContactParts, isSafeImageSrc } from './resume-parts.ts'
import { getResumeTemplate } from './templates.ts'

export function buildStandalonePrintHtml(
  model: RenderModel,
  layout: LayoutOptions = DEFAULT_LAYOUT_OPTIONS,
): string {
  const template = getResumeTemplate(model.templateId)
  const tokens = resolveLayoutTokens(layout)
  const pageMarginMm = Number(((tokens.page.marginPx * 25.4) / 96).toFixed(2))
  const title = escapeHtml(model.documentTitle || model.header.name || 'Resume')

  const contactParts = buildHeaderContactParts(model.header)
  const contactsHtml = contactParts
    .map((part) =>
      part.href
        ? `<a href="${escapeHtml(part.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(part.label)}</a>`
        : escapeHtml(part.label),
    )
    .join(escapeHtml(template.header.socialSeparator))

  const photoHtml = isSafeImageSrc(model.header.photo)
    ? `<img class="photo" src="${escapeHtml(model.header.photo!.trim())}" alt="${escapeHtml(model.header.name)}" />`
    : ''

  const summaryHtml =
    model.header.summaryItems.length > 0
      ? `<ul class="bullets">${model.header.summaryItems
          .map(
            (b) =>
              `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`,
          )
          .join('')}</ul>`
      : ''

  const sectionsHtml = model.sections
    .map((sec) => {
      const head =
        template.section.mode === 'inline-rule'
          ? `<div class="sec-head inline"><span>${escapeHtml(sec.title)}</span><i class="rule"></i></div>`
          : `<div class="sec-head underline">${escapeHtml(sec.title)}</div>`

      if (sec.variant === 'entries') {
        const items = sec.entries
          .map((entry) => {
            const bullets =
              entry.bulletItems.length > 0
                ? `<ul class="bullets">${entry.bulletItems
                    .map(
                      (b) =>
                        `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`,
                    )
                    .join('')}</ul>`
                : ''
            const kw =
              entry.keywords.length > 0
                ? `<div class="kw">${escapeHtml(entry.keywords.join(template.keywords.separator))}</div>`
                : ''
            return `<article class="entry">
              <div class="entry-head">
                <div><strong>${escapeHtml(entry.title)}</strong>${entry.subtitle ? `<span class="sub">${escapeHtml(entry.subtitle)}</span>` : ''}</div>
                <span class="date">${escapeHtml(formatDateRange(entry.startDate, entry.endDate, model.lang))}</span>
              </div>
              ${bullets}${kw}
            </article>`
          })
          .join('')
        return `<section>${head}<div class="entries">${items}</div></section>`
      }

      if (sec.variant === 'skills') {
        const rows = sec.skills
          .map(
            (s) =>
              `<div class="kv"><strong>${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(s.level)})` : ''}</strong><span>${escapeHtml(s.keywords.join(template.keywords.separator))}</span></div>`,
          )
          .join('')
        return `<section>${head}<div class="stack">${rows}</div></section>`
      }

      if (sec.variant === 'certificates') {
        const rows = sec.certificates
          .map(
            (c) =>
              `<div class="entry-head"><div><strong>${escapeHtml(c.name)}</strong>${c.issuer ? ` · ${escapeHtml(c.issuer)}` : ''}</div><span class="date">${escapeHtml(formatDate(c.date, model.lang))}</span></div>`,
          )
          .join('')
        return `<section>${head}<div class="stack">${rows}</div></section>`
      }

      if (sec.variant === 'awards') {
        const rows = sec.awards
          .map((a) => {
            const bullets =
              a.bulletItems.length > 0
                ? `<ul class="bullets">${a.bulletItems
                    .map(
                      (b) =>
                        `<li><span class="marker">${escapeHtml(template.bullet.marker)}</span><span>${renderInlineMd(b.text)}</span></li>`,
                    )
                    .join('')}</ul>`
                : ''
            return `<article class="entry"><div class="entry-head"><div><strong>${escapeHtml(a.name)}</strong>${a.awarder ? ` · ${escapeHtml(a.awarder)}` : ''}</div><span class="date">${escapeHtml(formatDate(a.date, model.lang))}</span></div>${bullets}</article>`
          })
          .join('')
        return `<section>${head}<div class="entries">${rows}</div></section>`
      }

      const rows = sec.rows
        .map(
          (r) =>
            `<div class="kv"><strong>${escapeHtml(r.label)}</strong><span>${escapeHtml(r.value)}</span></div>`,
        )
        .join('')
      return `<section>${head}<div class="stack">${rows}</div></section>`
    })
    .join('')

  return `<!doctype html>
<html lang="${escapeHtml(model.lang)}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    @page { size: A4 portrait; margin: ${pageMarginMm}mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${template.colors.body};
      font-family: ${model.fontFamily};
      font-size: ${tokens.font.body}px;
      line-height: ${tokens.lineHeight};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .paper {
      width: 100%;
      max-width: ${tokens.page.widthPx}px;
      margin: 0 auto;
      background: #ffffff;
    }
    header {
      display: flex;
      flex-direction: ${template.header.layout === 'stacked' ? 'column' : 'row'};
      justify-content: space-between;
      align-items: ${template.header.layout === 'stacked' ? 'flex-start' : 'flex-end'};
      gap: 10px;
      padding-bottom: 6px;
      border-bottom: 1px solid ${template.colors.ruleLight};
      margin-bottom: 8px;
    }
    .identity { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .photo { width: 56px; height: 70px; object-fit: cover; border-radius: 4px; flex-shrink: 0; }
    h1 {
      margin: 0;
      font-size: ${Math.round(tokens.font.name * template.header.nameScale)}px;
      font-weight: ${template.header.nameWeight};
      color: ${template.colors.name};
      line-height: 1.2;
    }
    .headline { font-size: ${tokens.font.headline}px; color: ${template.colors.meta}; margin-top: 2px; }
    .contacts {
      font-size: ${tokens.font.meta}px;
      color: ${template.colors.meta};
      max-width: ${template.header.contactMaxWidth}px;
      text-align: ${template.header.layout === 'stacked' ? 'left' : 'right'};
    }
    .contacts a, .bullets a { color: inherit; text-decoration: underline; text-decoration-color: ${template.colors.ruleLight}; }
    section { margin-top: ${tokens.sectionGap}px; }
    .sec-head {
      font-size: ${tokens.font.sectionHead}px;
      font-weight: ${template.section.fontWeight};
      letter-spacing: ${template.section.letterSpacing};
      color: ${template.colors.sectionHead};
      margin-bottom: 6px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .sec-head.underline {
      border-bottom: ${template.section.ruleThickness}px solid ${template.colors.rule};
      padding-bottom: 2px;
      text-transform: ${template.section.uppercase ? 'uppercase' : 'none'};
    }
    .sec-head.inline { display: flex; align-items: center; gap: 8px; }
    .sec-head.inline .rule { flex: 1; height: ${template.section.ruleThickness}px; background: ${template.colors.rule}; display: block; }
    .entries { display: flex; flex-direction: column; gap: ${tokens.entryGap}px; }
    .stack { display: flex; flex-direction: column; gap: 3px; }
    .entry { break-inside: avoid; page-break-inside: avoid; }
    .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
    .entry-head strong { color: ${template.colors.entry}; font-weight: ${template.entry.titleWeight}; }
    .sub { font-size: ${tokens.font.meta}px; color: ${template.colors.meta}; margin-left: 8px; }
    .date { font-size: ${tokens.font.meta}px; color: ${template.colors.meta}; white-space: nowrap; }
    .bullets { margin: 2px 0 0; padding: 0; list-style: none; }
    .bullets li { display: flex; gap: 6px; align-items: flex-start; margin-bottom: ${tokens.bulletMarginBottom}px; }
    .bullets .marker { color: ${template.colors.meta}; flex-shrink: 0; }
    .kw { font-size: ${tokens.font.meta - 0.5}px; color: ${template.colors.subtle}; margin-top: 2px; }
    .kv { display: flex; gap: 8px; align-items: baseline; }
    .kv strong { min-width: 110px; color: ${template.colors.entry}; flex-shrink: 0; }
    p, li { orphans: 2; widows: 2; }
  </style>
</head>
<body>
  <main class="paper">
    <header>
      <div class="identity">
        ${photoHtml}
        <div>
          <h1>${escapeHtml(model.header.name)}</h1>
          ${model.header.headline ? `<div class="headline">${escapeHtml(model.header.headline)}</div>` : ''}
        </div>
      </div>
      ${contactsHtml ? `<div class="contacts">${contactsHtml}</div>` : ''}
    </header>
    ${summaryHtml}
    ${sectionsHtml}
  </main>
</body>
</html>`
}
