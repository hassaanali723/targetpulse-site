import { b2bLeadsEntries, renderUrlSet, XML_HEADERS } from '@/lib/sitemapData'

export const dynamic = 'force-static'

export async function GET() {
  return new Response(renderUrlSet(b2bLeadsEntries()), {
    headers: XML_HEADERS,
  })
}
