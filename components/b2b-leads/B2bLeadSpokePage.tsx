import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/landing/MotionRuntime'
import FaqAccordion from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import CatchAllRecoveryCalculator from '@/components/agency-leads/CatchAllRecoveryCalculator'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbTrailLd, ORG_ID } from '@/lib/schema'
import B2bLeadCsvInspector from './B2bLeadCsvInspector'
import type { B2bLeadBrandConfig } from '@/lib/b2bLeadsData'
import { B2B_LEADS_LIST } from '@/lib/b2bLeadsData'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Youtube,
  FileText,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

const APP_URL = 'https://emailverifier.giggal.ai/sign-up'

export default function B2bLeadSpokePage({ brand }: { brand: B2bLeadBrandConfig }) {
  const path = `/b2b-leads/${brand.slug}`
  const canonicalUrl = `https://giggal.ai${path}`

  const softwareLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl}#software`,
    name: `Giggal.ai ${brand.name} Email Verification and List Cleaning`,
    url: canonicalUrl,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'B2B Lead Database Email Verification and CSV Cleaning',
    operatingSystem: 'Web',
    description: brand.metaDescription,
    publisher: { '@id': ORG_ID },
    featureList: [
      `Direct live mailbox verification for ${brand.name} CSV and Excel exports`,
      'Deep catch-all domain check turning risky statuses into Deliverable or Undeliverable at 98.5% accuracy',
      'Verification for corporate domains behind Proofpoint, Mimecast, Barracuda, and Cisco IronPort',
      'Role-based, free webmail, disposable, and duplicate flags included on exported CSV rows',
      '1,000 free credits on signup (no card needed) and automatic refunds for Unknown results',
    ],
  }

  const breadcrumbData = breadcrumbTrailLd([
    { name: 'B2B Lead Databases', path: '/b2b-leads' },
    { name: brand.shortName, path },
  ])
  const faqData = faqPageLd(brand.faqs)

  const otherBrands = B2B_LEADS_LIST.filter((b) => b.slug !== brand.slug)

  const sectionTitle = 'text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight'
  const subTitle = 'text-lg md:text-xl font-bold text-slate-900 tracking-tight'
  const proseP = 'text-slate-600 leading-relaxed text-sm md:text-base font-medium'
  const card = 'rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
  const linkCls = 'text-indigo-600 font-bold hover:underline'

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd data={softwareLd} />
      <JsonLd data={breadcrumbData} />
      <JsonLd data={faqData} />

      <div className="absolute top-0 left-1/4 w-[840px] h-[840px] -translate-x-[120px] -translate-y-[120px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_60%)] -z-10 pointer-events-none" />

      <MotionRuntime />
      <Navbar />

      {/* ── HERO SECTION WITH INTERACTIVE CSV INSPECTOR ── */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.07] text-slate-900">
              {brand.heroTitlePrefix}{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">
                {brand.heroTitleAccent}
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
              {brand.heroSummary}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shadow-lg shadow-indigo-600/25 transition-colors text-sm"
              >
                <span>Verify {brand.name} leads free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href="/public/docs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold hover:border-indigo-200 transition-colors text-sm"
              >
                <span>API documentation</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 text-[13px] font-semibold text-slate-500">
              {['1,000 free credits', 'No card needed', '1 credit per check, catch-all included'].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" strokeWidth={3} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <B2bLeadCsvInspector platform={brand.slug} />
        </div>

        {/* Verified Stats Strip */}
        <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { v: '< 3% bounces', l: `Typical bounce rate on cleaned ${brand.name} lists (aim under 2% for cold outreach)` },
            { v: '98.5% accuracy', l: `Verified accuracy checking ${brand.name} corporate and catch-all addresses` },
            { v: '50,000 rows', l: `Upload your ${brand.name} CSV or Excel export and download clean CSV results` },
          ].map((m) => (
            <div key={m.v} className={`${card} p-5`}>
              <dt className="sr-only">{m.v}</dt>
              <dd>
                <span className="block text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent">
                  {m.v}
                </span>
                <span className="block text-xs sm:text-sm text-slate-600 font-medium mt-1">{m.l}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── INTERACTIVE CATCH-ALL RECOVERY CALCULATOR ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 pb-16">
        <CatchAllRecoveryCalculator platformLabel={brand.name} defaultCatchAllRate={brand.defaultCatchAllRate} />
      </section>

      {/* ── DEEP PROSE GUIDE (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-12 border-t border-slate-200 space-y-12">
        <div className="space-y-4">
          <h2 className={sectionTitle}>Why verify {brand.name} CSV exports before sending cold email?</h2>
          {brand.dataMechanismOverview.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm md:text-base font-medium">
            {brand.whyStaleOrRisky.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>How to run {brand.name} email verification step by step</h2>
          <p className={proseP}>
            Follow this clean five-step workflow to convert a raw {brand.name} spreadsheet into a bounce-safe list before importing contacts into your sequencer:
          </p>
          <ol className="list-decimal pl-5 space-y-3 text-slate-600 text-sm md:text-base font-medium">
            {brand.exportSteps.map((s, i) => (
              <li key={i}>
                <strong className="text-slate-900">{s.stepTitle}:</strong> {s.stepDetail}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>Resolving {brand.name} catch-all domains and Secure Email Gateways</h2>
          {brand.catchAllReality.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
          <p className={proseP}>
            Corporate prospects pulled from {brand.name} also frequently route through enterprise security filters including Mimecast, Proofpoint, Barracuda, and Cisco IronPort. Where legacy checks give up and stamp Unknown, Giggal.ai verifies addresses behind 12 <Link href="/seg-email-verification" className={linkCls}>Secure Email Gateways</Link> directly and refunds credits for any rare temporary greylisted check returning Unknown.
          </p>
        </div>
      </section>

      {/* ── STATUS MAPPING & COMPARISON TABLES (max-w-6xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 space-y-12">
        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>{brand.name} email status codes vs. Giggal.ai verification</h2>
            <p className={proseP}>
              Understand what each label inside a {brand.name} CSV export means and how deep {brand.primaryKeyword} resolves ambiguity before sending.
            </p>
          </div>
          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    <th className="py-3 px-4 whitespace-nowrap">{brand.name} Label</th>
                    <th className="py-3 px-4">What It Means</th>
                    <th className="py-3 px-4 whitespace-nowrap">Cold Bounce Risk</th>
                    <th className="py-3 px-4">How Giggal.ai Resolves It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {brand.statusRows.map((row) => (
                    <tr key={row.nativeStatus} className="align-top">
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{row.nativeStatus}</td>
                      <td className="py-3.5 px-4 text-slate-600">{row.whatItMeans}</td>
                      <td className="py-3.5 px-4 text-slate-700 font-semibold whitespace-nowrap">{row.bounceRisk}</td>
                      <td className="py-3.5 px-4 text-emerald-700 font-semibold">{row.giggalAction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Comparison Card Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`${card} p-6 space-y-3`}>
            <h3 className={subTitle}>Built-in {brand.name} probing limits</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-medium">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Leaves catch-all and accept-all corporate domains unresolved as Risky, Catch-all, or Unknown.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Cached profile lookups go stale whenever prospects change employers or companies change domains.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Basic handshakes fail on enterprise Proofpoint, Mimecast, and Barracuda gateways.</span>
              </li>
            </ul>
          </div>

          <div className={`${card} p-6 space-y-3 border-emerald-200 bg-emerald-50/30`}>
            <h3 className={subTitle}>Giggal.ai {brand.name} verification</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Resolves catch-all addresses at 98.5% accuracy into plain Deliverable or Undeliverable outcomes.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Detects role accounts, free consumer webmail, disposable traps, and duplicate rows in one CSV pass.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Flat 1 credit per email with Unknown checks refunded automatically and 1,000 free credits to start.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── DELIVERABILITY STANDARDS & TECHNICAL CHECKLIST (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-12 border-t border-slate-200 space-y-8">
        <div className="space-y-4">
          <h2 className={sectionTitle}>Keeping cold {brand.name} outreach under the 2% bounce ceiling</h2>
          <p className={proseP}>
            Both Google Workspace and Microsoft 365 monitor outbound bounce percentages and user spam complaints strictly. Lists verified by Giggal.ai typically average under 3% bounces across broad segments, while cold sales teams should remove Undeliverable, Disposable, and unwanted Role-based contacts so hard bounces remain below 2%.
          </p>
          <p className={proseP}>
            Before launching sequences on your cleaned {brand.name} list, check your sending infrastructure using our free tools: filter shared inboxes with the <Link href="/role-account-checker" className={linkCls}>Role Account Checker</Link>, stay under 10 DNS lookups with the <Link href="/spf-flattener" className={linkCls}>SPF Flattener</Link>, inspect IP health in our <Link href="/ip-reputation-checker" className={linkCls}>IP Reputation Checker</Link>, and confirm <Link href="/dmarc-checker" className={linkCls}>DMARC</Link> plus <Link href="/dkim-checker" className={linkCls}>DKIM</Link> records pass. You can also automate live list verification across <Link href="/integrations" className={linkCls}>Zapier, n8n, HubSpot, Clay API, and MCP</Link>.
          </p>
        </div>
      </section>

      {/* ── VERIFIED EXTERNAL SOURCES, DOCS & YOUTUBE WALKTHROUGHS (max-w-6xl, rel="nofollow") ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Official {brand.name} documentation, YouTube tutorials, and sender guides</h2>
          <p className={proseP}>
            Review official {brand.name} export help articles, video walkthroughs, and Google and Microsoft bulk sender requirements for {brand.primaryKeyword}. External links below carry <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">rel=&quot;nofollow&quot;</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {brand.externalResources.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className={`${card} p-5 hover:border-indigo-300 transition-colors flex flex-col justify-between space-y-3 group`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {res.kind === 'YouTube Guide' ? (
                      <Youtube className="w-3.5 h-3.5 text-rose-600" />
                    ) : (
                      <FileText className="w-3.5 h-3.5 text-indigo-600" />
                    )}
                    {res.kind}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
                  {res.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{res.description}</p>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">Source: {res.sourceName}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── RELATED B2B DATABASE GUIDES (max-w-6xl) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className={subTitle}>Verify exports from other B2B lead databases</h2>
          <Link href="/b2b-leads" className={linkCls}>
            View all B2B lead guides →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {otherBrands.map((b) => (
            <Link
              key={b.slug}
              href={`/b2b-leads/${b.slug}`}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {/* ── FAQ SECTION (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-16 border-t border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h2 className={sectionTitle}>{brand.name} Email Verification FAQs</h2>
        </div>
        <FaqAccordion items={brand.faqs} />
      </section>

      <AltCtaBand
        headline={`Clean your ${brand.name} exports before launching campaigns`}
        supporting="98.5% accuracy on business lists, catch-all verification included, and 1,000 free credits."
        buttonText={`Verify ${brand.name} leads free`}
      />

      <Footer />
    </main>
  )
}
