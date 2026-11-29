import { renderSitemapIndex, XML_HEADERS } from '@/lib/sitemapData'

export const dynamic = 'force-static'

// Sitemap index. Children are split by section so Search Console reports
// indexing per section instead of collapsing ~330 URLs into a single number.
export function GET() {
  return new Response(
    renderSitemapIndex([
      'sitemap-core.xml',
      'sitemap-verify-for.xml',
      'sitemap-scraped-leads.xml',
      'sitemap-agency-leads.xml',
      'sitemap-b2b-leads.xml',
      'sitemap-alternatives.xml',
      'sitemap-compare.xml',
      'sitemap-integrations.xml',
      'sitemap-blog.xml',
      'sitemap-glossary.xml',
      'sitemap-it.xml',
      'sitemap-de.xml',
      'sitemap-es.xml',
      'sitemap-pt-br.xml',
      'sitemap-fr.xml',
      'sitemap-nl.xml',
      'sitemap-pl.xml',
      'sitemap-id.xml',
      'sitemap-ja.xml',
      'sitemap-ko.xml',
      'sitemap-tr.xml',
    ]),
    { headers: XML_HEADERS }
  )
}
