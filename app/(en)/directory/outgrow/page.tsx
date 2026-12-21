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
  ExternalLink,
  Home,
  ChevronRight,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react'

const CANONICAL = '/directory/outgrow'
const PAGE_URL = `https://giggal.ai${CANONICAL}`

export const metadata: Metadata = {
  title: {
    absolute: 'Outgrow Pricing 2026, Features, Plans & Independent Directory | Giggal.ai',
  },
  description:
    'Outgrow.co pricing packages ($0 to $600/mo annual), feature breakdown, native CRM and Google Sheets integrations, independent G2/Capterra/TrustRadius user scores, and lead email hygiene.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    siteName: 'Giggal.ai',
    title: 'Outgrow Pricing 2026, Features & Independent Directory',
    description:
      'Verified Outgrow.co plans, billing terms, integrations, pros and cons, and real user review scores from G2, Capterra, TrustRadius, and Trustpilot.',
    url: PAGE_URL,
    type: 'article',
    images: [
      {
        url: '/images/outgrow/outgrow-pricing-2026-12-21.jpg',
        width: 1280,
        height: 800,
        alt: 'Outgrow 2026 plans and pricing comparison grid captured on December 21, 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Outgrow Pricing 2026, Features & Directory',
    description:
      'Compare every Outgrow package, coupon eligibility, integration tier, and third-party user rating in one reference page.',
    images: ['/images/outgrow/outgrow-pricing-2026-12-21.jpg'],
  },
}

const directoryArticleLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${PAGE_URL}#article`,
  headline: 'Outgrow Pricing 2026, Features, Plans & Independent Directory',
  description:
    'Structured product directory for Outgrow (outgrow.co), covering all pricing plans, interactive content builders, integrations, separate pros and cons, and verified third-party user ratings.',
  image: ['https://giggal.ai/images/outgrow/outgrow-pricing-2026-12-21.jpg'],
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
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
  name: 'Outgrow',
  url: 'https://outgrow.co/',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Interactive Content, Quiz, and Calculator Builder',
  operatingSystem: 'Web',
  description:
    'No-code interactive marketing software for building calculators, outcome quizzes, graded assessments, surveys, polls, giveaways, chatbots, and product recommendation funnels.',
  featureList: [
    'Numerical ROI, savings, and cost calculators with mathjs formula expressions and conditional logic',
    'Outcome quizzes, graded assessments, eCommerce recommendations, polls, surveys, chatbots, and landing pages',
    'Native CRM, email marketing, Google Sheets, Slack, and JSON HTTP POST webhook integrations',
    'Custom CNAME domain hosting, white-label branding removal, custom fonts, HTML/CSS/JS editors, and email validation toggle on Business plans',
    'SOC 2 Type II certified cloud hosting on Amazon Web Services with encryption in transit and at rest',
  ],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '0.00',
    highPrice: '720.00',
    offerCount: '8',
  },
}

const videoObjectLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Outgrow Builder - The Interactive Tool You Need',
  description:
    'Official walkthrough of the Outgrow interactive calculator, quiz, recommendation, and chatbot builder.',
  thumbnailUrl: ['https://i.ytimg.com/vi/ox_kDWrpjZY/hqdefault.jpg'],
  uploadDate: '2022-12-24T08:14:57-08:00',
  duration: 'PT28S',
  embedUrl: 'https://www.youtube-nocookie.com/embed/ox_kDWrpjZY',
  contentUrl: 'https://www.youtube.com/watch?v=ox_kDWrpjZY',
}

const faqs: FaqItem[] = [
  {
    q: 'Does Outgrow offer a free trial or free package in 2026?',
    a: 'Yes. New workspaces receive a 7-day free trial with Business-tier access and no credit card required at signup. Outgrow also lists a Free Forms and Surveys (Basic) custom plan at $0 per month covering 1 content type (Form and Survey), 4 content pieces, 1 user, and up to 1,200 leads per year (100 per month).',
  },
  {
    q: 'What is the cheapest paid Outgrow pricing plan?',
    a: 'Freelancer Limited costs $14 per month billed annually ($22 per month billed monthly). It includes 5 content types (Outcome Quiz, Assessment, Poll, Calculator, Form and Survey), 5 content pieces, 1 user, and up to 3,000 leads per year.',
  },
  {
    q: 'Which Outgrow package includes custom domain CNAME and branding removal?',
    a: 'Standard custom domain hosting via CNAME ([yourcompany.com]) and Outgrow logo removal sit on the Business plan ($600 per month annual or $720 monthly) and Enterprise packages. Lower tiers host experiences on [yourcompany.outgrow.us] or embed on existing webpages unless upgraded via agency or small-business custom pricing.',
  },
  {
    q: 'Are there Outgrow discounts or coupon programs for startups and nonprofits?',
    a: 'Yes. Choosing annual billing cuts listed rates by up to 44% across Freelancer Limited, Freelancer Pro, Essentials, and Business. Outgrow also runs a Small Business incentive program, Startup Basic ($35/mo annual) and Startup Special ($55/mo annual) packages for qualifying new companies, plus custom nonprofit coupons via live chat or questions@outgrow.co.',
  },
  {
    q: 'How many native integrations come with standard Outgrow plans?',
    a: 'Per the Outgrow pricing FAQ, standard plans include one active native integration per account by default. Connecting multiple CRMs or multiple client accounts requires an agency, enterprise, or paid integration add-on. Notice also a documentation split on Webhooks: support docs require Business or Enterprise for JSON webhooks, while the live pricing grid references Essentials webhook eligibility under its small-business offer.',
  },
  {
    q: 'Why should Outgrow users verify captured lead emails externally with Giggal.ai?',
    a: 'Outgrow builds forms and quizzes quickly, yet email validation is only bundled inside Advanced Access on the $600/mo Business tier. Freelancer, Startup, and Essentials accounts do not inspect accept-all domains or enterprise mail gateways. Exporting leads or connecting [Outgrow via Zapier](/integrations/zapier/outgrow) into [Giggal.ai bulk verification](/bulk-email-verifier) cleans fake and risky signups before CRM campaigns launch.',
  },
]

const POPULAR_PLANS = [
  {
    name: 'Freelancer Limited',
    annual: '$14 / mo',
    monthly: '$22 / mo',
    types: '5 content types (Quiz, Assessment, Poll, Calculator, Form & Survey)',
    pieces: '5 content pieces',
    leads: '3,000 / year (250 / mo)',
    seats: '1 user',
    highlights: 'Standard integrations (1 native app), hosted on yourcompany.outgrow.us, Outgrow branding',
  },
  {
    name: 'Freelancer Pro',
    annual: '$25 / mo',
    monthly: '$45 / mo',
    types: '7 content types (adds eCommerce Recommendation & Giveaway)',
    pieces: '7 content pieces',
    leads: '12,000 / year (1,000 / mo)',
    seats: '1 user',
    highlights: 'Standard integrations, standard analytics, hosted subdomain or webpage embed',
  },
  {
    name: 'Essentials',
    annual: '$95 / mo',
    monthly: '$115 / mo',
    types: '9 content types (adds Chatbot & Landing Page Builder)',
    pieces: 'Unlimited',
    leads: '90,000 / year (7,500 / mo)',
    seats: '3 users',
    highlights: 'Launch in Email, Facebook & Google Pixel, custom tracking scripts, conditional redirects',
  },
  {
    name: 'Business',
    annual: '$600 / mo',
    monthly: '$720 / mo',
    types: 'All content types',
    pieces: 'Unlimited',
    leads: '600,000 / year (50,000 / mo)',
    seats: '10 users',
    highlights: 'Custom CNAME domain, white-label branding, custom fonts, HTML/CSS/JS editors, PDF export, Webhooks, Email validation',
  },
]

const CUSTOM_PLANS = [
  {
    name: 'Free Forms / Surveys (Basic)',
    annual: '$0 / mo',
    monthly: '$0 / mo',
    types: '1 type (Form & Survey)',
    pieces: '4 pieces',
    leads: '1,200 / year (100 / mo)',
    seats: '1 user',
  },
  {
    name: 'Startup Basic (New Companies)',
    annual: '$35 / mo',
    monthly: '$55 / mo',
    types: '7 content types',
    pieces: '3 pieces',
    leads: '9,000 / year (750 / mo)',
    seats: 'See quote / account terms',
  },
  {
    name: 'Startup Special (New Companies)',
    annual: '$55 / mo',
    monthly: '$85 / mo',
    types: '8 content types',
    pieces: '6 pieces',
    leads: '12,000 / year (1,000 / mo)',
    seats: 'See quote / account terms',
  },
  {
    name: 'Enterprise & Agency Custom',
    annual: 'Custom quote',
    monthly: '3-month min term',
    types: 'All content types',
    pieces: 'Unlimited',
    leads: 'Custom volume & overage add-ons',
    seats: '10+ users, SAML SSO (Okta / OneLogin / Azure AD)',
  },
]

const PROS = [
  '7-day Business-level free trial starts without entering credit card details.',
  'Wide format coverage in one account: calculators, outcome quizzes, graded assessments, polls, giveaways, chatbots, and landing pages.',
  'Strong formula engine supporting conditional branching, outcome mapping, and mathjs operators.',
  'Fast direct publishing on hosted outgrow.us subdomains or via 10 embed layouts, including WordPress iframes and exit-intent popups.',
  'SOC 2 Type II compliance, AWS encrypted hosting, and responsive live chat support noted frequently across user reviews.',
]

const CONS = [
  'Large price jump between Essentials ($95/mo annual) and Business ($600/mo annual) if you only want white-label branding or custom HTML/CSS.',
  'Built-in Email validation and JSON Webhooks sit on top tiers, leaving Freelancer accounts dependent on third-party tools like Zapier or Giggal.ai.',
  'Strict billing terms: 48-hour advance cancellation requirement, zero refunds for past charges, and overage add-on fees if traffic or leads spike past plan caps.',
  'Standard plans limit native connections to one integration unless upgraded via agency or integration add-ons.',
  'Complex multi-branch formulas carry a noticeable learning curve compared with basic form builders.',
]

const USER_RATINGS = [
  {
    platform: 'Capterra',
    score: '4.8 / 5',
    volume: '227 reviews',
    url: 'https://www.capterra.com/p/168229/Outgrow/',
    notes: 'High scores for ease of use, customer support, and interactive lead-capture workflows.',
  },
  {
    platform: 'G2',
    score: '4.7 / 5',
    volume: '330+ reviews',
    url: 'https://www.g2.com/products/outgrow/reviews',
    notes: 'Marketers praise interactive calculator templates while noting price steps at higher tiers.',
  },
  {
    platform: 'TrustRadius',
    score: '7.5 / 10',
    volume: 'Verified B2B score',
    url: 'https://www.trustradius.com/products/outgrow',
    notes: 'Highlighted for quiz personalization and CRM routing, with feedback requesting deeper native analytics.',
  },
  {
    platform: 'Trustpilot',
    score: '4.5 / 5',
    volume: 'Verified rating',
    url: 'https://www.trustpilot.com/review/outgrow.co',
    notes: 'Positive comments on template variety and embed speed; critical feedback mainly cites subscription renewals.',
  },
  {
    platform: 'Vendor Homepage Aggregate',
    score: '4.9 / 5',
    volume: '1,000+ reviews cited',
    url: 'https://outgrow.co/',
    notes: 'Self-reported average displayed by Outgrow across external marketing review directories.',
  },
]

const CLUSTER_LINKS = [
  {
    title: 'Outgrow Review 2026: Contracts, Overages & Worth It Check',
    href: '/blog/outgrow-review',
    summary: 'Deep look at billing renewals, 48-hour cancellation rules, no-refund terms, and buyer fit.',
  },
  {
    title: 'What Is Outgrow? Company Overview & Daily Workflow',
    href: '/blog/what-is-outgrow',
    summary: 'Plain explanation of Outgrow, founders Pratham Mittal and Randy Rayess, and VenturePact origins.',
  },
  {
    title: 'Outgrow Login Guide: Password, Code, Social & SAML SSO',
    href: '/blog/outgrow-login',
    summary: 'Direct app.outgrow.co/login walkthrough, OTP codes, Okta/Azure AD SSO limits, and lockouts.',
  },
  {
    title: 'Outgrow Quiz Maker: AI Quiz, Outcome Mapping & Lead Gate',
    href: '/blog/outgrow-quiz-maker',
    summary: 'Step-by-step guide to Outcome Quizzes, Graded Assessments, eCommerce quizzes, and scoring.',
  },
  {
    title: 'Outgrow Google Sheets Integration & CRM Sync Setup',
    href: '/blog/outgrow-google-sheets-integration',
    summary: 'Connect native Sheets, HubSpot, Slack, Pipedrive, and clean synced emails with Giggal.ai.',
  },
  {
    title: 'Complete Outgrow Setup Guide: Calculators, Embeds & CNAME',
    href: '/blog/outgrow-guide',
    summary: 'From 7-day trial signup through WordPress embeds, custom CNAME setup, and email verification.',
  },
]

export default function OutgrowDirectoryPage() {
  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd
        data={breadcrumbTrailLd([
          { name: 'Outgrow Directory', path: CANONICAL },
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
            Outgrow Directory
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.08] text-slate-900">
              Outgrow Pricing 2026, Features &amp; Independent Software Directory
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium">
              <strong>Outgrow</strong> (<code className="text-sm font-semibold text-indigo-700">outgrow.co</code>) is a
              no-code interactive content builder built to capture B2B and consumer leads through ROI calculators,
              outcome quizzes, assessments, polls, and product finders. This reference page documents every official
              Outgrow package, billing limit, integration rule, separate pro and con, and verified user review rating.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 transition"
              >
                Jump to 2026 Pricing
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/blog/outgrow-review"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-indigo-300 hover:text-indigo-700 transition"
              >
                Read Contract &amp; Billing Review
              </Link>
              <a
                href="https://outgrow.co/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-slate-300 transition"
              >
                Visit Outgrow.co
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <img
                src="/images/outgrow/outgrow-homepage-2026-12-21.jpg"
                alt="Outgrow official homepage captured on December 21, 2026 showing interactive calculator and quiz builder trial"
                width={1280}
                height={800}
                className="w-full h-auto rounded-xl border border-slate-100"
              />
              <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                Public Outgrow homepage (<code className="text-slate-700">outgrow.co</code>) captured December 21,
                2026, highlighting the 7-day no-credit-card trial.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Section jump links */}
        <div className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-xs font-bold text-slate-700">
          <a href="#overview" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Company Facts</a>
          <a href="#builders" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Interactive Builders</a>
          <a href="#integrations" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Integrations &amp; Lead Hygiene</a>
          <a href="#pricing" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">2026 Pricing &amp; Packages</a>
          <a href="#pros-cons" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Pros &amp; Cons</a>
          <a href="#ratings" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">User Ratings</a>
          <a href="#guides" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">Outgrow Guides</a>
          <a href="#faqs" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">FAQs</a>
        </div>
      </section>

      {/* Company Overview */}
      <section id="overview" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Outgrow Company Overview &amp; Platform Profile
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Outgrow launched in <strong>2016</strong> through University of Pennsylvania alumni{' '}
            <strong>Pratham Mittal</strong> and <strong>Randy Rayess</strong> as an interactive marketing spin-out of
            their software marketplace <strong>VenturePact</strong>. The platform operates bootstrapped under VenturePact
            US entities, lists <strong>Florida, USA</strong> in its legal footer, and resolves commercial disputes under
            Delaware law through JAMS arbitration.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Founded &amp; Founders</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">2016 (VenturePact)</p>
            <p className="mt-1 text-sm text-slate-600">Pratham Mittal &amp; Randy Rayess</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Security &amp; Hosting</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">SOC 2 Type II</p>
            <p className="mt-1 text-sm text-slate-600">AWS encrypted storage + EU-U.S. DPF</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Free Trial Policy</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">7 Days (Business)</p>
            <p className="mt-1 text-sm text-slate-600">Zero credit card required to test</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Vendor Scale Claims</p>
            <p className="mt-2 text-lg font-extrabold text-slate-900">100K+ Calculators</p>
            <p className="mt-1 text-sm text-slate-600">200M+ visitors across 150+ countries</p>
          </div>
        </div>
      </section>

      {/* Core Features & Content Builders */}
      <section id="builders" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Outgrow Content Types &amp; Interactive Assessment Features
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Outgrow packages up to nine primary interactive formats inside one builder dashboard, with feature access
            governed by plan tier. Marketers pair welcome screens, branched questions, real-time formulas, and lead gates
            without engineering tickets.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">Interactive Calculators</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Build ROI, mortgage, SaaS savings, or custom pricing estimators using mathjs expressions, conditional
              logic, sorting rules, and multi-column real-time result layouts.
            </p>
            <a
              href="https://outgrow.co/website-calculator/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
            >
              Outgrow calculator specs <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">Outcome Quizzes &amp; Assessments</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Create personality or product-match Outcome Quizzes, scored Graded Assessments, or AI-generated quiz
              drafts with custom result redirects and share widgets.
            </p>
            <Link
              href="/blog/outgrow-quiz-maker"
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
            >
              Read Outgrow quiz maker guide <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">Forms, Chatbots &amp; eCommerce</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Launch polls, standard surveys, Shopify/WooCommerce/Magento recommendation funnels, contests, chatbots
              (Essentials+), and hosted landing pages.
            </p>
            <Link
              href="/blog/outgrow-guide"
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
            >
              Full setup &amp; embed handbook <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Integrations & Lead Hygiene */}
      <section id="integrations" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Outgrow Integrations &amp; Lead Email Verification Workflow
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Outgrow connects natively with leading email responders, CRMs, and spreadsheets, though standard plans
              cap active native integrations at <strong>one connection per account</strong> unless expanded through
              agency or enterprise licensing.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Native Syncs:</strong> Google Sheets, HubSpot, Salesforce, Marketo, Eloqua, Slack, Pipedrive,
                  ActiveCampaign, Mailchimp, ConvertKit, AWeber, Drip, and Campaign Monitor.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Limited vs Full Mapping:</strong> Freelancer and Essentials tiers pass lead-form fields only;
                  Business and Enterprise map full question answers and result variables.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Webhooks &amp; Zapier:</strong> Push lead payloads to{' '}
                  <Link href="/integrations/zapier/outgrow" className="font-bold text-indigo-600 hover:underline">
                    Giggal.ai via Zapier
                  </Link>{' '}
                  or export{' '}
                  <Link href="/blog/outgrow-google-sheets-integration" className="font-bold text-indigo-600 hover:underline">
                    Outgrow leads to Google Sheets
                  </Link>{' '}
                  before cold follow-ups begin.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-indigo-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              Why verify Outgrow quiz &amp; calculator leads?
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Interactive quizzes often pull throwaway, typo, or catch-all work addresses from visitors chasing an
              instant score. Built-in Email validation in Outgrow stays locked behind the $600/mo Business plan and does
              not resolve accept-all servers or Secure Email Gateways.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Running exported spreadsheets or automated triggers through{' '}
              <Link href="/bulk-email-verifier" className="font-bold text-indigo-600 hover:underline">
                Giggal.ai Bulk Email Verifier
              </Link>{' '}
              catches invalid, disposable, and risky B2B mailboxes at 98.5% accuracy (1,000 free credits on signup).
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Table & Screenshot */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Outgrow Pricing Official Breakdown (2026 Packages &amp; Discounts)
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Outgrow splits packages into Popular Plans and Custom Plans. Annual prepayment discounts listed rates by up
            to <strong>44%</strong>. Note one discrepancy in primary vendor pages: the live pricing grid cites webhook
            access on Essentials with the small-business incentive, whereas Outgrow support docs restrict Webhooks
            strictly to Business and Enterprise.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                <th className="p-4">Popular Plan</th>
                <th className="p-4">Annual Price</th>
                <th className="p-4">Monthly Price</th>
                <th className="p-4">Leads Cap</th>
                <th className="p-4">Content &amp; Seats</th>
                <th className="p-4">Notable Included Features</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {POPULAR_PLANS.map((plan) => (
                <tr key={plan.name}>
                  <td className="p-4 font-bold text-slate-900">{plan.name}</td>
                  <td className="p-4 font-bold text-indigo-700">{plan.annual}</td>
                  <td className="p-4">{plan.monthly}</td>
                  <td className="p-4">{plan.leads}</td>
                  <td className="p-4">
                    {plan.pieces} / {plan.seats}
                  </td>
                  <td className="p-4 text-xs leading-relaxed">
                    <strong>{plan.types}.</strong> {plan.highlights}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                <th className="p-4">Custom / Startup Package</th>
                <th className="p-4">Annual Price</th>
                <th className="p-4">Monthly Option</th>
                <th className="p-4">Content Types &amp; Pieces</th>
                <th className="p-4">Leads Cap</th>
                <th className="p-4">Access Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {CUSTOM_PLANS.map((plan) => (
                <tr key={plan.name}>
                  <td className="p-4 font-bold text-slate-900">{plan.name}</td>
                  <td className="p-4 font-semibold text-indigo-700">{plan.annual}</td>
                  <td className="p-4">{plan.monthly}</td>
                  <td className="p-4">
                    {plan.types}, {plan.pieces}
                  </td>
                  <td className="p-4">{plan.leads}</td>
                  <td className="p-4">{plan.seats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="rounded-2xl border border-slate-200 bg-white p-4">
          <img
            src="/images/outgrow/outgrow-pricing-2026-12-21.jpg"
            alt="Outgrow official Plans and Pricing matrix on outgrow.co/pricing captured December 21, 2026"
            width={1280}
            height={800}
            className="w-full h-auto rounded-xl border border-slate-100"
          />
          <figcaption className="mt-3 text-xs text-slate-500">
            Official Outgrow.co pricing matrix captured December 21, 2026 showing Popular Plans annual rates (up to 44%
            savings vs monthly billing). Source:{' '}
            <a
              href="https://outgrow.co/pricing/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-indigo-600 font-semibold hover:underline"
            >
              outgrow.co/pricing
            </a>
            .
          </figcaption>
        </figure>
      </section>

      {/* Separate Pros and Cons */}
      <section id="pros-cons" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Outgrow Pros and Cons
          </h2>
          <p className="text-slate-600">
            Balanced takeaways compiled from Outgrow&apos;s official feature matrix, billing terms, and verified review
            patterns.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-emerald-900">Verified Strengths (Pros)</h3>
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
            <h3 className="text-lg font-extrabold text-rose-900">Documented Limitations (Cons)</h3>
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

      {/* Third-Party User Ratings */}
      <section id="ratings" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Third-Party Outgrow User Ratings &amp; Review Sources
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Giggal.ai does not assign editorial star scores. Below are public rating snapshots from independent B2B
            software review platforms alongside Outgrow&apos;s vendor-cited homepage average.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                <th className="p-4">Platform</th>
                <th className="p-4">Public Score</th>
                <th className="p-4">Sample Volume</th>
                <th className="p-4">Reviewer Highlights</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {USER_RATINGS.map((row) => (
                <tr key={row.platform}>
                  <td className="p-4 font-bold">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-indigo-700 hover:underline inline-flex items-center gap-1"
                    >
                      {row.platform} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-4 font-extrabold text-slate-900">{row.score}</td>
                  <td className="p-4">{row.volume}</td>
                  <td className="p-4 text-xs leading-relaxed">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Video & Primary Documentation */}
      <section className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Youtube className="w-6 h-6 text-rose-600" />
              Official Outgrow Builder Walkthrough
            </h2>
            <div className="blog-video-wrap">
              <div className="blog-video-frame">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/ox_kDWrpjZY"
                  title="Outgrow Builder - The Interactive Tool You Need"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="blog-video-caption">
                Outgrow official overview showing interactive calculators, quizzes, recommendations, and chatbots.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">Primary Documentation Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://outgrow.co/pricing/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  Outgrow Plans &amp; Pricing <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://outgrow.co/tos/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  Terms of Service &amp; JAMS Arbitration <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://support.outgrow.co/docs/billing"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  Billing, Cancellation &amp; Overage Docs <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://support.outgrow.co/docs/embedding-basics"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  Webpage &amp; WordPress Embed Documentation <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://app.outgrow.co/login"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  Outgrow Workspace Login Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Cluster Guides Navigation */}
      <section id="guides" className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            Deep-Dive Outgrow Guides on Giggal.ai
          </h2>
          <p className="text-slate-600">
            Explore dedicated guides covering contract fine print, login troubleshooting, quiz building, native
            Google Sheets syncing, and setup workflows.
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

      {/* FAQ Accordion */}
      <section id="faqs" className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
          Outgrow Directory Frequently Asked Questions
        </h2>
        <FaqAccordion items={faqs} />
      </section>

      <AltCtaBand headline="Verify leads captured inside Outgrow before they bounce" />

      <Footer />
    </main>
  )
}
