import fs from 'node:fs'
import path from 'node:path'

const pages = [
  { slug: 'email-deliverability-test', h1Snippet: 'Email Deliverability Test' },
  { slug: 'blacklist-checker', h1Snippet: 'Email Domain and MX Blacklist Checker' },
  { slug: 'bimi-checker', h1Snippet: 'BIMI Record Checker and VMC Validator' },
  { slug: 'reverse-email-lookup', h1Snippet: 'Free Reverse Email and Domain Owner Lookup' },
  { slug: 'duplicate-email-remover', h1Snippet: 'Duplicate Email Remover and CSV List Cleaner' },
  { slug: 'prospeo-alternative', h1Snippet: 'Prospeo alternative' },
  { slug: 'verifalia-alternative', h1Snippet: 'Verifalia alternative' },
  { slug: 'captainverify-alternative', h1Snippet: 'Captain Verify alternative' },
  { slug: 'cognism-alternative', h1Snippet: 'Cognism alternative' },
  { slug: 'emailhippo-alternative', h1Snippet: 'EmailHippo alternative' },
  { slug: 'email-types', h1Snippet: 'Email address types' },
  { slug: 'email-types/no-reply-emails', h1Snippet: 'No-reply email addresses:' },
  { slug: 'email-types/ai-managed-mailboxes', h1Snippet: 'AI-managed mailboxes:' },
  { slug: 'email-types/email-abuse', h1Snippet: 'Email abuse addresses:' },
  { slug: 'verify-for/salesloft', h1Snippet: 'Salesloft email verification' },
  { slug: 'verify-for/waalaxy', h1Snippet: 'Waalaxy email verification' },
  { slug: 'verify-for/reply-io', h1Snippet: 'Reply.io email verification' },
  { slug: 'verify-for/la-growth-machine', h1Snippet: 'La Growth Machine email verification' },
  { slug: 'verify-for/outreach-io', h1Snippet: 'Outreach.io email verification' },
  { slug: 'b2b-leads', h1Snippet: 'B2B lead database' },
  { slug: 'b2b-leads/signalhire', h1Snippet: 'SignalHire email verification' },
  { slug: 'b2b-leads/skrapp', h1Snippet: 'Skrapp.io email verification' },
  { slug: 'b2b-leads/evaboot', h1Snippet: 'Evaboot email verification' },
  { slug: 'b2b-leads/contactout', h1Snippet: 'ContactOut email verification' },
  { slug: 'b2b-leads/getprospect', h1Snippet: 'GetProspect email verification' },
  { slug: 'b2b-leads/rocketreach', h1Snippet: 'RocketReach email verification' },
  { slug: 'b2b-leads/wiza', h1Snippet: 'Wiza email verification' },
  { slug: 'b2b-leads/aeroleads', h1Snippet: 'AeroLeads email verification' },
  { slug: 'email-header-analyzer', h1Snippet: 'Email Header Analyzer' },
  { slug: 'spf-flattener', h1Snippet: 'Free SPF Flattener Tool' },
  { slug: 'role-account-checker', h1Snippet: 'Role-Based Email Checker' },
  { slug: 'ip-reputation-checker', h1Snippet: 'Mail IP Reputation' },
  { slug: 'dmarc-checker', h1Snippet: 'DMARC Record Checker' },
  { slug: 'dkim-checker', h1Snippet: 'DKIM Record Checker' },
  { slug: 'email-extractor', h1Snippet: 'Free Email Extractor' },
  { slug: 'dkim-generator', h1Snippet: 'DKIM Generator' },
  { slug: 'dmarc-generator', h1Snippet: 'DMARC Record Generator' },
  { slug: 'email-permutator', h1Snippet: 'Email Permutator' },
  { slug: 'bimi-generator', h1Snippet: 'BIMI Record Generator' },
  { slug: 'spam-word-checker', h1Snippet: 'Spam Word Checker' },
  { slug: 'email-signature-generator', h1Snippet: 'Free Email Signature Generator' },
  { slug: 'directory/outgrow', h1Snippet: 'Outgrow Pricing 2027' },
  { slug: 'blog/outgrow-review', h1Snippet: 'Outgrow Review 2027' },
  { slug: 'blog/what-is-outgrow', h1Snippet: 'What Is Outgrow?' },
  { slug: 'blog/outgrow-login', h1Snippet: 'Outgrow Login Guide 2027' },
  { slug: 'blog/outgrow-quiz-maker', h1Snippet: 'Outgrow Quiz Maker Guide' },
  { slug: 'blog/outgrow-google-sheets-integration', h1Snippet: 'Outgrow Google Sheets Integration' },
  { slug: 'blog/outgrow-guide', h1Snippet: 'Outgrow Guide 2027' },
  { slug: 'directory/mailerlite', h1Snippet: 'MailerLite Pricing 2027' },
  { slug: 'blog/mailerlite-review', h1Snippet: 'MailerLite Review 2027' },
  { slug: 'blog/what-is-mailerlite', h1Snippet: 'What Is MailerLite?' },
  { slug: 'blog/mailerlite-login', h1Snippet: 'MailerLite Login Guide 2027' },
  { slug: 'blog/mailerlite-automation', h1Snippet: 'MailerLite Automation Guide 2027' },
  { slug: 'blog/mailerlite-integrations', h1Snippet: 'MailerLite Integrations 2027' },
  { slug: 'blog/mailerlite-guide', h1Snippet: 'MailerLite Guide 2027' },
]

for (const p of pages) {
  const htmlPath = path.resolve(`.next/server/app/${p.slug}.html`)
  if (!fs.existsSync(htmlPath)) {
    console.error(`HTML file NOT found: ${htmlPath}`)
    process.exit(1)
  }

  const html = fs.readFileSync(htmlPath, 'utf8')

  // Check title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/)
  console.log(`\n=== /${p.slug} ===`)
  console.log('Title:', titleMatch ? titleMatch[1] : 'MISSING')

  // Check canonical
  const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)
  console.log('Canonical:', canonicalMatch ? canonicalMatch[1] : 'MISSING')

  // Check H1
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)
  console.log('H1:', h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : 'MISSING')

  // Check JSON-LD
  const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []
  console.log(`JSON-LD blocks found: ${jsonLdMatches.length}`)
  for (const block of jsonLdMatches) {
    const raw = block.replace(/<\/?script[^>]*>/g, '')
    try {
      const parsed = JSON.parse(raw)
      console.log(' - Schema @type:', parsed['@type'])
    } catch {
      console.log(' - Schema could not be parsed as JSON')
    }
  }

  // Check OG Image
  const ogImgMatch = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/)
  console.log('og:image:', ogImgMatch ? ogImgMatch[1] : 'MISSING')

  // Verify non-JS content presence
  if (html.includes(p.h1Snippet)) {
    console.log('SSR Content: Confirmed in raw HTML')
  } else {
    console.error(`SSR snippet "${p.h1Snippet}" not found in raw HTML`)
  }
}
