import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/landing/MotionRuntime'
import FaqAccordion from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import SendingInboxesNote from '@/components/verify-for/SendingInboxesNote'
import CatchAllRecoveryCalculator from '@/components/agency-leads/CatchAllRecoveryCalculator'
import SequencerCsvInspector from '@/components/verify-for/SequencerCsvInspector'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbLd, ORG_ID } from '@/lib/schema'
import {
  VERIFY_FOR_WAVE2_LIST,
  EXISTING_VERIFY_FOR_TOOLS,
  type VerifyForWave2Config,
} from '@/lib/verifyForWave2Data'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ExternalLink,
  FileText,
  ShieldCheck,
  Youtube,
} from 'lucide-react'

const APP_URL = 'https://emailverifier.giggal.ai/sign-up'

export default function VerifyForWave2Page({ brand }: { brand: VerifyForWave2Config }) {
  const path = `/verify-for/${brand.slug}`
  const canonicalUrl = `https://giggal.ai${path}`

  const softwareLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl}#software`,
    name: `Giggal.ai ${brand.name} Email Verification`,
    url: canonicalUrl,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Cold Email Sequencer Verification and List Cleaning',
    operatingSystem: 'Web',
    description: brand.metaDescription,
    publisher: { '@id': ORG_ID },
    featureList: [
      `Direct live mailbox verification for ${brand.name} prospect CSV imports`,
      'Deep catch-all verification turning accept-all corporate domains into Deliverable or Undeliverable at 98.5% accuracy',
      'Verification for domains behind Proofpoint, Mimecast, Barracuda, and Cisco IronPort',
      'Detection for role-based accounts, free webmail, disposable traps, and duplicate rows',
      '1,000 free credits on signup (no card needed) with automatic Unknown refunds',
    ],
  }

  const breadcrumbData = breadcrumbLd(`${brand.name} Verification`, path)
  const faqData = faqPageLd(brand.faqs)

  const otherWave2 = VERIFY_FOR_WAVE2_LIST.filter((b) => b.slug !== brand.slug)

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
      <Navbar tone="light" />

      {/* ── HERO SECTION WITH INTERACTIVE CSV INSPECTOR (max-w-6xl per CLAUDE.md) ── */}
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
                <span>Clean {brand.name} CSV free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href="/bulk-email-verifier"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold hover:border-indigo-200 transition-colors text-sm"
              >
                <span>Bulk email verifier</span>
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

          <SequencerCsvInspector platform={brand.slug} />
        </div>

        <SendingInboxesNote tool={brand.name} slug={brand.slug} />

        {/* Verified Stats Strip */}
        <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { v: '< 3% bounces', l: `Typical bounce rate on cleaned ${brand.name} lists (target under 2% for cold campaigns)` },
            { v: '98.5% accuracy', l: `Verified accuracy checking ${brand.name} corporate and catch-all addresses` },
            { v: '50,000 rows', l: `Upload your ${brand.name} CSV or Excel list and export clean columns ready to import` },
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

      {/* ── INTERACTIVE CATCH-ALL RECOVERY CALCULATOR (max-w-6xl) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 pb-16 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Estimate {brand.name} catch-all recovery before launch</h2>
          <p className={proseP}>
            Model how many valid {brand.name} catch-all contacts Giggal.ai recovers and how many bad rows are removed before sending.
          </p>
        </div>
        <CatchAllRecoveryCalculator platformLabel={brand.name} defaultCatchAllRate={brand.defaultCatchAllRate} />
      </section>

      {/* ── DEEP PROSE GUIDE (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-12 border-t border-slate-200 space-y-12">
        <div className="space-y-4">
          <h2 className={sectionTitle}>{brand.whyVerifyHeading}</h2>
          {brand.whyVerifyIntro.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm md:text-base font-medium">
            {brand.whyVerifyBullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>{brand.workflowHeading}</h2>
          <p className={proseP}>{brand.workflowIntro}</p>
          <ol className="list-decimal pl-5 space-y-3 text-slate-600 text-sm md:text-base font-medium">
            {brand.workflowSteps.map((s, i) => (
              <li key={i}>
                <strong className="text-slate-900">{s.stepTitle}:</strong> {s.stepDetail}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>{brand.throttleHeading}</h2>
          {brand.throttleParagraphs.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>{brand.catchAllHeading}</h2>
          {brand.catchAllParagraphs.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
          <p className={proseP}>
            Review how <Link href="/catch-all-verification" className={linkCls}>catch-all verification</Link> and{' '}
            <Link href="/seg-email-verification" className={linkCls}>Secure Email Gateway verification</Link> work before queueing enterprise campaigns inside {brand.name}.
          </p>
        </div>
      </section>

      {/* ── CSV REQUIREMENTS, STATUS MAPPING & BEST PRACTICES (max-w-6xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 space-y-12">
        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>{brand.name} CSV import format and field mapping checklist</h2>
            <p className={proseP}>
              Before running {brand.primaryKeyword} and importing cleaned data, confirm your spreadsheet satisfies every {brand.name} file constraint ({brand.csvSpecNote}).
            </p>
          </div>
          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    <th className="py-3 px-4 whitespace-nowrap">{brand.name} Column / Rule</th>
                    <th className="py-3 px-4 whitespace-nowrap">Priority</th>
                    <th className="py-3 px-4">Pre-Import Verification Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {brand.csvSchemaRows.map((row) => (
                    <tr key={row.columnName} className="align-top">
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{row.columnName}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold ${
                            row.requirement === 'Required'
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {row.requirement}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{row.ruleSummary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>{brand.name} native statuses vs. Giggal.ai verification</h2>
            <p className={proseP}>
              See how {brand.name} handles bounces and unverified leads compared to direct {brand.primaryKeyword} via Giggal.ai ({brand.throttleNote}).
            </p>
          </div>
          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    <th className="py-3 px-4 whitespace-nowrap">{brand.name} State</th>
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

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`${card} p-6 space-y-3`}>
            <h3 className={subTitle}>Sending unverified CSVs into {brand.name}</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-medium">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Hard bounces are suppressed only after dead sends hurt sender domain trust.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Catch-all enterprise accounts remain Risky or unverified, wasting up to 40% of TAM.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Daily send caps and sequence throttle windows get burned on dead addresses.</span>
              </li>
            </ul>
          </div>

          <div className={`${card} p-6 space-y-3 border-emerald-200 bg-emerald-50/30`}>
            <h3 className={subTitle}>Pre-verifying with Giggal.ai</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Turns catch-all corporate leads into Deliverable or Undeliverable results at 98.5% accuracy.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Probes 12 Secure Email Gateways including Proofpoint, Mimecast, and Barracuda cleanly.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Flat 1 credit per email with automatic Unknown refunds and 1,000 free credits on signup.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3 Best Practices Cards */}
        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>Best practices for protecting deliverability in {brand.name}</h2>
            <p className={proseP}>
              Follow these operational checks alongside {brand.primaryKeyword} to keep Google Workspace and Microsoft 365 inbox placement high.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brand.bestPractices.map((bp) => (
              <div key={bp.title} className={`${card} p-6 space-y-2`}>
                <h3 className="text-base font-bold text-slate-900">{bp.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{bp.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DELIVERABILITY INFRASTRUCTURE & FREE TOOLS (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="space-y-4">
          <h2 className={sectionTitle}>Keeping cold {brand.name} outreach under the 2% bounce ceiling</h2>
          <p className={proseP}>
            Both Google Workspace and Microsoft 365 monitor outbound bounce rates and complaint ceilings closely. Across broad segments verified by Giggal.ai, typical bounce rates sit under 3%, while outbound sales teams removing Undeliverable, Disposable, and Role-Based rows stay safely under 2% in {brand.name}.
          </p>
          <p className={proseP}>
            Before starting a campaign on your cleaned {brand.name} CSV, audit your sending setup with our free tools: filter shared addresses via the{' '}
            <Link href="/role-account-checker" className={linkCls}>Role Account Checker</Link>, verify DNS lookup counts with the{' '}
            <Link href="/spf-flattener" className={linkCls}>SPF Flattener</Link>, inspect server health using the{' '}
            <Link href="/ip-reputation-checker" className={linkCls}>IP Reputation Checker</Link>, and confirm{' '}
            <Link href="/dmarc-checker" className={linkCls}>DMARC</Link> plus{' '}
            <Link href="/dkim-checker" className={linkCls}>DKIM</Link> authentication passes. You can also connect real-time list cleaning through our{' '}
            <Link href="/integrations" className={linkCls}>Zapier, n8n, HubSpot, Clay API, and MCP workflows</Link>.
          </p>
        </div>
      </section>

      {/* ── VERIFIED EXTERNAL SOURCES, DOCS & YOUTUBE WALKTHROUGHS (max-w-6xl, rel="nofollow") ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Official {brand.name} docs, YouTube guides, and sender standards</h2>
          <p className={proseP}>
            Review official {brand.name} import guides, video tutorials, and Google and Microsoft bulk sender requirements for {brand.primaryKeyword}. External links carry{' '}
            <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">rel=&quot;nofollow&quot;</span>.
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

      {/* ── RELATED SEQUENCER GUIDES (max-w-6xl) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className={subTitle}>Verify prospect lists for other outbound sequencers</h2>
          <Link href="/use-cases/outreach-email-deliverability" className={linkCls}>
            Read outreach deliverability guide →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {otherWave2.map((b) => (
            <Link
              key={b.slug}
              href={`/verify-for/${b.slug}`}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              {b.name}
            </Link>
          ))}
          {EXISTING_VERIFY_FOR_TOOLS.slice(0, 10).map((t) => (
            <Link
              key={t.slug}
              href={`/verify-for/${t.slug}`}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              {t.name}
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
        headline={`Clean your ${brand.name} prospect list before sending`}
        supporting="98.5% accuracy on business domains, catch-all verification included, and 1,000 free credits."
        buttonText={`Verify ${brand.name} list free`}
      />

      <Footer />
    </main>
  )
}
