import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import {
  ArrowRight, Check, Building2, Database, Code2, Users, Layers, Server,
  FileUp, Plug, Infinity as InfinityIcon, Gauge, UserPlus, Upload, FileSearch, Download,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import RatingChips from '@/components/landing/RatingChips'
import EnterpriseContactForm from '@/components/pages/Enterprise/EnterpriseContactForm'
import { RAW_OFFERS, planCents, MONTHLY_PERCENT_OFF, YEARLY_PERCENT_OFF } from '@/components/landing/pricingOffers'
import { breadcrumbLd, faqPageLd } from '@/lib/schema'

// Enterprise and high-volume email verification page. Every price on it is computed
// from RAW_OFFERS and planCents, so it always matches /pricing and the dashboard.
// Product facts come from the pricing page, the verification API page and the
// privacy policy. Do not add certifications, SLAs or response times we do not have.

const PATH = '/enterprise'
const SIGNUP_URL = 'https://emailverifier.giggal.ai/sign-up'

const TITLE = 'Enterprise Email Verification for High-Volume Lists | Giggal.ai'
const DESCRIPTION =
  'Enterprise email verification for agencies, data providers and sales teams. Valid or invalid results on catch-all and SEG addresses, with volume pricing.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    siteName: 'Giggal.ai',
    title: TITLE,
    description: DESCRIPTION,
    url: `https://giggal.ai${PATH}`,
    type: 'website',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: 'Giggal.ai enterprise email verification' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-card.png'] },
}

// ── Prices, computed from the public price list ─────────────────────────────
const usd = (cents: number) =>
  `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const VOLUME_ROWS = [100_000, 300_000, 500_000, 1_000_000].map((credits) => {
  const offer = RAW_OFFERS.find((o) => o.credits === credits)
  if (!offer) throw new Error(`No offer for ${credits} credits`)
  const pay = planCents(offer, 'pay')
  const sub = planCents(offer, 'sub')
  const yearMonthly = planCents(offer, 'year') / 12
  return {
    credits,
    pay,
    sub,
    yearMonthly,
    perThousand: yearMonthly / (credits / 1000),
  }
})
const MILLION = VOLUME_ROWS[VOLUME_ROWS.length - 1]

// ── Content ─────────────────────────────────────────────────────────────────
const teams = [
  {
    Icon: Users,
    title: 'Lead generation and cold email agencies',
    body: 'You clean lists for many clients every week. Verify each client list before it reaches a sending domain, so one bad list does not damage that domain. Credits never expire, so a quiet month costs nothing.',
  },
  {
    Icon: Database,
    title: 'B2B data providers and lead databases',
    body: 'Your customers judge your data by its bounce rate. Verify records before you sell or refresh them. The API takes batch jobs of up to 50,000 addresses each.',
  },
  {
    Icon: Code2,
    title: 'SaaS platforms',
    body: 'Check addresses at signup or inside your own product with the REST API. Each call returns a status, a score from 0 to 100 and mailbox flags in one JSON response.',
  },
  {
    Icon: Building2,
    title: 'Sales and marketing teams with large CRMs',
    body: 'Keep a large contact database accurate. Verify HubSpot contacts directly, or connect Salesforce and other tools through Zapier or n8n.',
  },
]

const included = [
  {
    Icon: Layers,
    title: 'Custom credit volume',
    body: 'Plans above the public price list, sized to your monthly volume. Tell us the volume and we quote a price.',
  },
  {
    Icon: Server,
    title: 'Dedicated IP verification pool',
    body: 'High-volume accounts can have a separate pool of verification IP addresses, set up on request.',
  },
  {
    Icon: Gauge,
    title: 'Higher API rate limits',
    body: 'A standard API key allows 300 requests every 15 minutes. For high-volume accounts, we raise this limit on your account to match your traffic.',
  },
  {
    Icon: Plug,
    title: 'Integrations',
    body: 'A direct HubSpot integration, Zapier, n8n, and an MCP server for Claude, ChatGPT, Cursor and VS Code.',
  },
  {
    Icon: InfinityIcon,
    title: 'Credits never expire',
    body: 'Credits stay in your account until you use them, on every plan. Buy once and use them over months or years.',
  },
  {
    Icon: FileUp,
    title: 'More bulk files at once',
    body: 'A standard account can queue 2 bulk files at a time in the app. High-volume accounts can run more files side by side. Each file holds up to 50,000 addresses.',
  },
]

const steps = [
  {
    Icon: UserPlus,
    title: 'Test on your own data',
    body: 'Create an account and get 1,000 free credits with no card. Run a sample of your real list, including catch-all contacts.',
  },
  {
    Icon: Upload,
    title: 'Upload or connect',
    body: 'Upload CSV or Excel files, send batch jobs through the API, or verify contacts inside HubSpot.',
  },
  {
    Icon: FileSearch,
    title: 'Read the results',
    body: 'Each row gets a valid or invalid result, plus flags for catch-all, disposable, role-based and free webmail addresses.',
  },
  {
    Icon: Download,
    title: 'Export or sync',
    body: 'Download CSV, Excel or JSON, or read the results from Giggal contact properties in HubSpot.',
  },
]

const faqs: FaqItem[] = [
  {
    q: 'What is enterprise email verification?',
    a: 'It is email verification for large and regular volumes, often hundreds of thousands or millions of addresses a month. It usually comes with custom pricing, API access at scale and a direct contact at the vendor.',
  },
  {
    q: 'How much does high-volume email verification cost at Giggal.ai?',
    a: `A pack of 1,000,000 credits costs ${usd(MILLION.pay)} as a one-time purchase. On the yearly plan, the same monthly volume costs ${usd(MILLION.yearMonthly)} a month, which is ${usd(MILLION.perThousand)} per 1,000 emails. Above 1 million credits a month, we quote a custom price.`,
  },
  {
    q: 'Do catch-all and SEG-protected addresses cost extra?',
    a: 'No. In the app and on single API checks, every address costs 1 credit, including catch-all, accept-all and SEG-protected addresses. In API batch jobs, catch-all addresses are checked in a second job, at 1 credit for each catch-all address.',
  },
  {
    q: 'Can we verify large lists through the API?',
    a: 'Yes. The REST API accepts batch jobs of up to 50,000 addresses each. You submit a job with one call and check its status until it is complete. Single real-time checks are also available.',
  },
  {
    q: 'What are the API rate limits?',
    a: 'A standard API key allows 300 requests every 15 minutes. It can also create 30 batch jobs and make 600 job status checks every 15 minutes. Each batch job holds up to 50,000 addresses. For high-volume accounts, we raise the request limit on the account to match your traffic.',
  },
  {
    q: 'How many bulk files can we upload at once?',
    a: 'A standard account can queue 2 bulk files at a time in the app, with up to 50,000 addresses in each file. High-volume accounts can run more files at once. Batch jobs sent through the API have their own limit of 30 jobs every 15 minutes.',
  },
  {
    q: 'Do credits expire?',
    a: 'No. Credits stay in your account until you use them, on one-time packs, monthly plans and yearly plans.',
  },
  {
    q: 'Can we test Giggal.ai before we buy a volume plan?',
    a: 'Yes. Every new account gets 1,000 free credits with no card, and they work on bulk files. Use them on a sample of your own list.',
  },
  {
    q: 'Do you offer a dedicated IP verification pool?',
    a: 'Yes, for high-volume accounts, on request. Mention it in the quote form and we include it in your plan.',
  },
]

export default function EnterprisePage() {
  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
      <JsonLd data={breadcrumbLd('Enterprise', PATH)} />
      <JsonLd data={faqPageLd(faqs)} />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-900">
          Enterprise email verification for{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">high-volume lists</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed">
          Giggal.ai verifies large B2B lists for agencies, data providers, SaaS platforms and sales teams. Most
          verifiers mark catch-all addresses as risky and addresses behind a secure email gateway as unknown.
          Giggal returns valid or invalid for both, at 1 credit per address.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a href="#quote" className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-600/20 transition-all">
            Get a volume quote <ArrowRight className="w-4 h-4" />
          </a>
          <a href={SIGNUP_URL} className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border-2 border-slate-200 hover:border-indigo-300 text-slate-800 font-black rounded-xl transition-all">
            Test 1,000 emails free
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2 text-xs font-bold text-slate-600">
          {['98.5% accuracy on business lists', '15 secure email gateways detected', '1 credit per address, catch-all included', 'Credits never expire'].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" /> {t}
            </span>
          ))}
        </div>
        <div className="pt-6">
          <RatingChips />
        </div>
      </section>

      {/* Who it is for */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Who uses high-volume email verification</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">
            Giggal.ai volume plans are built for four kinds of teams. Each one verifies large lists on a regular schedule.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teams.map(({ Icon, title, body }) => (
            <div key={title} className="bg-white border-2 border-slate-200 rounded-2xl p-6 card-vivid-shadow flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
              <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why catch-all and SEG matter */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Why catch-all and SEG results matter at high volume</h2>
        <p className="text-base text-slate-600 leading-relaxed">
          A standard verifier asks the recipient&apos;s mail server if a mailbox exists. A catch-all domain answers yes for
          every address, real or fake. A secure email gateway, such as Proofpoint, Mimecast or Barracuda, accepts every
          address at the edge and filters the mail later.
        </p>
        <p className="text-base text-slate-600 leading-relaxed">
          So most verifiers mark catch-all addresses as risky or accept-all, and they mark addresses behind a gateway as
          unknown. On a B2B list, these are often company addresses, the contacts sales teams want most.
        </p>
        <p className="text-base text-slate-600 leading-relaxed">
          With a small list, you can check these contacts by hand. With a million contacts, you have two bad choices.
          You can send to them and risk hard bounces, or delete them and lose real buyers.
        </p>
        <p className="text-base text-slate-600 leading-relaxed">
          Giggal.ai checks these addresses as well and returns valid or invalid. Read how it works for{' '}
          <Link href="/catch-all-verification" className="text-indigo-600 font-bold hover:underline">catch-all verification</Link>{' '}
          and for{' '}
          <Link href="/seg-email-verification" className="text-indigo-600 font-bold hover:underline">addresses behind secure email gateways</Link>.
        </p>
      </section>

      {/* Pricing by volume */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Enterprise email verification pricing by volume</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">
            These prices come from our public price list. Monthly plans are {MONTHLY_PERCENT_OFF}% off the pack price.
            Yearly plans are {YEARLY_PERCENT_OFF}% off, with all 12 months of credits added at once.
          </p>
        </div>
        <div className="overflow-x-auto bg-white border-2 border-slate-200 rounded-2xl card-vivid-shadow">
          <table className="w-full min-w-[640px] text-sm text-left">
            <thead className="bg-slate-50 text-xs font-black text-slate-700 uppercase tracking-wide">
              <tr>
                <th className="px-5 py-4">Credits a month</th>
                <th className="px-5 py-4">One-time pack</th>
                <th className="px-5 py-4">Monthly plan</th>
                <th className="px-5 py-4">Yearly plan, per month</th>
                <th className="px-5 py-4">Yearly cost per 1,000 emails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {VOLUME_ROWS.map((r) => (
                <tr key={r.credits}>
                  <td className="px-5 py-4 font-black text-slate-900">{r.credits.toLocaleString('en-US')}</td>
                  <td className="px-5 py-4">{usd(r.pay)}</td>
                  <td className="px-5 py-4">{usd(r.sub)}</td>
                  <td className="px-5 py-4">{usd(r.yearMonthly)}</td>
                  <td className="px-5 py-4 text-emerald-700 font-black">{usd(r.perThousand)}</td>
                </tr>
              ))}
              <tr className="bg-indigo-50/60">
                <td className="px-5 py-4 font-black text-slate-900">More than 1,000,000</td>
                <td className="px-5 py-4" colSpan={4}>
                  Custom plan.{' '}
                  <a href="#quote" className="text-indigo-600 font-black hover:underline">Get a volume quote</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-center text-xs text-slate-500 font-semibold">
          Prices in US dollars. Every plan includes catch-all and SEG verification. See all packs on the{' '}
          <Link href="/pricing" className="text-indigo-600 font-bold hover:underline">pricing page</Link>.
        </p>
      </section>

      {/* What big accounts get */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">What high-volume accounts get</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">
            Every feature works on every plan. Large accounts also get custom volume, higher limits and a dedicated IP pool.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {included.map(({ Icon, title, body }) => (
            <div key={title} className="bg-white border-2 border-slate-200 rounded-2xl p-6 card-vivid-shadow flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
                <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-slate-600 font-semibold">
          Building verification into your own product? Read the{' '}
          <Link href="/email-verification-api" className="text-indigo-600 font-bold hover:underline">email verification API</Link>{' '}
          page.
        </p>
      </section>

      {/* How it works */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">How to verify a large email list with Giggal.ai</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ Icon, title, body }, i) => (
            <div key={title} className="bg-white border-2 border-slate-200 rounded-2xl p-6 card-vivid-shadow space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-black flex items-center justify-center">{i + 1}</span>
                <Icon className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
              <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Data handling */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">How we handle your data</h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Large buyers often ask how their lists are handled before they sign. Here is what applies to every account today.
        </p>
        <ul className="space-y-3 text-base text-slate-600 leading-relaxed">
          {[
            'Giggal.ai is run by TargetPulse Ltd. Our privacy policy sets out the legal basis for processing under GDPR.',
            'Data is encrypted in transit and at rest.',
            'Card payments go through Stripe. We do not store card details.',
            'We keep personal data only as long as the purposes in the privacy policy need it. Then we delete or anonymize it.',
            'If your security team has a questionnaire, send it with the quote form below.',
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-500 font-semibold">
          Full details are in the{' '}
          <Link href="/privacy-policy" className="text-indigo-600 font-bold hover:underline">privacy policy</Link>.
        </p>
      </section>

      {/* Quote form */}
      <section id="quote" className="cv-section scroll-mt-24 max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Get a quote for your email volume</h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Tell us how many emails you verify each month and how you work. We reply by email with a plan and a price.
            </p>
            <ul className="space-y-2.5 text-sm font-semibold text-slate-600">
              {[
                'Custom pricing above 1 million credits a month',
                'Higher API rate limits and more bulk files at once',
                'Dedicated IP verification pool on request',
                'A setup for bulk files, the API or HubSpot',
                'Answers for your security team',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <EnterpriseContactForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Enterprise email verification questions</h2>
        </div>
        <FaqAccordion items={faqs} />
      </section>

      <AltCtaBand
        headline="Test Giggal.ai on your own list first"
        supporting="1,000 free credits, no card required. They work on bulk files."
        buttonText="Start with 1,000 free credits"
      />

      <Footer />
    </main>
  )
}
