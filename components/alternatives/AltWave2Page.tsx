import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/landing/MotionRuntime'
import FaqAccordion from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import AltWave2SavingsCalculator from '@/components/alternatives/AltWave2SavingsCalculator'
import JsonLd from '@/components/JsonLd'
import { RAW_OFFERS } from '@/components/landing/pricingOffers'
import { GIGGAL } from '@/lib/competitorPricing'
import { faqPageLd, breadcrumbTrailLd, ORG_ID } from '@/lib/schema'
import { ALT_WAVE2_LIST, EXISTING_ALT_LINKS, type AltWave2Config } from '@/lib/altWave2Data'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ExternalLink,
  FileText,
  ShieldAlert,
  Youtube,
} from 'lucide-react'

const APP_URL = 'https://emailverifier.giggal.ai/sign-up'

export default function AltWave2Page({ cfg }: { cfg: AltWave2Config }) {
  const path = `/${cfg.slug}-alternative`
  const canonicalUrl = `https://giggal.ai${path}`
  const prices = RAW_OFFERS.map((o) => o.price)

  const softwareLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl}#software`,
    name: `Giggal.ai (${cfg.name} Alternative)`,
    url: canonicalUrl,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Email Verification and Catch-All Resolution',
    operatingSystem: 'Web',
    description: cfg.metaDescription,
    publisher: { '@id': ORG_ID },
    featureList: [
      `Direct ${cfg.name} alternative for pay-as-you-go email verification ($9.90 per 10,000 credits)`,
      'Resolves catch-all domains cleanly at 98.5% accuracy',
      `Verifies corporate mailboxes behind ${GIGGAL.segGatewayCount} Secure Email Gateways`,
      'Credits never expire with automatic refunds on Unknown checks',
      '1,000 free startup credits with no card required',
    ],
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      price: Math.min(...prices).toFixed(2),
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: String(RAW_OFFERS.length),
    },
  }

  const breadcrumbData = breadcrumbTrailLd([
    { name: 'Alternatives', path: '/alternatives' },
    { name: `${cfg.name} alternative`, path },
  ])
  const faqData = faqPageLd(cfg.faqs)

  const otherWave2 = ALT_WAVE2_LIST.filter((a) => a.slug !== cfg.slug)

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

      {/* ── BAND 1: HERO WITH LIVE ESTIMATOR (max-w-6xl per CLAUDE.md, generous pt/pb) ── */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.06fr] lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.08] text-slate-900">
              {cfg.h1Prefix}{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">
                {cfg.h1Highlight}
              </span>{' '}
              {cfg.h1Tail}
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
              {cfg.heroSummary}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shadow-lg shadow-indigo-600/25 transition-colors text-sm"
              >
                <span>Start with 1,000 free credits</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold hover:border-indigo-200 transition-colors text-sm"
              >
                <span>See full pricing</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-[13px] font-semibold text-slate-500 pt-1">
              {['No credit card needed', 'Credits never expire', '15 security gateways included'].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" strokeWidth={3} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <AltWave2SavingsCalculator
            competitorName={cfg.name}
            subtitle={cfg.calculatorSubtitle}
            estimates={cfg.volumeEstimates}
          />
        </div>
      </section>

      {/* ── BAND 2: 4-CARD SNAPSHOT (bg-white, airy spacing) ── */}
      <section className="cv-section bg-white border-t border-slate-200/80 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cfg.blufCards.map((item) => (
              <div key={item.label} className={`${card} p-6 space-y-2.5 bg-slate-50/50`}>
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">{item.label}</p>
                <h2 className="text-lg font-extrabold text-slate-900">{item.value}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 3: PRICING & POLICY COMPARISON TABLE (bg-slate-50/70) ── */}
      <section className="cv-section bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.pricingSummaryHeading}</h2>
            <p className={proseP}>{cfg.pricingSummaryIntro}</p>
          </div>

          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    <th className="py-4 px-5 whitespace-nowrap">Comparison Dimension</th>
                    <th className="py-4 px-5">{cfg.name}</th>
                    <th className="py-4 px-5">Giggal.ai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {cfg.comparisonRows.map((row) => (
                    <tr key={row.metric} className="align-top">
                      <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">{row.metric}</td>
                      <td className="py-4 px-5 text-slate-600 leading-relaxed">{row.competitorValue}</td>
                      <td className="py-4 px-5 text-emerald-700 font-semibold leading-relaxed">{row.giggalValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 4: PLATFORM OVERVIEW & 4 SWITCHING DRIVERS (bg-white, 2-col split avoids text walls) ── */}
      <section className="cv-section bg-white border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className={sectionTitle}>{cfg.aboutHeading}</h2>
            {cfg.aboutParagraphs.map((p, idx) => (
              <p key={idx} className={proseP}>
                {p}
              </p>
            ))}
            <ul className="pt-2 space-y-2.5">
              {cfg.aboutHighlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm font-semibold text-slate-700">
                  <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className={sectionTitle}>{cfg.reasonsHeading}</h2>
              <p className={proseP}>{cfg.reasonsIntro}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cfg.switchReasons.map((r) => (
                <div key={r.title} className={`${card} p-6 space-y-2.5 bg-slate-50/50`}>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{r.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{r.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 5: CATCH-ALL & 15 SECURITY GATEWAYS BREAKDOWN (bg-slate-50/70) ── */}
      <section className="cv-section bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-4">
            <h2 className={sectionTitle}>{cfg.catchAllHeading}</h2>
            {cfg.catchAllParagraphs.map((p, idx) => (
              <p key={idx} className={proseP}>
                {p}
              </p>
            ))}
            <p className={proseP}>
              See how deep verification works on{' '}
              <Link href="/catch-all-verification" className={linkCls}>
                catch-all corporate domains
              </Link>{' '}
              and behind{' '}
              <Link href="/seg-email-verification" className={linkCls}>
                {GIGGAL.segGatewayCount} Secure Email Gateways
              </Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className={`${card} p-7 space-y-4`}>
              <h3 className={subTitle}>{cfg.vendorCatchAllCard.title}</h3>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                {cfg.vendorCatchAllCard.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${card} p-7 space-y-4 border-emerald-200 bg-emerald-50/30`}>
              <h3 className={subTitle}>{cfg.giggalCatchAllCard.title}</h3>
              <ul className="space-y-3 text-sm text-slate-700 font-medium">
                {cfg.giggalCatchAllCard.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 6: OPERATIONAL WORKFLOWS & LIST HYGIENE GUARDRAILS (bg-white) ── */}
      <section className="cv-section bg-white border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.deliverabilityHeading}</h2>
            <p className={proseP}>{cfg.deliverabilityIntro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.deliverabilityCards.map((item) => (
              <div key={item.title} className={`${card} p-7 space-y-3 bg-slate-50/50`}>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 7: HONEST FIT COMPARISON (bg-slate-50/70) ── */}
      <section className="cv-section bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.honestFitHeading}</h2>
            <p className={proseP}>{cfg.honestFitIntro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className={`${card} p-7 space-y-4 bg-white`}>
              <h3 className={subTitle}>When {cfg.name} makes more sense</h3>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                {cfg.competitorBetterFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${card} p-7 space-y-4 border-indigo-200 bg-indigo-50/30`}>
              <h3 className={subTitle}>When switching to Giggal.ai wins</h3>
              <ul className="space-y-3 text-sm text-slate-700 font-medium">
                {cfg.giggalBetterFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-1" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 8: 4-STEP MIGRATION CARDS (bg-white) ── */}
      <section className="cv-section bg-white border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.migrationHeading}</h2>
            <p className={proseP}>{cfg.migrationIntro}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cfg.migrationSteps.map((s, idx) => (
              <div key={s.stepTitle} className={`${card} p-6 space-y-3 bg-slate-50/50`}>
                <span className="inline-block text-xs font-extrabold text-indigo-600 uppercase tracking-wider font-mono">
                  Step 0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{s.stepTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{s.stepDetail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 9: VERIFIED EXTERNAL RESOURCES, PRICING & YOUTUBE (bg-slate-50/70, rel="nofollow") ── */}
      <section className="cv-section bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>Official {cfg.name} pricing, docs, and video references</h2>
            <p className={proseP}>
              Verify plan terms directly from vendor documentation and independent video reviews. All external links carry{' '}
              <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded text-slate-800 border border-slate-200">rel=&quot;nofollow&quot;</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cfg.externalResources.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className={`${card} p-6 hover:border-indigo-300 transition-colors flex flex-col justify-between space-y-4 group`}
              >
                <div className="space-y-2.5">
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
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{res.description}</p>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">Source: {res.sourceName}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 10: RELATED VERIFIER ALTERNATIVES & DIAGNOSTIC TOOLS (bg-white) ── */}
      <section className="cv-section bg-white border-t border-slate-200/80 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className={subTitle}>Compare other email verifiers and free tools</h2>
            <Link href="/alternatives" className={linkCls}>
              View 28-tool comparison hub →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {otherWave2.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}-alternative`}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
              >
                {a.name} alternative
              </Link>
            ))}
            {EXISTING_ALT_LINKS.slice(0, 6).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}-alternative`}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/bulk-email-verifier"
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              Bulk email verifier
            </Link>
            <Link
              href="/email-verification-api"
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              Verification REST API
            </Link>
            <Link
              href="/role-account-checker"
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              Role account checker
            </Link>
            <Link
              href="/dmarc-checker"
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
            >
              DMARC record checker
            </Link>
          </div>
        </div>
      </section>

      {/* ── BAND 11: FAQ ACCORDION (bg-slate-50/70, max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className={sectionTitle}>{cfg.name} Alternative FAQs</h2>
          </div>
          <FaqAccordion items={cfg.faqs} />
        </div>
      </section>

      <div className="bg-white pt-16 border-t border-slate-200/80">
        <AltCtaBand
          headline={`Switch from ${cfg.name} with 1,000 free non-expiring credits`}
          supporting="Pay-once verification from $9.90 per 10,000 checks, catch-all corporate resolution at 98.5%, and 15 enterprise gateways."
          buttonText="Test your CSV free"
        />
      </div>

      <Footer />
    </main>
  )
}
