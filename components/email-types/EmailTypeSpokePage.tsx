import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/landing/MotionRuntime'
import FaqAccordion from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import MailboxRiskInspector from '@/components/email-types/MailboxRiskInspector'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbTrailLd, ORG_ID } from '@/lib/schema'
import { EMAIL_TYPE_HUB_DIRECTORY, EMAIL_TYPE_SPOKES, type EmailTypeSpokeConfig } from '@/lib/emailTypesData'
import { ArrowRight, ArrowUpRight, Check, ExternalLink, FileText, Youtube } from 'lucide-react'

const APP_URL = 'https://emailverifier.giggal.ai/sign-up'

export default function EmailTypeSpokePage({ spoke }: { spoke: EmailTypeSpokeConfig }) {
  const path = `/email-types/${spoke.slug}`
  const canonicalUrl = `https://giggal.ai${path}`

  const articleLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    headline: spoke.metaTitle,
    description: spoke.metaDescription,
    url: canonicalUrl,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    author: {
      '@type': 'Organization',
      name: 'Giggal.ai',
      url: 'https://giggal.ai',
    },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  }

  const breadcrumbData = breadcrumbTrailLd([
    { name: 'Email Types', path: '/email-types' },
    { name: spoke.shortName, path },
  ])
  const faqData = faqPageLd(spoke.faqs)

  const otherSpokes = EMAIL_TYPE_SPOKES.filter((s) => s.slug !== spoke.slug)
  const existingHubLinks = EMAIL_TYPE_HUB_DIRECTORY.filter((d) => !d.isNewSpoke)

  const sectionTitle = 'text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight'
  const subTitle = 'text-lg md:text-xl font-bold text-slate-900 tracking-tight'
  const proseP = 'text-slate-600 leading-relaxed text-sm md:text-base font-medium'
  const card = 'rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
  const linkCls = 'text-indigo-600 font-bold hover:underline'

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbData} />
      <JsonLd data={faqData} />

      <div className="absolute top-0 left-1/4 w-[840px] h-[840px] -translate-x-[120px] -translate-y-[120px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_60%)] -z-10 pointer-events-none" />

      <MotionRuntime />
      <Navbar tone="light" />

      {/* ── HERO SECTION WITH INTERACTIVE MAILBOX INSPECTOR (max-w-6xl per CLAUDE.md) ── */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.07] text-slate-900">
              {spoke.heroTitlePrefix}{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">
                {spoke.heroTitleAccent}
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
              {spoke.heroSummary}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shadow-lg shadow-indigo-600/25 transition-colors text-sm"
              >
                <span>Verify your email list free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href={spoke.crossToolHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold hover:border-indigo-200 transition-colors text-sm"
              >
                <span>{spoke.crossToolLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 text-[13px] font-semibold text-slate-500">
              {['1,000 free credits', 'No card needed', 'Catch-all & gateway checks included'].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" strokeWidth={3} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <MailboxRiskInspector topic={spoke.slug} />
        </div>

        {/* Key Takeaways Strip */}
        <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {spoke.stats.map((m) => (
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

      {/* ── DEEP PROSE GUIDE (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-12 border-t border-slate-200 space-y-12">
        <div className="space-y-4">
          <h2 className={sectionTitle}>{spoke.section1Heading}</h2>
          {spoke.section1Intro.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
          <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm md:text-base font-medium">
            {spoke.section1Bullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>{spoke.section2Heading}</h2>
          <p className={proseP}>{spoke.section2Intro}</p>
          <ol className="list-decimal pl-5 space-y-3 text-slate-600 text-sm md:text-base font-medium">
            {spoke.steps.map((s, i) => (
              <li key={i}>
                <strong className="text-slate-900">{s.stepTitle}:</strong> {s.stepDetail}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>{spoke.section3Heading}</h2>
          {spoke.section3Paragraphs.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>{spoke.section4Heading}</h2>
          {spoke.section4Paragraphs.map((para, i) => (
            <p key={i} className={proseP}>
              {para}
            </p>
          ))}
          <p className={proseP}>
            {spoke.crossToolNote}{' '}
            <Link href={spoke.crossToolHref} className={linkCls}>
              {spoke.crossToolLabel}
            </Link>{' '}
            or run bulk list cleaning across catch-all domains via{' '}
            <Link href="/bulk-email-verifier" className={linkCls}>
              Giggal.ai Bulk Email Verifier
            </Link>.
          </p>
        </div>
      </section>

      {/* ── COMPARISON MATRICES & BEST PRACTICES (max-w-6xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 space-y-12">
        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>{spoke.matrixHeading}</h2>
            <p className={proseP}>{spoke.matrixSubtitle}</p>
          </div>
          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    {spoke.matrixHeaders.map((h) => (
                      <th key={h} className="py-3 px-4 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {spoke.matrixRows.map((row) => (
                    <tr key={row.attribute} className="align-top">
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{row.attribute}</td>
                      <td className="py-3.5 px-4 text-slate-600">{row.standardSetup}</td>
                      <td className="py-3.5 px-4 text-slate-700 font-semibold">{row.riskyBehavior}</td>
                      <td className="py-3.5 px-4 text-emerald-700 font-semibold">{row.recommendedFix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>{spoke.signalsHeading}</h2>
            <p className={proseP}>{spoke.signalsSubtitle}</p>
          </div>
          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    {spoke.signalsHeaders.map((h) => (
                      <th key={h} className="py-3 px-4 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {spoke.signalRows.map((row) => (
                    <tr key={row.signal} className="align-top">
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap font-mono text-xs">{row.signal}</td>
                      <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{row.category}</td>
                      <td className="py-3.5 px-4 text-slate-600">{row.deliverabilityImpact}</td>
                      <td className="py-3.5 px-4 text-emerald-700 font-semibold">{row.handlingRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className={sectionTitle}>{spoke.bestPracticesHeading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spoke.bestPractices.map((bp) => (
              <div key={bp.title} className={`${card} p-6 space-y-2`}>
                <h3 className="text-base font-bold text-slate-900">{bp.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{bp.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VERIFIED EXTERNAL SOURCES, DOCS & YOUTUBE WALKTHROUGHS (max-w-6xl, rel="nofollow") ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Official RFCs, platform docs, and video references</h2>
          <p className={proseP}>
            Review primary IETF standards, mailbox provider docs, and technical guides covering {spoke.primaryKeyword}. External links below carry{' '}
            <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">rel=&quot;nofollow&quot;</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {spoke.externalResources.map((res) => (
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

      {/* ── RELATED EMAIL TYPES & DIAGNOSTIC GUIDES (max-w-6xl) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className={subTitle}>Explore related email types and deliverability tools</h2>
          <Link href="/email-types" className={linkCls}>
            View complete email taxonomy →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {otherSpokes.map((s) => (
            <Link
              key={s.slug}
              href={`/email-types/${s.slug}`}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors"
            >
              {s.shortName}
            </Link>
          ))}
          {existingHubLinks.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors"
            >
              {d.name}
            </Link>
          ))}
        </div>
      </section>

      {/* ── FAQ SECTION (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-16 border-t border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h2 className={sectionTitle}>{spoke.shortName} FAQs</h2>
        </div>
        <FaqAccordion items={spoke.faqs} />
      </section>

      <AltCtaBand
        headline="Clean risky mailbox types before launching your next campaign"
        supporting="98.5% verification accuracy across catch-alls and 15 enterprise gateways, with 1,000 free credits."
        buttonText="Start verifying free"
      />

      <Footer />
    </main>
  )
}
