// Single source of truth for every URL across the five sitemaps.
//
// Split behind a sitemap index so Search Console reports indexing per section.
// One flat 330-URL sitemap gave no signal about which sections were failing;
// separately, a section that stops being crawled is visible immediately.
//
// lastmod values are genuine content-change dates carried over from the
// previous single sitemap, kept per page. They are never build time: a
// build-time lastmod claims every page changed on every deploy, which teaches
// Google to ignore the field. Where no real date exists the element is omitted.
import { MIMECAST_PAGE_LIVE } from '@/lib/flags'
import { allPairs } from '@/lib/compare'
import { ZAPIER_APPS } from '@/lib/zapierApps'
import { BATCH3_SLUGS } from '@/lib/comparePairs'
import { CMP_L10N_PAIRS } from '@/lib/i18n/comparePairsL10n'
import { isAltIndexed, isCompareIndexed, isZapierIndexed, pastSitemapGrace } from '@/lib/indexPolicy'
import { getAllPosts } from '@/lib/blog'
import { getAllTerms } from '@/lib/glossary'
import { GLOSSARY_HUB } from '@/lib/i18n/glossary'
import { CLUSTERS, italianUrls, localeUrls, type Cluster } from '@/lib/i18n/clusters'

export const SITE = 'https://giggal.ai'

// The six homes were rebuilt on this date (new sections and copy, plan 16);
// their lastmod moves here, every other page keeps its own date.
const HOMES_REDESIGNED = '2026-09-27'

export interface SitemapEntry {
  path: string
  lastModified?: string
  // Optional <priority>, set only on the six main pages below. Google says it
  // ignores this tag; it is kept to match the old targetpulse.net sitemap.
  priority?: string
}

// ── core ────────────────────────────────────────────────────────────────
// /sign-up is the marketing landing page on this domain. The app's own sign-up
// lives on emailverifier.giggal.ai — different host, different content, no
// canonical relationship — so it is not a duplicate and is not listed here.
export function coreEntries(): SitemapEntry[] {
  return [
    // 2026-09-13: title, H1 and copy retarget (plans/07 in targetpulse-seo).
    // 2026-09-14: hero retarget off SEG onto bulk (plans/09).
    { path: '', lastModified: HOMES_REDESIGNED, priority: '1' },
    { path: '/catch-all-verification', lastModified: '2026-09-13', priority: '0.85' },
    { path: '/use-cases/b2b-lead-enrichment', lastModified: '2026-11-19', priority: '0.85' },
    { path: '/use-cases/outreach-email-deliverability', lastModified: '2026-11-15', priority: '0.85' },
    { path: '/use-cases/safeguarding-domain-health', lastModified: '2026-11-17', priority: '0.85' },
    { path: '/use-cases/crm-data-cleaning', lastModified: '2026-12-08', priority: '0.85' },
    { path: '/use-cases/email-warmup-deliverability', lastModified: '2026-11-18', priority: '0.85' },
    { path: '/use-cases/spam-suspension-resolution', lastModified: '2026-11-18', priority: '0.85' },
    { path: '/use-cases/email-list-scrubbing', lastModified: '2026-11-19', priority: '0.85' },
    { path: '/use-cases/prevent-fake-signups', lastModified: '2026-11-19', priority: '0.85' },
    { path: '/email-types', lastModified: '2026-12-10', priority: '0.85' },
    { path: '/email-types/no-reply-emails', lastModified: '2026-12-10', priority: '0.85' },
    { path: '/email-types/ai-managed-mailboxes', lastModified: '2026-12-10', priority: '0.85' },
    { path: '/email-types/email-abuse', lastModified: '2026-12-10', priority: '0.85' },
    { path: '/seg-email-verification', lastModified: '2026-08-02' },
    ...(MIMECAST_PAGE_LIVE
      ? [{ path: '/mimecast-email-verification', lastModified: '2026-08-02' }]
      : []),
    { path: '/email-checker', lastModified: '2026-09-18' },
    { path: '/bounce-email-checker', lastModified: '2026-11-29' },
    { path: '/active-email-checker', lastModified: '2026-11-29' },
    { path: '/fake-email-checker', lastModified: '2026-11-29' },
    { path: '/email-header-analyzer', lastModified: '2026-11-28' },
    { path: '/spf-flattener', lastModified: '2026-11-28' },
    { path: '/role-account-checker', lastModified: '2026-11-28' },
    { path: '/ip-reputation-checker', lastModified: '2026-11-28' },
    { path: '/dmarc-checker', lastModified: '2026-11-28' },
    { path: '/dkim-checker', lastModified: '2026-11-28' },
    { path: '/whois-lookup', lastModified: '2026-12-01' },
    { path: '/enterprise', lastModified: '2026-12-07' },
    { path: '/disposable-email-checker', lastModified: '2026-10-02' },
    { path: '/disposable-email-providers', lastModified: '2026-10-02' },
    { path: '/free-email-providers', lastModified: '2026-10-12' },
    { path: '/email-extractor', lastModified: '2026-10-12' },
    { path: '/dkim-generator', lastModified: '2026-10-07' },
    { path: '/dmarc-generator', lastModified: '2026-10-12' },
    { path: '/mx-lookup', lastModified: '2026-10-12' },
    { path: '/spf-checker', lastModified: '2026-10-12' },
    { path: '/gmail-plus-addressing', lastModified: '2026-10-13' },
    { path: '/bounce-rate-calculator', lastModified: '2026-10-13' },
    { path: '/cold-email-campaign-calculator', lastModified: '2026-11-26' },
    { path: '/email-permutator', lastModified: '2026-10-08' },
    { path: '/bimi-generator', lastModified: '2026-10-08' },
    { path: '/spam-word-checker', lastModified: '2026-10-08' },
    { path: '/email-signature-generator', lastModified: '2026-10-08' },
    { path: '/email-deliverability-test', lastModified: '2026-12-16' },
    { path: '/blacklist-checker', lastModified: '2026-12-16' },
    { path: '/bimi-checker', lastModified: '2026-12-16' },
    { path: '/reverse-email-lookup', lastModified: '2026-12-16' },
    { path: '/duplicate-email-remover', lastModified: '2026-12-16' },
    { path: '/bulk-email-verifier', lastModified: '2026-10-12' },
    { path: '/email-list-cleaning', lastModified: '2026-12-08' },
    { path: '/email-verification-api', lastModified: '2026-12-08' },
    { path: '/email-validation-api', lastModified: '2026-10-01' },
    { path: '/mcp', lastModified: '2026-10-16' },
    { path: '/directory/outgrow', lastModified: '2026-12-22', priority: '0.85' },
    { path: '/directory/mailerlite', lastModified: '2026-12-25', priority: '0.85' },
    // API reference. Kept in the sitemap — the URL set is unchanged from the
    // previous single sitemap, only regrouped.
    { path: '/public/docs', lastModified: '2026-09-13' },
    { path: '/pricing', lastModified: '2026-09-13', priority: '0.9' },
    { path: '/sign-up', lastModified: '2026-07-21', priority: '0.95' },
    { path: '/affiliates', lastModified: '2026-09-13', priority: '0.9' },
    { path: '/contact-us', lastModified: '2026-07-21', priority: '0.6' },
    { path: '/privacy-policy', lastModified: '2026-02-04' },
    { path: '/terms-of-service', lastModified: '2026-10-22' },
    { path: '/refund-policy', lastModified: '2026-10-22' },
  ]
}

// ── alternatives ────────────────────────────────────────────────────────
// Per-brand release dates, preserved verbatim from the previous sitemap.
const ALT_DATES: Record<string, string> = {
  zerobounce: '2026-09-13',
  neverbounce: '2026-09-13',
  bounceban: '2026-08-06',
  millionverifier: '2026-08-06',
  reoon: '2026-08-06',
  debounce: '2026-08-06',
  bouncer: '2026-08-12',
  emailable: '2026-08-12',
  clearout: '2026-08-12',
  kickbox: '2026-08-12',
  emaillistverify: '2026-08-12',
  myemailverifier: '2026-11-27',
  briteverify: '2026-08-12',
  scrubby: '2026-11-27',
  quickemailverification: '2026-11-27',
  mailfloss: '2026-11-27',
  bounceless: '2026-11-27',
  hunter: '2026-08-12',
  snovio: '2026-08-12',
  apollo: '2026-08-12',
  findymail: '2026-11-27',
  leadmagic: '2026-11-27',
  allegrow: '2026-11-27',
  listmint: '2026-11-27',
  anymailfinder: '2026-11-27',
  no2bounce: '2026-11-27',
  instantly: '2026-08-21',
  prospeo: '2026-12-16',
  verifalia: '2026-12-16',
  captainverify: '2026-12-16',
  cognism: '2026-12-16',
  emailhippo: '2026-12-16',
}

export function alternativesEntries(): SitemapEntry[] {
  return [
    { path: '/alternatives', lastModified: '2026-08-21' },
    ...Object.entries(ALT_DATES)
      .filter(([slug]) => !pastSitemapGrace() || isAltIndexed(slug))
      .map(([slug, lastModified]) => ({
        path: `/${slug}-alternative`,
        lastModified,
      })),
  ]
}

// ── compare ─────────────────────────────────────────────────────────────
export function compareEntries(): SitemapEntry[] {
  // Noindexed pairs stay listed for one crawl cycle after the noindex ships,
  // then leave (lib/indexPolicy.ts).
  const drop = pastSitemapGrace()
  return [
    { path: '/compare', lastModified: '2026-11-27' },
    ...allPairs()
      .filter(({ a, b }) => !drop || isCompareIndexed(`${a}-vs-${b}`))
      .map(({ a, b }) => ({
        path: `/compare/${a}-vs-${b}`,
        lastModified: BATCH3_SLUGS.has(`${a}-vs-${b}`) ? '2026-11-27' : '2026-08-16',
      })),
  ]
}

// ── integrations ────────────────────────────────────────────────────────
export function integrationsEntries(): SitemapEntry[] {
  return [
    { path: '/integrations', lastModified: '2026-10-16' },
    { path: '/integrations/zapier', lastModified: '2026-10-16' },
    { path: '/integrations/n8n', lastModified: '2026-10-16' },
    { path: '/integrations/hubspot', lastModified: '2026-10-16' },
    ...ZAPIER_APPS.filter((a) => !pastSitemapGrace() || isZapierIndexed(a.slug)).map((a) => ({
      path: `/integrations/zapier/${a.slug}`,
      lastModified: '2026-08-14',
    })),
  ]
}

// ── blog ────────────────────────────────────────────────────────────────
export function blogEntries(): SitemapEntry[] {
  const posts = getAllPosts()
  // The index's real last-change date is the newest post's date. Omitted rather
  // than faked when there are no posts.
  const newest = posts.reduce<string | undefined>((max, p) => {
    const d = p.updated || p.date
    return d && (!max || d > max) ? d : max
  }, undefined)
  return [
    { path: '/blog', lastModified: newest },
    ...posts.map((p) => ({
      path: `/blog/${p.slug}`,
      lastModified: p.updated || p.date || undefined,
    })),
  ]
}

// ── glossary ────────────────────────────────────────────────────────────
// The English glossary. Each term carries its own date; the hub carries the
// newest term's date. Localized terms are listed in their language's sitemap.
export function glossaryEntries(): SitemapEntry[] {
  const terms = getAllTerms()
  const newest = terms.map((t) => t.updated || t.date).sort().pop()
  return [
    { path: GLOSSARY_HUB.en, lastModified: newest },
    ...terms.map((t) => ({ path: `${GLOSSARY_HUB.en}/${t.slug}`, lastModified: t.updated || t.date || undefined })),
  ]
}

// ── verify-for (cold email sequencers) ──────────────────────────────────
export const VERIFY_FOR_SLUGS = [
  'woodpecker',
  'smartlead',
  'mailmeteor',
  'lemlist',
  'gmass',
  'mailshake',
  'saleshandy',
  'quickmail',
  'close',
  'overloop',
  'salesloft',
  'waalaxy',
  'reply-io',
  'la-growth-machine',
  'outreach-io',
] as const

const VERIFY_FOR_WAVE2_SLUGS = new Set<string>([
  'salesloft',
  'waalaxy',
  'reply-io',
  'la-growth-machine',
  'outreach-io',
])

export function verifyForEntries(): SitemapEntry[] {
  return VERIFY_FOR_SLUGS.map((slug) => ({
    path: `/verify-for/${slug}`,
    lastModified: VERIFY_FOR_WAVE2_SLUGS.has(slug) ? '2026-12-08' : '2026-11-22',
    priority: '0.85',
  }))
}

// ── scraped-leads (directory & lead scrapers) ──────────────────────────
export const SCRAPED_LEADS_SLUGS = [
  'google-maps',
  'outscraper',
  'scrap-io',
  'apify',
  'd7-lead-finder',
  'yelp',
  'yellow-pages',
  'bark',
] as const

export function scrapedLeadsEntries(): SitemapEntry[] {
  return [
    { path: '/scraped-leads', lastModified: '2026-11-22', priority: '0.85' },
    ...SCRAPED_LEADS_SLUGS.map((slug) => ({
      path: `/scraped-leads/${slug}`,
      lastModified: '2026-11-22',
      priority: '0.85',
    })),
  ]
}

// ── agency-leads (B2B agency & review directories) ─────────────────────
export const AGENCY_LEADS_SLUGS = [
  'clutch',
  'g2',
  'capterra',
  'goodfirms',
] as const

export function agencyLeadsEntries(): SitemapEntry[] {
  return [
    { path: '/agency-leads', lastModified: '2026-11-23', priority: '0.85' },
    ...AGENCY_LEADS_SLUGS.map((slug) => ({
      path: `/agency-leads/${slug}`,
      lastModified: '2026-11-23',
      priority: '0.85',
    })),
  ]
}

export const B2B_LEADS_SLUGS = [
  'signalhire',
  'skrapp',
  'evaboot',
  'contactout',
  'getprospect',
  'rocketreach',
  'wiza',
  'aeroleads',
] as const

export function b2bLeadsEntries(): SitemapEntry[] {
  return [
    { path: '/b2b-leads', lastModified: '2026-11-29', priority: '0.85' },
    ...B2B_LEADS_SLUGS.map((slug) => ({
      path: `/b2b-leads/${slug}`,
      lastModified: '2026-11-29',
      priority: '0.85',
    })),
  ]
}

// ── italian ─────────────────────────────────────────────────────────────
// Every Italian URL, from the cluster map plus the Italian-only pages. The
// lastmod is the launch date for the static pages and the post's own date
// for the blog; both change only when the content does.
const IT_LAUNCH = '2026-09-14'
// Pages carry the language's ship date; blog posts carry their own date, and
// the blog hub the date of its newest post.
// plans/15: the localized alternative and comparison pages shipped later
// than their language, so they carry their own ship date.
const COMPETITOR_PAGES_SHIPPED = '2026-09-24'
const competitorPageUrls = new Set(
  Object.entries(CLUSTERS)
    .filter(([id]) => id.startsWith('alt') || id.startsWith('cmp'))
    .flatMap(([, c]) => Object.values(c as Cluster)),
)

// The localized brand pages (lib/i18n/altBrands) ship one language at a
// time; each URL carries its own ship date.
const ALT_BRAND_L10N_SHIPPED: Record<string, string> = Object.fromEntries(
  ['leadmagic', 'anymailfinder', 'findymail', 'listmint', 'allegrow', 'no2bounce', 'quickemailverification', 'myemailverifier', 'scrubby', 'mailfloss', 'bounceless'].flatMap((slug) =>
    Object.entries((CLUSTERS as Record<string, Cluster>)[`alt${slug[0].toUpperCase()}${slug.slice(1)}`])
      .filter(([loc]) => loc !== 'en')
      .map(([, path]) => [path, '2026-11-27']),
  ),
)

// The 20 hand-written compare pairs (lib/i18n/comparePairsL10n) shipped in
// every language on this date.
for (const versus of CMP_L10N_PAIRS) {
  const id = `cmp${versus.split('-vs-').map((x) => x[0].toUpperCase() + x.slice(1)).join('')}`
  for (const [loc, path] of Object.entries((CLUSTERS as Record<string, Cluster>)[id] ?? {}))
    if (loc !== 'en') ALT_BRAND_L10N_SHIPPED[path] = '2026-11-28'
}

// The big-buyer pages (enterprise, CRM data cleansing) shipped in every language,
// and the list cleaning and API pages gained new sections, on this date.
for (const id of ['enterprise', 'useCaseCrmDataCleaning', 'listCleaning', 'verificationApi'] as const) {
  for (const [loc, path] of Object.entries(CLUSTERS[id] as Cluster)) if (loc !== 'en') ALT_BRAND_L10N_SHIPPED[path] = '2026-12-10'
}

// The disposable email checker and providers directory shipped in all
// languages on this date.
const DISPOSABLE_PROVIDERS_SHIPPED = '2026-10-02'
const disposableProvidersUrls = new Set<string>([
  ...Object.values(CLUSTERS.disposableChecker),
  ...Object.values(CLUSTERS.disposableProviders),
])

// The translated bulk email verifier pages shipped on this date.
const BULK_VERIFIER_SHIPPED = '2026-10-12'
const bulkVerifierUrls = new Set<string>(Object.values(CLUSTERS.bulkVerifier))

// The free tools localized under plan 30 (one cluster per tool) carry their
// own ship date. The English members are not in the locale sitemaps.
const FREE_TOOLS_L10N_SHIPPED = '2026-10-22'
const FREE_TOOL_CLUSTERS = [
  'mxLookup',
  'spfChecker',
  'dkimGenerator',
  'dmarcGenerator',
  'bimiGenerator',
  'bounceRate',
  'emailSignature',
  'emailExtractor',
  'freeEmailProviders',
]
const freeToolL10nUrls = new Set<string>([
  ...FREE_TOOL_CLUSTERS.flatMap((id) => Object.values((CLUSTERS as Record<string, Cluster>)[id] ?? {})),
  // The German SEG page shipped with these; the Italian one is older and keeps its own date.
  '/de/secure-email-gateway',
])

// The last three free tools (Gmail plus addressing, email permutator, spam
// word checker) were localized on this date.
const LAST_TOOLS_SHIPPED = '2026-11-07'
// The product pages, the SEG page and the blacklist post shipped in more languages the same day.
const lastToolUrls = new Set<string>(
  ['plusAddressing', 'emailPermutator', 'spamWordChecker', 'listCleaning', 'verificationApi', 'validationApi', 'mimecast', 'seg', 'postEmailBlacklistCheck'].flatMap((id) => Object.values((CLUSTERS as Record<string, Cluster>)[id] ?? {})),
)

// The translated affiliate pages shipped on this date.
const AFFILIATES_SHIPPED = '2026-10-29'
const affiliatesUrls = new Set<string>(Object.values(CLUSTERS.affiliates))

// `floorToLaunch`: for locales that launched after the shared ship dates below
// (nl, pl), no page can be older than the launch, so every lastmod is at least
// the launch date. The first five locales keep their historical dates.
function localeEntries(locale: 'it' | 'de' | 'es' | 'pt-br' | 'fr' | 'nl' | 'pl' | 'id' | 'ja' | 'ko' | 'tr', launch: string, floorToLaunch = false): SitemapEntry[] {
  const posts = getAllPosts(locale)
  const hub = `/${locale}/blog`
  const postDate = new Map(posts.map((p) => [`${hub}/${p.slug}`, p.updated || p.date]))
  const newest = posts.map((p) => p.updated || p.date).sort().pop()
  // Glossary terms: only the ones whose file exists in this language are
  // listed, each with its own date; the glossary hub takes the newest.
  const ghub = GLOSSARY_HUB[locale]
  const terms = getAllTerms(locale)
  const termDate = new Map(terms.map((t) => [`${ghub}/${t.slug}`, t.updated || t.date]))
  const newestTerm = terms.map((t) => t.updated || t.date).sort().pop()
  const entries = localeUrls(locale)
    .filter((u) => u === hub || postDate.has(u) || !u.startsWith(`${hub}/`))
    .filter((u) => u === ghub || termDate.has(u) || !u.startsWith(`${ghub}/`))
    .map((path) => ({
      path,
      lastModified:
        postDate.get(path) ||
        termDate.get(path) ||
        (path === hub && newest
          ? newest
          : path === ghub
            ? newestTerm
            : path === CLUSTERS.home[locale]
            ? HOMES_REDESIGNED
            : ALT_BRAND_L10N_SHIPPED[path]
            ? ALT_BRAND_L10N_SHIPPED[path]
            : competitorPageUrls.has(path)
              ? COMPETITOR_PAGES_SHIPPED
              : disposableProvidersUrls.has(path)
                ? DISPOSABLE_PROVIDERS_SHIPPED
                : bulkVerifierUrls.has(path)
                  ? BULK_VERIFIER_SHIPPED
                  : freeToolL10nUrls.has(path)
                    ? FREE_TOOLS_L10N_SHIPPED
                    : affiliatesUrls.has(path)
                      ? AFFILIATES_SHIPPED
                      : lastToolUrls.has(path)
                        ? LAST_TOOLS_SHIPPED
                        : launch),
    }))
  if (!floorToLaunch) return entries
  return entries.map((e) => ({ ...e, lastModified: e.lastModified && e.lastModified > launch ? e.lastModified : launch }))
}
export function itEntries(): SitemapEntry[] {
  return localeEntries('it', IT_LAUNCH)
}


// German and Spanish: no blog, so every entry is a page with the wave's ship
// date until a page's content changes (plans/10).
const DE_LAUNCH = '2026-09-16'
const ES_LAUNCH = '2026-09-16'
export function deEntries(): SitemapEntry[] {
  return localeEntries('de', DE_LAUNCH)
}
export function esEntries(): SitemapEntry[] {
  return localeEntries('es', ES_LAUNCH)
}

// Portuguese (Brazil) and French: same shape (plans/12).
const PT_BR_LAUNCH = '2026-09-21'
const FR_LAUNCH = '2026-09-21'
export function ptBrEntries(): SitemapEntry[] {
  return localeEntries('pt-br', PT_BR_LAUNCH)
}
export function frEntries(): SitemapEntry[] {
  return localeEntries('fr', FR_LAUNCH)
}

// Dutch and Polish (batch 1 of the 18-language plan, SEO-Plan/i18n-expansion-plan.md).
// Set both dates to the real ship day when the batch goes live.
const NL_LAUNCH = '2026-10-22'
const PL_LAUNCH = '2026-10-22'
export function nlEntries(): SitemapEntry[] {
  return localeEntries('nl', NL_LAUNCH, true)
}
export function plEntries(): SitemapEntry[] {
  return localeEntries('pl', PL_LAUNCH, true)
}

// Indonesian (batch 2, one language per batch). Set to the real ship day.
const ID_LAUNCH = '2026-10-23'
export function idEntries(): SitemapEntry[] {
  return localeEntries('id', ID_LAUNCH, true)
}

// Japanese (batch 3; Malay was skipped for lack of Malay-language demand).
// Set to the real ship day.
const JA_LAUNCH = '2026-10-28'
export function jaEntries(): SitemapEntry[] {
  return localeEntries('ja', JA_LAUNCH, true)
}

// Korean (batch 4). Set to the real ship day.
const KO_LAUNCH = '2026-11-04'
export function koEntries(): SitemapEntry[] {
  return localeEntries('ko', KO_LAUNCH, true)
}

// Turkish (batch 5). Set to the real ship day.
const TR_LAUNCH = '2026-11-05'
export function trEntries(): SitemapEntry[] {
  return localeEntries('tr', TR_LAUNCH, true)
}

// ── XML rendering ───────────────────────────────────────────────────────
function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function renderUrlSet(entries: SitemapEntry[]): string {
  const urls = entries
    .map((e) => {
      const loc = `    <loc>${escapeXml(`${SITE}${e.path}`)}</loc>`
      const mod = e.lastModified ? `\n    <lastmod>${e.lastModified}</lastmod>` : ''
      const pri = e.priority ? `\n    <priority>${e.priority}</priority>` : ''
      return `  <url>\n${loc}${mod}${pri}\n  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export function renderSitemapIndex(names: string[]): string {
  const items = names
    .map((n) => `  <sitemap>\n    <loc>${SITE}/${n}</loc>\n  </sitemap>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`
}

export const XML_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
}
