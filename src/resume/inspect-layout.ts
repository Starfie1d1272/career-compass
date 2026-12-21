import { execFile, execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { compileResumeDocument } from './compiler.ts'
import { buildStandalonePrintHtml } from './export-print-html.ts'
import {
  applyLayoutPreset,
  Paper,
  resolveLayoutTokens,
  type LayoutPresetId,
} from './layout.ts'
import { parseResumeYaml, type ResumeParseIssue } from './schema.ts'

const execFileAsync = promisify(execFile)

export interface OrphanBulletInfo {
  readonly text: string
  readonly lineCount: number
  readonly lastLineRatio: number
}

export interface InspectLayoutOptions {
  readonly resumePath: string
  readonly workspaceRoot?: string
  readonly preset?: LayoutPresetId
  readonly screenshotPath?: string
  readonly env?: NodeJS.ProcessEnv
}

export interface InspectLayoutResult {
  readonly ok: boolean
  readonly browserAvailable?: boolean
  readonly preset: LayoutPresetId
  readonly pageCount?: number
  readonly contentHeightPx?: number
  readonly pageHeightPx: number
  readonly usableHeightPx?: number
  readonly fillRatio?: number
  readonly overflowPx?: number
  readonly orphanBullets?: OrphanBulletInfo[]
  readonly recommendation?: string
  readonly screenshotPath?: string
  readonly message?: string
  readonly errors?: readonly ResumeParseIssue[]
}

const MACOS_CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
] as const

const PATH_CHROME_CANDIDATES = [
  'google-chrome',
  'google-chrome-stable',
  'chromium',
  'chromium-browser',
] as const

export function detectChromeExecutable(env: NodeJS.ProcessEnv = process.env): string | null {
  if (env.CHROME_PATH !== undefined) {
    const explicit = env.CHROME_PATH.trim()
    return explicit && existsSync(explicit) ? explicit : null
  }

  for (const candidate of MACOS_CHROME_CANDIDATES) {
    if (existsSync(candidate)) return candidate
  }

  for (const bin of PATH_CHROME_CANDIDATES) {
    try {
      const out = execFileSync('which', [bin], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim()
      if (out && existsSync(out)) return out
    } catch {
      // not found on PATH
    }
  }

  return null
}

function buildMeasureScript(usableHeightPx: number, pageHeightPx: number): string {
  return `<script>
(async function () {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch (_) {}

  var paper = document.querySelector('.paper');
  var blocks = paper ? Array.from(paper.children) : [];
  var usableHeight = ${usableHeightPx};
  var pageHeight = ${pageHeightPx};

  var metas = blocks.map(function (el, index) {
    var h = Math.max(el.offsetHeight || 0, el.scrollHeight || 0);
    return {
      index: index,
      height: h,
      sectionId: el.dataset ? (el.dataset.sectionId || null) : null
    };
  });

  var units = [];
  var i = 0;
  while (i < metas.length) {
    if (!metas[i].sectionId) {
      units.push({ type: 'single', index: metas[i].index, height: metas[i].height });
      i++;
      continue;
    }
    var sectionId = metas[i].sectionId;
    var indices = [];
    var heights = [];
    while (i < metas.length && metas[i].sectionId === sectionId) {
      indices.push(metas[i].index);
      heights.push(metas[i].height);
      i++;
    }
    var total = heights.reduce(function (a, b) { return a + b; }, 0);
    units.push({ type: 'section', sectionId: sectionId, indices: indices, heights: heights, totalHeight: total });
  }

  var pages = [];
  var pageStartIdx = 0;
  var currentHeight = 0;
  function startNewPage(nextIdx) {
    if (nextIdx > pageStartIdx) pages.push({ startIdx: pageStartIdx, endIdx: nextIdx });
    pageStartIdx = nextIdx;
    currentHeight = 0;
  }

  for (var u = 0; u < units.length; u++) {
    var unit = units[u];
    if (unit.type === 'single') {
      if (unit.index > pageStartIdx && currentHeight + unit.height > usableHeight) {
        startNewPage(unit.index);
      }
      currentHeight += unit.height;
      continue;
    }
    if (currentHeight + unit.totalHeight <= usableHeight) {
      currentHeight += unit.totalHeight;
      continue;
    }
    for (var j = 0; j < unit.indices.length; j++) {
      var idx = unit.indices[j];
      var h = unit.heights[j];
      if (idx > pageStartIdx && currentHeight + h > usableHeight) {
        startNewPage(idx);
      }
      currentHeight += h;
    }
  }
  if (pageStartIdx < metas.length) {
    pages.push({ startIdx: pageStartIdx, endIdx: metas.length });
  }

  var contentHeightPx = Math.round(metas.reduce(function (a, b) { return a + b.height; }, 0));
  var overflowPx = Math.max(0, Math.ceil(contentHeightPx - usableHeight));
  var pageCount = Math.max(1, pages.length);
  if (overflowPx > 0 && pageCount < 2) pageCount = 2;
  var fillRatio = usableHeight > 0 ? Number((contentHeightPx / usableHeight).toFixed(3)) : 0;

  var orphanBullets = [];
  var bulletNodes = document.querySelectorAll('.bullets li > span:last-child');
  for (var b = 0; b < bulletNodes.length; b++) {
    var span = bulletNodes[b];
    var containerWidth = span.getBoundingClientRect().width;
    if (containerWidth <= 0) continue;
    var range = document.createRange();
    range.selectNodeContents(span);
    var rects = Array.from(range.getClientRects()).filter(function (r) { return r.width > 1 && r.height > 1; });
    if (rects.length < 2) continue;
    var lines = [];
    for (var r = 0; r < rects.length; r++) {
      var rect = rects[r];
      var rectTop = rect.top;
      var rectBottom = rect.bottom !== undefined ? rect.bottom : (rect.top + rect.height);
      var midY = (rectTop + rectBottom) / 2;
      var matched = null;
      for (var l = 0; l < lines.length; l++) {
        var line = lines[l];
        var lineHeight = line.bottom - line.top;
        var lineMidY = (line.top + line.bottom) / 2;
        if (Math.abs(midY - lineMidY) <= Math.max(rect.height, lineHeight) * 0.5) {
          matched = line;
          break;
        }
      }
      if (!matched) {
        lines.push({ left: rect.left, right: rect.right, top: rectTop, bottom: rectBottom });
      } else {
        matched.left = Math.min(matched.left, rect.left);
        matched.right = Math.max(matched.right, rect.right);
        matched.top = Math.min(matched.top, rectTop);
        matched.bottom = Math.max(matched.bottom, rectBottom);
      }
    }
    lines.sort(function (a, c) { return a.top - c.top; });
    if (lines.length < 2) continue;
    var last = lines[lines.length - 1];
    var lastWidth = Math.max(0, last.right - last.left);
    var ratio = Number((lastWidth / containerWidth).toFixed(3));
    if (ratio < 0.22 || lastWidth < 96) {
      var text = (span.textContent || '').replace(/\\s+/g, ' ').trim();
      orphanBullets.push({
        text: text.length > 60 ? text.slice(0, 60) + '…' : text,
        lineCount: lines.length,
        lastLineRatio: ratio
      });
    }
  }

  var existing = document.getElementById('__cc_layout_metrics__');
  if (existing) existing.remove();
  var out = document.createElement('script');
  out.id = '__cc_layout_metrics__';
  out.type = 'application/json';
  out.textContent = JSON.stringify({
    pageCount: pageCount,
    contentHeightPx: contentHeightPx,
    pageHeightPx: pageHeight,
    usableHeightPx: usableHeight,
    fillRatio: fillRatio,
    overflowPx: overflowPx,
    orphanBullets: orphanBullets
  });
  document.body.appendChild(out);
})();
</script>`
}

function buildRecommendation(
  pageCount: number,
  overflowPx: number,
  fillRatio: number,
  orphanCount: number,
): string {
  const orphanHint = orphanCount > 0 ? `；另有 ${orphanCount} 条孤行 bullet，建议微调措辞收齐末行` : ''
  if (pageCount > 1 || overflowPx > 0) {
    if (overflowPx > 0) {
      return `超出一页 ${overflowPx}px，建议精简 1–2 句冗余措辞后重跑校验与 inspect-layout，直到默认档刚好 1 页${orphanHint}`
    }
    return `当前分为 ${pageCount} 页，建议精简次要内容后重测，直到默认档刚好 1 页${orphanHint}`
  }
  const pct = Math.round(fillRatio * 100)
  if (fillRatio < 0.8) {
    return `单页占满 ${pct}%（偏空），建议补强旗舰项目的动作与可验证细节至 85–95%${orphanHint}`
  }
  if (orphanCount > 0) {
    return `单页占满 ${pct}%，有 ${orphanCount} 条孤行 bullet，建议微调措辞收齐末行后再交付`
  }
  if (fillRatio >= 0.85) {
    return `单页占满 ${pct}%，0 孤行，可直接交付`
  }
  return `单页占满 ${pct}%，0 孤行，可直接交付（也可适度补充旗舰项目细节至 85–95%）`
}

export async function inspectResumeLayout(
  options: InspectLayoutOptions,
): Promise<InspectLayoutResult> {
  const workspaceRoot = resolve(options.workspaceRoot ?? process.cwd())
  const preset: LayoutPresetId = options.preset ?? 'balanced'
  const absResumePath = isAbsolute(options.resumePath)
    ? options.resumePath
    : resolve(workspaceRoot, options.resumePath)

  if (!existsSync(absResumePath)) {
    return {
      ok: false,
      preset,
      pageHeightPx: Paper.heightPx,
      message: `未找到简历文件：${absResumePath}`,
    }
  }

  const rawYaml = await readFile(absResumePath, 'utf8')
  const parsed = parseResumeYaml(rawYaml)
  if (!parsed.ok) {
    return {
      ok: false,
      preset,
      pageHeightPx: Paper.heightPx,
      errors: parsed.issues,
      message: '简历 YAML 解析或校验失败',
    }
  }

  const chromePath = detectChromeExecutable(options.env)
  if (!chromePath) {
    return {
      ok: true,
      browserAvailable: false,
      preset,
      pageHeightPx: Paper.heightPx,
      message: '未检测到本机 Chrome / Chromium（可通过 CHROME_PATH 指定），已跳过真实渲染测量。',
    }
  }

  const model = compileResumeDocument(parsed.document)
  const layout = applyLayoutPreset(preset)
  const tokens = resolveLayoutTokens(layout)
  const cleanHtml = buildStandalonePrintHtml(model, layout)
  const measuredHtml = cleanHtml.replace(
    '</body>',
    `<style>.paper{min-height:0!important;height:auto!important;}</style>${buildMeasureScript(tokens.page.usableHeightPx, tokens.page.heightPx)}</body>`,
  )

  const tempDir = await mkdtemp(join(tmpdir(), 'cc-inspect-'))
  try {
    const htmlPath = join(tempDir, 'resume-measure.html')
    await writeFile(htmlPath, measuredHtml, 'utf8')
    const fileUrl = pathToFileURL(htmlPath).href

    const { stdout } = await execFileAsync(
      chromePath,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--virtual-time-budget=2000',
        `--window-size=${tokens.page.widthPx},${tokens.page.heightPx}`,
        '--dump-dom',
        fileUrl,
      ],
      { maxBuffer: 16 * 1024 * 1024, timeout: 30_000 },
    )

    const match = stdout.match(
      /<script[^>]*id="__cc_layout_metrics__"[^>]*>([\s\S]*?)<\/script>/i,
    )
    if (!match) {
      return {
        ok: false,
        browserAvailable: true,
        preset,
        pageHeightPx: tokens.page.heightPx,
        message: '未能从无头浏览器 DOM 中读取排版测量结果',
      }
    }

    const rawMetrics = JSON.parse(match[1].trim()) as {
      pageCount: number
      contentHeightPx: number
      pageHeightPx: number
      usableHeightPx: number
      fillRatio: number
      overflowPx: number
      orphanBullets: OrphanBulletInfo[]
    }

    let resolvedScreenshotPath: string | undefined
    if (options.screenshotPath) {
      resolvedScreenshotPath = isAbsolute(options.screenshotPath)
        ? options.screenshotPath
        : resolve(workspaceRoot, options.screenshotPath)
      await mkdir(dirname(resolvedScreenshotPath), { recursive: true })
      const cleanPath = join(tempDir, 'resume-shot.html')
      await writeFile(cleanPath, cleanHtml, 'utf8')
      const shotHeight = Math.max(
        tokens.page.heightPx,
        Math.ceil(rawMetrics.contentHeightPx + tokens.page.marginPx * 2),
      )
      await execFileAsync(
        chromePath,
        [
          '--headless=new',
          '--disable-gpu',
          '--no-sandbox',
          '--hide-scrollbars',
          '--virtual-time-budget=2000',
          `--window-size=${tokens.page.widthPx},${shotHeight}`,
          `--screenshot=${resolvedScreenshotPath}`,
          pathToFileURL(cleanPath).href,
        ],
        { timeout: 30_000 },
      )
    }

    const recommendation = buildRecommendation(
      rawMetrics.pageCount,
      rawMetrics.overflowPx,
      rawMetrics.fillRatio,
      rawMetrics.orphanBullets.length,
    )

    return {
      ok: true,
      browserAvailable: true,
      preset,
      pageCount: rawMetrics.pageCount,
      contentHeightPx: rawMetrics.contentHeightPx,
      pageHeightPx: rawMetrics.pageHeightPx,
      usableHeightPx: rawMetrics.usableHeightPx,
      fillRatio: rawMetrics.fillRatio,
      overflowPx: rawMetrics.overflowPx,
      orphanBullets: rawMetrics.orphanBullets,
      recommendation,
      ...(resolvedScreenshotPath ? { screenshotPath: resolvedScreenshotPath } : {}),
    }
  } finally {
    await rm(tempDir, { recursive: true, force: true })
  }
}
