import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import { breadcrumbTrailLd, faqPageLd, ORG_ID } from '@/lib/schema'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  ExternalLink,
  Home,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react'

const CANONICAL = '/directory/mailerlite'
const PAGE_URL = `https://giggal.ai${CANONICAL}`

export const metadata: Metadata = {
  title: {
    absolute: 'MailerLite Pricing 2027, Features, Plans & Pros and Cons',
  },
  description:
    'MailerLite 2027 plans from $0 to $1,119/mo, 250-subscriber free tier, features, pros and cons, and G2 4.6/5 (1,118 reviews) and Capterra 4.7/5 scores.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    siteName: 'Giggal.ai',
    title: 'MailerLite Pricing 2027, Features, Plans & Pros and Cons',
    description:
      'MailerLite 2027 plans from $0 to $1,119/mo, 250-subscriber free tier, features, pros and cons, and G2 4.6/5 (1,118 reviews) and Capterra 4.7/5 scores.',
    url: PAGE_URL,
    type: 'article',
    images: [
      {
        url: '/images/mailerlite/mailerlite-pricing-2026-12-25.jpg',
        width: 1280,
        height: 860,
        alt: 'MailerLite pricing page on 25 December 2026 showing Power at $22.50/mo, Comfort at $10.80/mo, Free at $0/mo, and Enterprise custom plans',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MailerLite Pricing 2027, Features, Plans & Pros and Cons',
    description:
      'Compare MailerLite Free, Comfort, Power, and Enterprise plans, billing limits, nonprofit discounts, pros and cons, and user ratings.',
    images: ['/images/mailerlite/mailerlite-pricing-2026-12-25.jpg'],
  },
}

const directoryArticleLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${PAGE_URL}#article`,
  headline: 'MailerLite Pricing 2027, Features, Plans, Pros and Cons',
  description:
    'Reference profile for MailerLite (mailerlite.com) covering all four pricing tiers, subscriber brackets, product features, separate pros and cons, and public user ratings checked on 25 December 2026.',
  image: ['https://giggal.ai/images/mailerlite/mailerlite-pricing-2026-12-25.jpg'],
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  author: {
    '@type': 'Organization',
    name: 'Giggal.ai',
    url: 'https://giggal.ai',
  },
  publisher: { '@id': ORG_ID },
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
}

const softwareApplicationLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${PAGE_URL}#software`,
  name: 'MailerLite',
  url: 'https://www.mailerlite.com/',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Email Marketing, Newsletter, and Automation Platform',
  operatingSystem: 'Web',
  description:
    'Email marketing and automation platform for newsletters, drip workflows, landing pages, websites, signup forms, digital products, and appointment booking.',
  featureList: [
    'Drag-and-drop, custom HTML, and simple newsletter editors with HeyLite AI writing support',
    'Visual email automation builder supporting up to 100 steps per workflow and multi-trigger paths on Power plans',
    'Landing pages, websites, signup forms, pop-ups, and offline iPad Subscribe App',
    'Digital products, paid newsletter subscriptions, Stripe e-commerce tools, and appointment booking',
    'REST API, webhooks, CLI, and MCP server for Claude, ChatGPT, Cursor, and VS Code',
    'ISO/IEC 27001:2022 certified and GDPR compliant hosting inside EU data centers',
  ],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '0.00',
    highPrice: '1119.00',
    offerCount: '4',
  },
}

const videoObjectLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Email Automation Explained: Triggers, Rules & Actions',
  description:
    'Official MailerLite walkthrough covering how triggers, rules, delays, and actions work inside the workflow builder.',
  thumbnailUrl: ['https://i.ytimg.com/vi/A_tXo1SHzCI/hqdefault.jpg'],
  uploadDate: '2025-10-18T06:00:21-07:00',
  duration: 'PT7M48S',
  embedUrl: 'https://www.youtube-nocookie.com/embed/A_tXo1SHzCI',
  contentUrl: 'https://www.youtube.com/watch?v=A_tXo1SHzCI',
}

const faqs: FaqItem[] = [
  {
    q: 'What is MailerLite?',
    a: 'MailerLite (mailerlite.com) is an email marketing platform for building newsletters, automated workflows, landing pages, websites, and signup forms. Vercom acquired MailerLite in 2022, and the company serves over 1 million creators and businesses worldwide.',
  },
  {
    q: 'How much does MailerLite cost in 2027?',
    a: 'On 25 December 2026, MailerLite listed four plans: Free at $0/month (250 subscribers, 2,500 monthly emails), Comfort starting at $12/month ($10.80/month billed yearly for 500 subscribers), Power starting at $25/month ($22.50/month billed yearly for 500 subscribers), and custom Enterprise plans starting above 200,000 subscribers.',
  },
  {
    q: 'Does MailerLite have a free plan or free trial?',
    a: 'Yes, both. Every new signup gets a 14-day free trial of paid features without entering a credit card. After 14 days, accounts automatically drop to the Free plan at $0/month (250 active subscribers, 2,500 monthly sends, 2 seats, 3 automations), and anything above Free caps is paused rather than deleted.',
  },
  {
    q: 'What happened to the Growing Business and Advanced plans?',
    a: 'MailerLite renamed those two public tiers. Growing Business is now called Comfort, and Advanced is now called Power. Internal code on the pricing page still uses the old names growing and advanced, so older tutorials still mention them.',
  },
  {
    q: 'Is there a MailerLite coupon code or nonprofit discount?',
    a: 'Annual billing saves 10% across Comfort and Power plans. Registered nonprofits qualify for a lifetime 30% discount on any paid plan by picking Nonprofit at signup and sending proof to Support. MailerLite also runs occasional seasonal promos like Black Friday.',
  },
  {
    q: 'Does MailerLite integrate with Zapier, Shopify, and WooCommerce?',
    a: 'Yes. MailerLite lists 100+ integrations on Free and 130+ on paid plans (with 198 live pages inside its directory covering Zapier, Shopify, WooCommerce, WordPress, Google Sheets, Stripe, HubSpot, Slack, Airtable, n8n, Claude, and ChatGPT). Read the [MailerLite integrations guide](/blog/mailerlite-integrations) for setup steps.',
  },
  {
    q: 'Should I verify subscriber lists before importing them into MailerLite?',
    a: 'Yes. MailerLite enforces strict Anti-Spam rules and can suspend accounts if bounces or abuse complaints climb. While MailerLite links to sister product MailerCheck, [Giggal.ai](/integrations) connects directly to MailerLite to resolve catch-all domains and gateway-protected mailboxes at 98.5% accuracy before you press send.',
  },
]

const PLAN_COMPARISON = [
  { label: 'Starting monthly price (USD)', free: '$0', comfort: '$12 / mo (500 subs)', power: '$25 / mo (500 subs)', ent: 'Custom (200K+ subs)' },
  { label: 'Yearly price (save 10%)', free: '$0', comfort: '$10.80 / mo ($129.60/yr)', power: '$22.50 / mo ($270.00/yr)', ent: 'Custom quote' },
  { label: 'Active subscribers', free: 'Up to 250', comfort: '500 to 200,000', power: '500 to 200,000', ent: '200,000+' },
  { label: 'Monthly email sends', free: '2,500', comfort: '10x subscriber tier', power: 'Unlimited (fair use)', ent: 'Custom volume' },
  { label: 'Automations', free: '3 workflows', comfort: '50 workflows', power: 'Unlimited', ent: 'Unlimited' },
  { label: 'Steps per automation', free: '5 steps', comfort: '100 steps', power: '100 steps', ent: '100 steps' },
  { label: 'Multiple automation triggers', free: 'No', comfort: 'No', power: 'Yes (up to 3)', ent: 'Yes' },
  { label: 'Landing pages / Websites', free: '1 page / 1 site', comfort: '10 pages / 10 sites', power: 'Unlimited', ent: 'Unlimited' },
  { label: 'Signup forms', free: '3 forms', comfort: '10 forms', power: 'Unlimited', ent: 'Unlimited' },
  { label: 'Digital products & bookings', free: '1 item', comfort: '5 items', power: 'Unlimited', ent: 'Unlimited' },
  { label: 'User seats', free: '2 seats', comfort: '3 seats', power: 'Unlimited', ent: 'Unlimited' },
  { label: 'API & MCP access', free: 'Limited', comfort: 'Full', power: 'Full', ent: 'Full' },
  { label: 'Integrations', free: '100+', comfort: '130+', power: '130+ (unlimited)', ent: 'Unlimited' },
  { label: 'Newsletter templates', free: 'Limited', comfort: 'Unlimited', power: 'Unlimited', ent: 'Unlimited' },
  { label: 'Remove MailerLite logo', free: 'No', comfort: 'Yes', power: 'Yes', ent: 'Yes' },
  { label: 'HeyLite AI features', free: 'Limited', comfort: 'Included (partial A/B & code)', power: 'Full', ent: 'Full' },
  { label: 'Support channels', free: 'Knowledge base only', comfort: '24/7 email', power: '24/7 live chat & email', ent: 'Priority + dedicated' },
  { label: 'Dedicated IP & audit', free: 'No', comfort: 'No', power: 'No', ent: 'Yes' },
]

const SUBSCRIBER_TIERS = [
  { subs: '500', limit: '5,000', cm: '$12', cy: '$10.80', pm: '$25', py: '$22.50' },
  { subs: '1,000', limit: '10,000', cm: '$19', cy: '$17.10', pm: '$39', py: '$35.10' },
  { subs: '2,500', limit: '25,000', cm: '$33', cy: '$29.70', pm: '$49', py: '$44.10' },
  { subs: '5,000', limit: '50,000', cm: '$49', cy: '$44.10', pm: '$69', py: '$62.10' },
  { subs: '10,000', limit: '100,000', cm: '$89', cy: '$80.10', pm: '$129', py: '$116.10' },
  { subs: '25,000', limit: '250,000', cm: '$179', cy: '$161.10', pm: '$239', py: '$215.10' },
  { subs: '50,000', limit: '500,000', cm: '$319', cy: '$287.10', pm: '$389', py: '$350.10' },
  { subs: '100,000', limit: '1,000,000', cm: '$439', cy: '$395.10', pm: '$489', py: '$440.10' },
  { subs: '200,000', limit: '2,000,000', cm: '$819', cy: '$737.10', pm: '$1,119', py: '$1,007.10' },
]

const PROS = [
  '14-day trial gives access to paid features with no credit card and drops cleanly to Free afterward.',
  'Clean drag-and-drop newsletter, landing page, and website editors with low learning curve for beginners.',
  'Generous 30% lifetime nonprofit discount plus 10% savings on annual prepayment.',
  'Built-in REST API, webhooks, CLI, and official MCP server for Claude, ChatGPT, Cursor, and VS Code.',
  'ISO/IEC 27001:2022 certified with GDPR compliance and EU data centers in Germany and the Netherlands.',
  'Strong third-party scores across G2 (4.6/5), Capterra (4.7/5), and TrustRadius (9/10).',
]

const CONS = [
  'Free plan now stops at 250 active subscribers and 2,500 monthly emails (smaller than older 1,000-subscriber tiers).',
  'Strict 2-step account approval can delay new senders or reject accounts flagged during compliance checks.',
  'Exceeding subscriber or send caps on Comfort or Power auto-upgrades your billing tier at a prorated charge.',
  'Live chat and email support are locked to paid plans; Free users only get self-service help docs.',
  'Multiple automation triggers and unlimited seats require upgrading from Comfort to Power.',
  'Refunds are heavily restricted under Clause 18, with zero refunds for Anti-Spam suspensions or forgotten renewals.',
]

const USER_RATINGS = [
  {
    platform: 'G2',
    score: '4.6 / 5',
    count: '1,118 reviews',
    checked: '25 December 2026',
    url: 'https://www.g2.com/products/mailerlite/reviews',
    notes: 'Users praise the editor speed, fair pricing, and email support, while flagging account review strictness.',
  },
  {
    platform: 'Capterra',
    score: '4.7 / 5',
    count: '2,345 reviews',
    checked: '25 December 2026',
    url: 'https://www.capterra.com/p/154016/MailerLite/reviews/',
    notes: 'High ratings for ease of use, landing pages, and small-business value; some wish Free allowed more workflow steps.',
  },
  {
    platform: 'TrustRadius',
    score: '9 / 10',
    count: '181 reviews and ratings',
    checked: '25 December 2026',
    url: 'https://www.trustradius.com/products/mailerlite',
    notes: 'Sub-views range from 8.9 to 9 out of 10, highlighting straightforward campaign design and customer service.',
  },
  {
    platform: 'Trustpilot',
    score: '4 / 5 range',
    count: 'Exact count unavailable',
    checked: '25 December 2026',
    url: 'https://www.trustpilot.com/review/mailerlite.com',
    notes: 'Positive comments focus on clean UI and helpful chat staff; complaints cite sudden suspensions under compliance rules.',
  },
]

const CLUSTER_LINKS = [
  {
    title: 'MailerLite Review 2027: Approval Rules, Refunds & Worth It Check',
    href: '/blog/mailerlite-review',
    summary: 'Contract rules, Clause 18 refunds, auto-upgrade billing, and who should buy or skip.',
  },
  {
    title: 'What Is MailerLite? Company, Founders & Daily Workflow',
    href: '/blog/what-is-mailerlite',
    summary: 'Origins in 2005 and 2010, Vercom ownership, Dublin and US entities, and ISO 27001 security.',
  },
  {
    title: 'MailerLite Login Guide 2027: Sign In, Classic & 2FA',
    href: '/blog/mailerlite-login',
    summary: 'Direct accounts.mailerlite.com steps, Google/Microsoft/Apple/GitHub options, and deletion.',
  },
  {
    title: 'MailerLite Automation Guide 2027: Workflows & Drip Limits',
    href: '/blog/mailerlite-automation',
    summary: 'Plan caps (3, 50, unlimited), 5 vs 100 steps, multi-trigger rules, and workflow fixes.',
  },
  {
    title: 'MailerLite Integrations 2027: Zapier, WooCommerce, API & MCP',
    href: '/blog/mailerlite-integrations',
    summary: 'Setup guide for Zapier, WooCommerce, Shopify, Sheets, webhooks, REST API, and MCP.',
  },
  {
    title: 'MailerLite Guide 2027: Setup From Signup to First Campaign',
    href: '/blog/mailerlite-guide',
    summary: 'Step-by-step launch covering approval, SPF/DKIM/DMARC, Classic migration, and list hygiene.',
  },
]

export default function MailerLiteDirectoryPage() {
  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd
        data={breadcrumbTrailLd([
          { name: 'MailerLite Directory', path: CANONICAL },
        ])}
      />
      <JsonLd data={directoryArticleLd} />
      <JsonLd data={softwareApplicationLd} />
      <JsonLd data={videoObjectLd} />
      <JsonLd data={faqPageLd(faqs)} />

      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      <Navbar tone="light" />

      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-12">
        <nav aria-label="Breadcrumb" className="blog-breadcrumb mb-6">
          <Link href="/">
            <Home aria-hidden="true" />
            Home
          </Link>
          <ChevronRight aria-hidden="true" className="sep" />
          <span className="current" aria-current="page">
            MailerLite Directory
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.08] text-slate-900">
              MailerLite Pricing 2027, Features, Plans, Pros and Cons
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium">
              <strong>MailerLite</strong> (<code className="text-sm font-semibold text-indigo-700">mailerlite.com</code>)
              is an email marketing platform for newsletters, automated workflows, landing pages, websites, and digital
              products. All prices, limits, legal clauses, and user scores on this page were checked directly on{' '}
              <strong>25 December 2026</strong>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 transition"
              >
                Jump to 2027 Pricing
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/blog/mailerlite-review"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:text-indigo-700 transition"
              >
                Read Approval &amp; Refund Analysis
              </Link>
              <a
                href="https://www.mailerlite.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-slate-300 transition"
              >
                Visit MailerLite.com
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <img
                src="/images/mailerlite/mailerlite-homepage-2026-12-25.jpg"
                alt="MailerLite official homepage on 25 December 2026 showing email automation hero and 14-day free trial button"
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-xl border border-slate-100"
              />
              <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                Public MailerLite homepage (<code className="text-slate-700">mailerlite.com</code>) captured on 25
                December 2026.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-xs font-bold text-slate-700">
          <a href="#what-is" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Quick Facts</a>
          <a href="#features" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Features</a>
          <a href="#pricing" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">2027 Pricing &amp; Discounts</a>
          <a href="#pros-cons" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Pros &amp; Cons</a>
          <a href="#ratings" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">User Ratings</a>
          <a href="#guides" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">More Guides</a>
          <a href="#faqs" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">FAQs</a>
        </div>
      </section>

      {/* What is MailerLite & Quick Facts */}
      <section id="what-is" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            What is MailerLite?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            MailerLite started as a web design agency in 2005 and launched as an email marketing product in 2010. It
            focuses on simple editors and clear workflows for newsletters, automated drip sequences, landing pages,
            websites, signup forms, and digital product sales.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Polish cloud communications group Vercom announced the acquisition of MailerLite in April 2022 and closed
            it in June 2022. Today the team is 100% remote with 163 staff across 40+ countries, contracting through
            MailerLite Limited (Dublin, Ireland) for EEA, UK, and Swiss customers and MailerLite, Inc. (Delaware
            corporation, San Francisco address) for the US and rest of the world. Read the full company background in{' '}
            <Link href="/blog/what-is-mailerlite" className="font-bold text-indigo-600 hover:underline">
              What Is MailerLite?
            </Link>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Founded &amp; Owner</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">2010 (Vercom)</p>
            <p className="mt-1 text-sm text-slate-600">Ignas Rubežius &amp; Eimantas Norkūnas</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Security &amp; Privacy</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">ISO/IEC 27001:2022</p>
            <p className="mt-1 text-sm text-slate-600">GDPR compliant, DE &amp; NL servers</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Entry Pricing</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">$0 Free / $12 Comfort</p>
            <p className="mt-1 text-sm text-slate-600">14-day paid trial, no card needed</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">User Score Headline</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">G2 4.6 / 5</p>
            <p className="mt-1 text-sm text-slate-600">1,118 reviews (checked 25 Dec 2026)</p>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            MailerLite features
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Every paid MailerLite plan opens up the main marketing toolset, scaling price mainly by active subscriber
            count and monthly sending limits. Here is what the platform covers as of 25 December 2026.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Newsletter Editors &amp; HeyLite AI</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Build campaigns with drag-and-drop blocks, custom HTML, or plain rich text. Paid tiers add content blocks
              that change by subscriber, auto resend, A/B and multivariate tests, smart sending, and HeyLite AI writing
              and landing page help.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Email Automation Builder</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Set up visual drip workflows triggered by signups, link clicks, dates, e-commerce purchases, or RSS feeds.
              Power plans allow up to 3 triggers per workflow. See our{' '}
              <Link href="/blog/mailerlite-automation" className="font-bold text-indigo-600 hover:underline">
                MailerLite automation guide
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Landing Pages, Websites &amp; Forms</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Publish hosted landing pages, full websites, embedded signup forms, pop-ups, preference centers, and
              offline signups through the iPad Subscribe App. Custom domains work on Comfort, Power, and Enterprise.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Digital Products &amp; Bookings</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sell e-books, downloads, recurring paid newsletters, and free or paid 1:1 and group appointments directly
              via Stripe. Free includes 1 product or booking; Comfort allows 5; Power allows unlimited.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Integrations, API &amp; MCP Server</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Free includes 100+ integrations and paid tiers include 130+ (the directory lists 198 URLs covering Zapier,
              Shopify, WooCommerce, Sheets, and legacy Classic apps). Full REST API and MCP setup details live in our{' '}
              <Link href="/blog/mailerlite-integrations" className="font-bold text-indigo-600 hover:underline">
                MailerLite integrations guide
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Email Verifier &amp; MailerSend</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              MailerLite links to sister tool MailerCheck for list cleaning and sister tool MailerSend for
              transactional emails. For catch-all and gateway domains,{' '}
              <Link href="/bulk-email-verifier" className="font-bold text-indigo-600 hover:underline">
                Giggal.ai bulk verification
              </Link>{' '}
              connects directly to MailerLite.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-white p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="flex items-start gap-3 flex-1">
            <ShieldCheck className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold text-slate-900">
                Keep your MailerLite sender reputation clean
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                MailerLite pauses or suspends accounts whose bounce rates or spam complaints climb. Clean imported CSVs
                and signup lists through Giggal.ai (98.5% accuracy resolving catch-all and gateway mailboxes, 1,000 free
                credits, automatic refunds on Unknown).
              </p>
            </div>
          </div>
          <Link
            href="/integrations"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 transition shrink-0"
          >
            View Direct Integration
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            MailerLite pricing 2027, plans and discount codes
          </h2>
          <p className="text-slate-600 leading-relaxed">
            MailerLite bills by unique <strong>active subscribers</strong> only (duplicates across groups, unsubscribed
            contacts, and bounced emails do not count). Note the plan rename if you read older reviews: Growing Business
            is now <strong>Comfort</strong>, and Advanced is now <strong>Power</strong>. Every new signup starts a
            14-day paid trial with no credit card required, then drops to Free automatically.
          </p>
          <p className="text-slate-600 leading-relaxed">
            For <strong>MailerLite discount codes</strong>, annual billing cuts prices by <strong>10%</strong> on
            Comfort and Power, registered nonprofits receive a <strong>lifetime 30% discount</strong> via{' '}
            <a
              href="https://www.mailerlite.com/help/nonprofit-discount"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-semibold text-indigo-600 hover:underline"
            >
              MailerLite nonprofit pricing
            </a>
            , and seasonal promotions like Black Friday appear during holiday windows. Read billing, auto-upgrade, and
            refund rules in our{' '}
            <Link href="/blog/mailerlite-review" className="font-bold text-indigo-600 hover:underline">
              MailerLite review
            </Link>
            . Each plan included the following on 25 December 2026:
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                <th className="p-4">Feature / Limit</th>
                <th className="p-4">Free</th>
                <th className="p-4">Comfort</th>
                <th className="p-4">Power</th>
                <th className="p-4">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {PLAN_COMPARISON.map((row) => (
                <tr key={row.label}>
                  <td className="p-4 font-bold text-slate-900">{row.label}</td>
                  <td className="p-4">{row.free}</td>
                  <td className="p-4">{row.comfort}</td>
                  <td className="p-4 font-semibold text-indigo-700">{row.power}</td>
                  <td className="p-4">{row.ent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-extrabold text-slate-900">
            Subscriber pricing brackets (USD, monthly vs yearly)
          </h3>
          <p className="text-sm text-slate-600">
            Sampled from all 29 live pricing steps between 500 and 200,000 active subscribers on{' '}
            <a
              href="https://www.mailerlite.com/pricing"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-semibold text-indigo-600 hover:underline"
            >
              mailerlite.com/pricing
            </a>{' '}
            (checked 25 December 2026). Taxes excluded; EUR also supported.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                  <th className="p-4">Active Subscribers</th>
                  <th className="p-4">Comfort Monthly Sends</th>
                  <th className="p-4">Comfort Monthly</th>
                  <th className="p-4">Comfort Yearly (-10%)</th>
                  <th className="p-4">Power Monthly</th>
                  <th className="p-4">Power Yearly (-10%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {SUBSCRIBER_TIERS.map((t) => (
                  <tr key={t.subs}>
                    <td className="p-4 font-bold text-slate-900">{t.subs}</td>
                    <td className="p-4">{t.limit}</td>
                    <td className="p-4">{t.cm}</td>
                    <td className="p-4 font-semibold text-indigo-700">{t.cy}</td>
                    <td className="p-4">{t.pm}</td>
                    <td className="p-4 font-semibold text-indigo-700">{t.py}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <figure className="rounded-2xl border border-slate-200 bg-white p-4">
          <img
            src="/images/mailerlite/mailerlite-pricing-2026-12-25.jpg"
            alt="MailerLite pricing page on 25 December 2026 showing Power at $22.50/mo, Comfort at $10.80/mo, Free at $0/mo, and Enterprise custom plans"
            width={1280}
            height={860}
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-xl border border-slate-100"
          />
          <figcaption className="mt-3 text-xs text-slate-500">
            Live MailerLite pricing grid captured on 25 December 2026 (500-subscriber tier, billed yearly with 10% off).
            Source:{' '}
            <a
              href="https://www.mailerlite.com/pricing"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-indigo-600 font-semibold hover:underline"
            >
              mailerlite.com/pricing
            </a>
            .
          </figcaption>
        </figure>
      </section>

      {/* Pros and Cons */}
      <section id="pros-cons" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            MailerLite pros and cons
          </h2>
          <p className="text-slate-600">
            Compiled directly from the official plan table, Terms of Service, and recurring G2, Capterra, and
            Trustpilot feedback checked on 25 December 2026.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-emerald-900">Pros</h3>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {PROS.map((pro) => (
                <li key={pro} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-white p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-rose-900">Cons</h3>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {CONS.map((con) => (
                <li key={con} className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* User Ratings */}
      <section id="ratings" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            MailerLite user ratings
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Giggal.ai never publishes its own score for third-party tools. These ratings come directly from public
            review platforms checked on 25 December 2026 (MailerLite&apos;s own automation page also cites 6,879+
            reviews across four sites).
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                <th className="p-4">Platform</th>
                <th className="p-4">User Score</th>
                <th className="p-4">Review Count</th>
                <th className="p-4">Checked</th>
                <th className="p-4">Common Themes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {USER_RATINGS.map((r) => (
                <tr key={r.platform}>
                  <td className="p-4 font-bold">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-indigo-700 hover:underline inline-flex items-center gap-1"
                    >
                      {r.platform} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-4 font-extrabold text-slate-900">{r.score}</td>
                  <td className="p-4">{r.count}</td>
                  <td className="p-4 text-xs text-slate-500">{r.checked}</td>
                  <td className="p-4 text-xs leading-relaxed">{r.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Video & Official Sources */}
      <section className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Youtube className="w-6 h-6 text-rose-600" />
              Official MailerLite walkthrough video
            </h2>
            <div className="blog-video-wrap">
              <div className="blog-video-frame">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/A_tXo1SHzCI"
                  title="Email Automation Explained: Triggers, Rules & Actions"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="blog-video-caption">
                Official MailerLite video explaining workflow triggers, rules, and actions (uploaded 18 October 2025).
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">Sources checked (25 December 2026)</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.mailerlite.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  MailerLite Pricing &amp; Plan Matrix <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.mailerlite.com/legal/terms-of-service"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  Terms of Service (Clauses 3, 5, 18, 19, 29) <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.mailerlite.com/about"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  MailerLite About Page <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.mailerlite.com/gdpr-compliance"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  GDPR &amp; ISO 27001 Documentation <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://accounts.mailerlite.com/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  MailerLite Login Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://status.mailerlite.com/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  MailerLite Status Page <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Related Cluster Guides */}
      <section id="guides" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            More MailerLite guides on Giggal.ai
          </h2>
          <p className="text-slate-600">
            Each guide covers one topic without repeating plan tables or pros and cons from this profile.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CLUSTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-indigo-300 transition flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-700">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600">
                Read guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
          MailerLite questions, answered
        </h2>
        <FaqAccordion items={faqs} />
      </section>

      <AltCtaBand headline="Verify MailerLite subscriber lists before you send" />

      <Footer />
    </main>
  )
}
