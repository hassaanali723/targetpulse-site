import fs from 'fs'
import path from 'path'
import { localizeHref, type Locale } from '@/lib/i18n/clusters'
import { GLOSSARY_TERMS } from '@/lib/i18n/glossary'

// Blog content lives as markdown files in content/blog/. Adding a post means
// adding a file, no component edits. We render markdown to HTML on the server
// (at build time via generateStaticParams) so every word is in the raw HTML.
//
// The renderer supports exactly the subset these posts use: H2/H3, paragraphs,
// links, bold (used only in table cells), one table, bullet lists,
// ordered lists (<ol><li>), fenced code blocks (<pre class="blog-pre"><code>;
// a ```email fence adds blog-pre-wrap so templates wrap on small screens),
// and figures (a standalone image line, with an optional caption line below it).
// It is deliberately small rather than a full CommonMark implementation.

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog')

export interface PostMeta {
  title: string
  // Optional shorter <title> for search results. The H1, cards and breadcrumb
  // keep `title`. Empty string when the post has none.
  seoTitle: string
  description: string
  slug: string
  date: string // YYYY-MM-DD
  // Optional YYYY-MM-DD of the last substantive edit; falls back to `date`.
  updated: string
  author: string
  keyword: string
  // Optional top banner image, e.g. /blog/catch-all.jpg (file lives in public/).
  // Empty string when the post has no banner.
  image: string
  imageAlt: string
  // Optional per-post CTA band headline (localized posts carry it in frontmatter).
  cta: string
}

export interface TocItem {
  id: string
  text: string
}

export interface Post extends PostMeta {
  contentHtml: string
  // One entry per H2, in document order, for the table of contents.
  toc: TocItem[]
}

export function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(raw)
  if (!match) return { data: {}, body: raw }
  const data: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    data[key] = value
  }
  return { data, body: match[2] }
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const GLOSSARY_DIR = path.join(process.cwd(), 'content', 'glossary')

// True when the glossary term `enSlug` has a written page in `locale`. The
// glossary plans 60 terms but writes them in batches, and every planned term
// already has a URL in CLUSTERS, so a link to an unwritten term would 404.
function glossaryTermWritten(enSlug: string, locale: BlogLocale): boolean {
  const slugs = GLOSSARY_TERMS[enSlug as keyof typeof GLOSSARY_TERMS]
  if (!slugs) return false
  const slug = locale === 'en' ? enSlug : slugs[locale as Exclude<BlogLocale, 'en'>]
  const dir = locale === 'en' ? GLOSSARY_DIR : path.join(GLOSSARY_DIR, locale)
  return !!slug && fs.existsSync(path.join(dir, `${slug}.md`))
}

// External links are nofollow, except to sites we have a link swap with:
// they give us a followed link, so theirs is followed too. Add a domain here
// only for an agreed swap, and remove it if the deal ends.
const FOLLOWED_PARTNER_DOMAINS = [
  'jobbit.uk', // swap agreed 2026-12-11: their AI lead generation guide links us
  'pipecorn.com', // swap agreed 2026-12-17: links us; we link their phone enrichment comparison from the Lusha pricing post
]

function isFollowedPartner(href: string): boolean {
  try {
    const host = new URL(href).hostname.toLowerCase().replace(/^www\./, '')
    return FOLLOWED_PARTNER_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))
  } catch {
    return false
  }
}

// Inline formatting for a single text run: escape, then links, then bold.
// In a localized post, internal links go to the same page in that language
// when it exists; links that stay on an English page are marked hreflang="en".
// A link to a glossary term that is not written yet renders as plain text, and
// becomes a link again on its own once the term's file exists.
function inline(text: string, locale: BlogLocale = 'en'): string {
  let out = escapeHtml(text)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => {
    const external = /^https?:\/\//.test(href)
    if (external) {
      const rel = isFollowedPartner(href) ? 'noopener noreferrer' : 'noopener noreferrer nofollow'
      return `<a href="${href}" class="blog-link" target="_blank" rel="${rel}">${label}</a>`
    }
    const term = /^\/glossary\/([a-z0-9-]+)\/?$/.exec(href.split(/[?#]/)[0])
    if (term && !glossaryTermWritten(term[1], locale)) return label
    const loc = localizeHref(href, locale)
    const lang = loc.localized ? '' : ' hreflang="en"'
    return `<a href="${loc.href}" class="blog-link"${lang}>${label}</a>`
  })
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  // Inline code for SMTP codes and addresses, e.g. `550 5.1.1`. Text is
  // already escaped above, so the contents are safe to wrap as-is.
  out = out.replace(/`([^`]+)`/g, '<code class="blog-code">$1</code>')
  return out
}

function renderTable(lines: string[], locale: BlogLocale): string {
  const rows = lines.map((l) =>
    l.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim()),
  )
  const header = rows[0]
  const body = rows.slice(2) // rows[1] is the |---|---| separator
  const thead =
    '<thead><tr>' + header.map((c) => `<th>${inline(c, locale)}</th>`).join('') + '</tr></thead>'
  const tbody =
    '<tbody>' +
    body
      .map((r) => '<tr>' + r.map((c) => `<td>${inline(c, locale)}</td>`).join('') + '</tr>')
      .join('') +
    '</tbody>'
  return `<div class="blog-table-wrap"><table class="blog-table">${thead}${tbody}</table></div>`
}

// Lines of one paragraph are joined with a space, except in Japanese, where a
// space between two Japanese characters shows as a gap (e.g. a bold FAQ
// question line followed by its answer line).
const CJK_RE = /[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/
function joinLines(lines: string[], locale: BlogLocale): string {
  if (locale !== 'ja') return lines.join(' ')
  return lines.reduce((acc, line) => {
    if (!acc) return line
    const last = acc.replace(/\*+$/, '').slice(-1)
    const first = line.replace(/^\*+/, '').charAt(0)
    return acc + (CJK_RE.test(last) || CJK_RE.test(first) ? '' : ' ') + line
  }, '')
}

// A standalone image line, optionally followed by a caption line.
const IMAGE_RE = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/

function renderFigure(lines: string[], locale: BlogLocale): string {
  const m = IMAGE_RE.exec(lines[0].trim())
  if (!m) return `<p>${inline(joinLines(lines, locale), locale)}</p>`
  const alt = escapeHtml(m[1]).replace(/"/g, '&quot;')
  const src = m[2].trim()
  const caption = joinLines(lines.slice(1), locale).trim()
  const cap = caption ? `<figcaption>${inline(caption, locale)}</figcaption>` : ''
  return `<figure class="blog-figure"><img src="${src}" alt="${alt}" loading="lazy" />${cap}</figure>`
}

// Stable, URL-safe anchor id from heading text (e.g. "1. What a catch-all" ->
// "1-what-a-catch-all"). Collisions are suffixed -2, -3, ... within a post.
// Turkish letters become their ASCII base so heading anchors keep the word
// (Örnek -> ornek). Other locales keep the original behaviour.
const TR_ASCII: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', i̇: 'i', ö: 'o', ş: 's', ü: 'u' }
function slugify(text: string, locale?: BlogLocale): string {
  const base = locale === 'tr' ? text.toLocaleLowerCase('tr').replace(/i̇|[çğıöşü]/g, (ch) => TR_ASCII[ch] ?? ch) : text
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const isBullet = (l: string): boolean => l.trim().startsWith('- ')
const isOrdered = (l: string): boolean => /^\d+\.\s+/.test(l.trim())

function splitBlocks(body: string): string[] {
  const lines = body.replace(/\r\n/g, '\n').trim().split('\n')
  const blocks: string[] = []
  let current: string[] = []
  let inCode = false

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      if (!inCode) {
        if (current.length > 0) {
          blocks.push(current.join('\n'))
          current = []
        }
        inCode = true
        current.push(line)
      } else {
        current.push(line)
        blocks.push(current.join('\n'))
        current = []
        inCode = false
      }
      continue
    }

    if (inCode) {
      current.push(line)
      continue
    }

    if (line.trim() === '') {
      if (current.length > 0) {
        blocks.push(current.join('\n'))
        current = []
      }
      continue
    }

    if (current.length > 0) {
      const currentIsBullet = isBullet(current[0])
      const currentIsOrdered = isOrdered(current[0])
      const lineIsBullet = isBullet(line)
      const lineIsOrdered = isOrdered(line)
      const currentIsHeading = current[0].trim().startsWith('#')
      const lineIsHeading = line.trim().startsWith('#')
      const currentIsTable = current[0].trim().startsWith('|')
      const lineIsTable = line.trim().startsWith('|')

      if (
        currentIsHeading ||
        lineIsHeading ||
        (lineIsBullet && !currentIsBullet) ||
        (lineIsOrdered && !currentIsOrdered) ||
        ((currentIsBullet || currentIsOrdered) && !lineIsBullet && !lineIsOrdered) ||
        (lineIsTable && !currentIsTable) ||
        (currentIsTable && !lineIsTable)
      ) {
        blocks.push(current.join('\n'))
        current = []
      }
    }

    current.push(line)
  }

  if (current.length > 0) {
    blocks.push(current.join('\n'))
  }

  return blocks
}

export function renderMarkdown(body: string, locale: BlogLocale): { html: string; toc: TocItem[] } {
  const blocks = splitBlocks(body)
  const html: string[] = []
  const toc: TocItem[] = []
  const used = new Set<string>()
  const uniqueId = (raw: string): string => {
    const base = slugify(raw, locale) || 'section'
    let id = base
    let n = 2
    while (used.has(id)) id = `${base}-${n++}`
    used.add(id)
    return id
  }
  for (const block of blocks) {
    const lines = block.split('\n')
    if (lines[0].trim().startsWith('```')) {
      const codeLines = lines.slice(1, lines[lines.length - 1].trim().startsWith('```') ? -1 : undefined)
      const lang = lines[0].trim().slice(3).trim()
      if (lang === 'youtube') {
        const videoId = codeLines[0]?.trim() || ''
        const caption = codeLines.slice(1).join(' ').trim()
        const capHtml = caption ? `<div class="blog-video-caption">${inline(caption, locale)}</div>` : ''
        html.push(
          `<div class="blog-video-wrap"><div class="blog-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(videoId)}" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>${capHtml}</div>`
        )
      } else {
        // ```email marks prose (email templates): it wraps instead of scrolling sideways.
        const cls = lang === 'email' ? 'blog-pre blog-pre-wrap' : 'blog-pre'
        html.push(`<pre class="${cls}"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
      }
    } else if (block.startsWith('### ')) {
      const raw = block.slice(4).trim()
      html.push(`<h3 id="${uniqueId(raw)}">${inline(raw, locale)}</h3>`)
    } else if (block.startsWith('## ')) {
      const raw = block.slice(3).trim()
      const id = uniqueId(raw)
      toc.push({ id, text: raw })
      html.push(`<h2 id="${id}">${inline(raw, locale)}</h2>`)
    } else if (IMAGE_RE.test(lines[0].trim())) {
      html.push(renderFigure(lines, locale))
    } else if (lines.every((l) => l.trim().startsWith('|'))) {
      html.push(renderTable(lines, locale))
    } else if (lines.every(isBullet)) {
      const items = lines.map((l) => `<li>${inline(l.trim().slice(2), locale)}</li>`).join('')
      html.push(`<ul>${items}</ul>`)
    } else if (lines.every(isOrdered)) {
      const items = lines
        .map((l) => `<li>${inline(l.trim().replace(/^\d+\.\s+/, ''), locale)}</li>`)
        .join('')
      html.push(`<ol>${items}</ol>`)
    } else {
      html.push(`<p>${inline(joinLines(lines, locale), locale)}</p>`)
    }
  }
  return { html: html.join('\n'), toc }
}

// Localized posts live in a subfolder per language (content/blog/it/...,
// content/blog/pt-br/...). The English functions read the top level only:
// readdirSync lists the subfolders as directory entries without ".md", so
// they are filtered out.
export type BlogLocale = Locale
function postsDir(locale: BlogLocale): string {
  return locale === 'en' ? POSTS_DIR : path.join(POSTS_DIR, locale)
}

export function getPostSlugs(locale: BlogLocale = 'en'): string[] {
  const dir = postsDir(locale)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

export function getPostBySlug(slug: string, locale: BlogLocale = 'en'): Post | null {
  const file = path.join(postsDir(locale), `${slug}.md`)
  if (!fs.existsSync(file)) return null
  const raw = fs.readFileSync(file, 'utf8')
  const { data, body } = parseFrontmatter(raw)
  const { html, toc } = renderMarkdown(body, locale)
  return {
    title: data.title || slug,
    seoTitle: data.seoTitle || '',
    description: data.description || '',
    slug: data.slug || slug,
    date: data.date || '',
    updated: data.updated || '',
    author: data.author || '',
    keyword: data.keyword || '',
    image: data.image || '',
    imageAlt: data.imageAlt || '',
    cta: data.cta || '',
    contentHtml: html,
    toc,
  }
}

export function getAllPosts(locale: BlogLocale = 'en'): PostMeta[] {
  return getPostSlugs(locale)
    .map((slug) => {
      const p = getPostBySlug(slug, locale)
      if (!p) return null
      const { contentHtml, toc, ...meta } = p
      return meta
    })
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

/** Reads the width and height of an image file in public/ synchronously from its header. */
export function getImageDimensions(urlPath: string): { width: number; height: number } {
  try {
    const clean = urlPath.replace(/^\//, '')
    const full = path.join(process.cwd(), 'public', clean)
    if (fs.existsSync(full)) {
      const buf = fs.readFileSync(full)
      if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47) {
        return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
      }
      if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
        const type = buf.toString('ascii', 12, 16)
        if (type === 'VP8X' && buf.length >= 30) {
          const width = 1 + buf.readUIntLE(24, 3)
          const height = 1 + buf.readUIntLE(27, 3)
          return { width, height }
        }
        if (type === 'VP8 ' && buf.length >= 30) {
          const width = buf.readUInt16LE(26) & 0x3fff
          const height = buf.readUInt16LE(28) & 0x3fff
          return { width, height }
        }
        if (type === 'VP8L' && buf.length >= 25) {
          const b1 = buf[21]
          const b2 = buf[22]
          const b3 = buf[23]
          const b4 = buf[24]
          const width = 1 + (((b2 & 0x3f) << 8) | b1)
          const height = 1 + (((b4 & 0xf) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6))
          return { width, height }
        }
      }
    }
  } catch {}
  return urlPath.includes('og-card') ? { width: 1200, height: 630 } : { width: 1600, height: 840 }
}
