// Server component. No interactivity, so it ships zero client JS.
import React from 'react'
import { Linkedin, Youtube, Facebook, Instagram } from 'lucide-react'
import Link from 'next/link'
import { recentArticles } from '@/lib/recentArticles'

// Only profiles that carry the Giggal name. A social href is still text on the
// page, so a profile on an old handle would put that name in the footer of
// every page on the site.
const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/company/giggal-ai/', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://www.youtube.com/@giggal-ai', label: 'YouTube' },
  { icon: Facebook, href: 'https://www.facebook.com/share/1D31DYxZL5/', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/giggal.ai', label: 'Instagram' },
]

// The SEG and Mimecast pages stay live as product support pages but carry no
// search demand (plans/11 item 10), so the sitewide footer no longer links
// them; the catch-all page and the blog do.
const solutionsLinks = [
  { name: 'Catch-all Verification', href: '/catch-all-verification' },
  { name: 'MCP Server', href: '/mcp' },
]

const outboundLinks = [
  { name: 'Woodpecker verifier', href: '/verify-for/woodpecker' },
  { name: 'Smartlead verifier', href: '/verify-for/smartlead' },
  { name: 'Mailmeteor verifier', href: '/verify-for/mailmeteor' },
  { name: 'Lemlist verifier', href: '/verify-for/lemlist' },
  { name: 'GMass verifier', href: '/verify-for/gmass' },
  { name: 'Mailshake verifier', href: '/verify-for/mailshake' },
  { name: 'Saleshandy verifier', href: '/verify-for/saleshandy' },
  { name: 'QuickMail verifier', href: '/verify-for/quickmail' },
  { name: 'Close CRM verifier', href: '/verify-for/close' },
  { name: 'Overloop verifier', href: '/verify-for/overloop' },
  { name: 'Salesloft verifier', href: '/verify-for/salesloft' },
  { name: 'Waalaxy verifier', href: '/verify-for/waalaxy' },
  { name: 'Reply.io verifier', href: '/verify-for/reply-io' },
  { name: 'La Growth Machine verifier', href: '/verify-for/la-growth-machine' },
  { name: 'Outreach.io verifier', href: '/verify-for/outreach-io' },
]

const scrapedLeadsLinks = [
  { name: 'Google Maps leads', href: '/scraped-leads/google-maps' },
  { name: 'Outscraper cleaning', href: '/scraped-leads/outscraper' },
  { name: 'Scrap.io verifier', href: '/scraped-leads/scrap-io' },
  { name: 'Apify lead cleaning', href: '/scraped-leads/apify' },
  { name: 'D7 Lead Finder verifier', href: '/scraped-leads/d7-lead-finder' },
  { name: 'Yelp directory leads', href: '/scraped-leads/yelp' },
  { name: 'Yellow Pages cleaning', href: '/scraped-leads/yellow-pages' },
  { name: 'Bark leads verification', href: '/scraped-leads/bark' },
]

const agencyLeadsLinks = [
  { name: 'Clutch agency leads', href: '/agency-leads/clutch' },
  { name: 'G2 software leads', href: '/agency-leads/g2' },
  { name: 'Capterra directory leads', href: '/agency-leads/capterra' },
  { name: 'GoodFirms IT leads', href: '/agency-leads/goodfirms' },
]

const b2bLeadsLinks = [
  { name: 'SignalHire verification', href: '/b2b-leads/signalhire' },
  { name: 'Skrapp.io verification', href: '/b2b-leads/skrapp' },
  { name: 'Evaboot verification', href: '/b2b-leads/evaboot' },
  { name: 'ContactOut verification', href: '/b2b-leads/contactout' },
  { name: 'GetProspect verification', href: '/b2b-leads/getprospect' },
  { name: 'RocketReach verification', href: '/b2b-leads/rocketreach' },
  { name: 'Wiza verification', href: '/b2b-leads/wiza' },
  { name: 'AeroLeads verification', href: '/b2b-leads/aeroleads' },
]

const emailTypesLinks = [
  { name: 'Email types taxonomy', href: '/email-types' },
  { name: 'No-reply emails', href: '/email-types/no-reply-emails' },
  { name: 'AI-managed mailboxes', href: '/email-types/ai-managed-mailboxes' },
  { name: 'Email abuse & FBL', href: '/email-types/email-abuse' },
]

const useCasesLinks = [
  { name: 'B2B Lead Enrichment', href: '/use-cases/b2b-lead-enrichment' },
  { name: 'Outreach Deliverability', href: '/use-cases/outreach-email-deliverability' },
  { name: 'Safeguarding Domain Health', href: '/use-cases/safeguarding-domain-health' },
  { name: 'CRM Data Cleaning', href: '/use-cases/crm-data-cleaning' },
  { name: 'Email Warmup Deliverability', href: '/use-cases/email-warmup-deliverability' },
  { name: 'Spam Suspension Resolution', href: '/use-cases/spam-suspension-resolution' },
  { name: 'Email List Scrubbing', href: '/use-cases/email-list-scrubbing' },
  { name: 'Prevent Fake Signups', href: '/use-cases/prevent-fake-signups' },
]

const freeToolsLinks = [
  { name: 'Email checker', href: '/email-checker' },
  { name: 'Email header analyzer', href: '/email-header-analyzer' },
  { name: 'SPF flattener', href: '/spf-flattener' },
  { name: 'Role account checker', href: '/role-account-checker' },
  { name: 'IP reputation checker', href: '/ip-reputation-checker' },
  { name: 'DMARC checker', href: '/dmarc-checker' },
  { name: 'DKIM checker', href: '/dkim-checker' },
  { name: 'WHOIS lookup', href: '/whois-lookup' },
  { name: 'Disposable email checker', href: '/disposable-email-checker' },
  { name: 'Disposable email providers', href: '/disposable-email-providers' },
  { name: 'Free email providers', href: '/free-email-providers' },
  { name: 'Email extractor', href: '/email-extractor' },
  { name: 'DKIM generator', href: '/dkim-generator' },
  { name: 'DMARC generator', href: '/dmarc-generator' },
  { name: 'MX lookup', href: '/mx-lookup' },
  { name: 'SPF checker', href: '/spf-checker' },
  { name: 'Gmail plus addressing', href: '/gmail-plus-addressing' },
  { name: 'Bounce rate calculator', href: '/bounce-rate-calculator' },
  { name: 'Email permutator', href: '/email-permutator' },
  { name: 'BIMI generator', href: '/bimi-generator' },
  { name: 'Spam word checker', href: '/spam-word-checker' },
  { name: 'Email signature generator', href: '/email-signature-generator' },
  { name: 'Email deliverability test', href: '/email-deliverability-test' },
  { name: 'Blacklist checker', href: '/blacklist-checker' },
  { name: 'BIMI checker', href: '/bimi-checker' },
  { name: 'Reverse email lookup', href: '/reverse-email-lookup' },
  { name: 'Duplicate email remover', href: '/duplicate-email-remover' },
]

// The paid product only. The home page is the verification service, so its
// link says "Email verification" (an "Email verifier" anchor would compete
// with /email-checker for that word). /email-validation-api is left out: it
// covers the same API, and the verification API page and the docs link it.
// The sign-up button is in the navbar on every page.
const productLinks = [
  { name: 'Email verification', href: '/' },
  { name: 'Bulk email verifier', href: '/bulk-email-verifier' },
  { name: 'Email list cleaning', href: '/email-list-cleaning' },
  { name: 'Integrations', href: '/integrations' },
  { name: 'Email verification API', href: '/email-verification-api' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Enterprise', href: '/enterprise' },
]

const companyLinks = [
  { name: 'Earn with Us', href: '/affiliates' },
  { name: 'Talk to Us', href: '/contact-us' },
]

const legalLinks = [
  { name: 'Terms of Service', href: '/terms-of-service' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Refund Policy', href: '/refund-policy' },
  { name: 'Cancellation', href: '/terms-of-service#cancellation-policy' },
]

// Every other language home, in the site's language order (lib/i18n/clusters
// LOCALES). Names and homes match lib/i18n/strings.ts.
const otherLanguages = [
  { href: '/it', lang: 'it', name: 'Italiano' },
  { href: '/de', lang: 'de', name: 'Deutsch' },
  { href: '/es', lang: 'es', name: 'Español' },
  { href: '/pt-br', lang: 'pt-BR', name: 'Português (Brasil)' },
  { href: '/fr', lang: 'fr', name: 'Français' },
  { href: '/nl', lang: 'nl', name: 'Nederlands' },
  { href: '/pl', lang: 'pl', name: 'Polski' },
  { href: '/id', lang: 'id', name: 'Bahasa Indonesia' },
  { href: '/ja', lang: 'ja', name: '日本語' },
  { href: '/ko', lang: 'ko', name: '한국어' },
  { href: '/tr', lang: 'tr', name: 'Türkçe' },
]

// Dark footer, the same slate as the home page hero.
const linkClass =
  'inline-flex items-center gap-1 whitespace-nowrap text-[14px] font-medium text-slate-400 hover:text-white transition-colors duration-200'
const headingClass = 'text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const recent = recentArticles('en')

  return (
    <footer className="relative bg-slate-900 text-slate-400">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Each link column is as wide as its longest link and links never wrap
            (whitespace-nowrap in linkClass). When a row runs out of room, a
            whole column moves down instead of its text breaking. The brand
            column takes its own row below xl. */}
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-10 mb-12">
          {/* Brand column */}
          <div className="w-full xl:w-auto xl:max-w-[280px] space-y-4">
            <Link href="/" className="inline-flex items-center" aria-label="Giggal.ai home">
              <span className="text-2xl font-black tracking-tight leading-none text-white">
                Gig<span className="brand-wordmark-accent-light">gal.ai</span>
              </span>
            </Link>
            <p className="text-[13.5px] text-slate-400 max-w-sm leading-relaxed font-medium">
              Email verification that checks whether each mailbox exists, so your campaigns reach real inboxes, including on catch-all and accept-all domains other tools skip.
            </p>

            {/* Other languages. Plain links so the crawl path to every
                language site exists from every English page, not only from
                the head tags. */}
            <p className="text-[12.5px] font-medium text-slate-400 leading-relaxed">
              Language: <span className="font-bold text-white">English</span>
              {otherLanguages.map((l) => (
                <React.Fragment key={l.href}>
                  {' · '}
                  <Link href={l.href} hrefLang={l.lang} lang={l.lang} className="hover:text-white">
                    {l.name}
                  </Link>
                </React.Fragment>
              ))}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Recent articles (lib/recentArticles.ts), first in the footer */}
            <div className="pt-4">
              <p className={headingClass}>{recent.heading}</p>
              <ul className="space-y-2.5">
                {recent.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Free tools column */}
          <div className="shrink-0">
            <p className={headingClass}>Free tools</p>
            <ul className="space-y-2.5">
              {freeToolsLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product & Scraped Leads column */}
          <div className="shrink-0 space-y-6">
            <div>
              <p className={headingClass}>Product</p>
              <ul className="space-y-2.5">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Scraped Leads</p>
              <ul className="space-y-2.5">
                {scrapedLeadsLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Agency Leads</p>
              <ul className="space-y-2.5">
                {agencyLeadsLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Solutions, Use Cases & Resources column */}
          <div className="shrink-0 space-y-6">
            <div>
              <p className={headingClass}>Solutions</p>
              <ul className="space-y-2.5">
                {solutionsLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Cold Outbound</p>
              <ul className="space-y-2.5">
                {outboundLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Use cases</p>
              <ul className="space-y-2.5">
                {useCasesLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Resources</p>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/blog" className={linkClass}>
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className={linkClass}>
                    Glossary
                  </Link>
                </li>
                <li>
                  <Link href="/alternatives" className={linkClass}>
                    Verifier comparison
                  </Link>
                </li>
                <li>
                  <Link href="/public/docs" className={linkClass}>
                    API docs
                  </Link>
                </li>
                <li>
                  <Link href="/directory/outgrow" className={linkClass}>
                    Outgrow directory
                  </Link>
                </li>
                <li>
                  <Link href="/directory/mailerlite" className={linkClass}>
                    MailerLite directory
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Company + Legal column */}
          <div className="shrink-0 space-y-6">
            <div>
              <p className={headingClass}>Company</p>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Legal</p>
              <ul className="space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>B2B Leads</p>
              <ul className="space-y-2.5">
                {b2bLeadsLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Email Types</p>
              <ul className="space-y-2.5">
                {emailTypesLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-[12px] font-medium text-slate-500">
            © {currentYear}{' '}
            <span className="font-bold text-white">
              Gig<span className="brand-wordmark-accent-light">gal.ai</span>
            </span>
            . All rights reserved.
          </p>
          <p className="mt-2 text-[12px] text-slate-500">
            Giggal.ai is operated by TargetPulse Ltd, London, United Kingdom. Abuse reports:{' '}
            <a href="mailto:abuse@giggal.ai" className="text-slate-400 hover:text-white transition-colors">abuse@giggal.ai</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
