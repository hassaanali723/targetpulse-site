import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import FaqAccordion from '@/components/landing/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import { breadcrumbLd, faqPageLd, toolWebApplicationLd } from '@/lib/schema'
import type { Wave2ToolConfig } from '@/lib/tools/wave2ToolPagesData'
import {
  Check,
  ExternalLink,
  FileText,
  Youtube,
  Wrench,
} from 'lucide-react'

const SITE = 'https://giggal.ai'

export function buildWave2ToolMetadata(cfg: Wave2ToolConfig): Metadata {
  const canonicalUrl = `${SITE}${cfg.path}`
  return {
    title: { absolute: cfg.metaTitle },
    description: cfg.metaDescription,
    alternates: { canonical: cfg.path },
    openGraph: {
      siteName: 'Giggal.ai',
      title: cfg.ogTitle,
      description: cfg.metaDescription,
      url: canonicalUrl,
      type: 'website',
      images: [{ url: '/og-card.png', width: 1200, height: 630, alt: cfg.ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: cfg.ogTitle,
      description: cfg.metaDescription,
      images: ['/og-card.png'],
    },
  }
}

const sectionTitle = 'text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight'
const subTitle = 'text-lg md:text-xl font-bold text-slate-900 tracking-tight'
const proseP = 'text-slate-600 leading-relaxed text-sm md:text-base font-medium'
const card = 'rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]'

export default function Wave2ToolPage({
  cfg,
  toolSlot,
}: {
  cfg: Wave2ToolConfig
  toolSlot: React.ReactNode
}) {
  const canonicalUrl = `${SITE}${cfg.path}`

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd data={breadcrumbLd(cfg.breadcrumbName, cfg.path)} />
      <JsonLd data={faqPageLd(cfg.faqs)} />
      <JsonLd
        data={toolWebApplicationLd({
          name: cfg.schemaAppName,
          url: canonicalUrl,
          description: cfg.metaDescription,
          featureList: cfg.featureList,
        })}
      />

      <div className="absolute top-0 left-1/4 w-[840px] h-[840px] -translate-x-[120px] -translate-y-[120px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_60%)] -z-10 pointer-events-none" />

      <Navbar tone="light" />

      {/* ── BAND 1: HERO & INTERACTIVE TOOL CONSOLE (max-w-6xl aligned with navbar) ── */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.08] text-slate-900">
            {cfg.h1}
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium">
            {cfg.heroSummary}
          </p>
        </div>

        {toolSlot}

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] font-semibold text-slate-500">
          {cfg.heroTrustBullets.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-500" strokeWidth={3} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* BAND 2: 4 SNAPSHOT CAPABILITY CARDS (bg-white) */}
      <section className="bg-white border-t border-slate-200/80 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <h2 className={sectionTitle}>{cfg.snapshotHeading}</h2>
            <p className={proseP}>{cfg.snapshotIntro}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cfg.snapshotCards.map((item) => (
              <div key={item.title} className={`${card} p-6 space-y-2.5 bg-slate-50/50`}>
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">{item.label}</p>
                <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 3: TECHNICAL MATRIX TABLE (bg-slate-50/70) ── */}
      <section className="bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.tableHeading}</h2>
            <p className={proseP}>{cfg.tableIntro}</p>
          </div>

          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                  <tr>
                    <th className="py-4 px-5 whitespace-nowrap">{cfg.tableHeaders[0]}</th>
                    <th className="py-4 px-5">{cfg.tableHeaders[1]}</th>
                    <th className="py-4 px-5">{cfg.tableHeaders[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {cfg.tableRows.map((row) => (
                    <tr key={row.col1} className="align-top">
                      <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">{row.col1}</td>
                      <td className="py-4 px-5 text-slate-600 leading-relaxed">{row.col2}</td>
                      <td className="py-4 px-5 text-slate-700 leading-relaxed">{row.col3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 4: 2-COLUMN DEEP EXPLAINER & DIAGNOSTIC SCENARIOS (bg-white) ── */}
      <section className="bg-white border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className={sectionTitle}>{cfg.explainerHeading}</h2>
            {cfg.explainerParagraphs.map((p, idx) => (
              <p key={idx} className={proseP}>
                {p}
              </p>
            ))}
            <ul className="pt-2 space-y-2.5">
              {cfg.explainerBullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm font-semibold text-slate-700">
                  <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className={sectionTitle}>{cfg.issuesHeading}</h2>
              <p className={proseP}>{cfg.issuesIntro}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cfg.issueCards.map((item) => (
                <div key={item.title} className={`${card} p-6 space-y-2.5 bg-slate-50/50`}>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 5: 3-COLUMN GUARDRAILS & PROTOCOL BENCHMARKS (bg-slate-50/70) ── */}
      <section className="bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.guardrailsHeading}</h2>
            <p className={proseP}>{cfg.guardrailsIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.guardrailCards.map((item) => (
              <div key={item.title} className={`${card} p-7 space-y-3`}>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 6: 4-STEP HOW-TO WORKFLOW CARDS (bg-white) ── */}
      <section className="bg-white border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.stepsHeading}</h2>
            <p className={proseP}>{cfg.stepsIntro}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cfg.steps.map((s, idx) => (
              <div key={s.title} className={`${card} p-6 space-y-3 bg-slate-50/50`}>
                <span className="inline-block text-xs font-extrabold text-indigo-600 uppercase tracking-wider font-mono">
                  Step 0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 7: VERIFIED EXTERNAL SPECS, STANDARDS & VIDEO REFERENCES (bg-slate-50/70, rel="nofollow") ── */}
      <section className="bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className={sectionTitle}>{cfg.resourcesHeading}</h2>
            <p className={proseP}>
              Cross-check every rule directly against official sender standards, IETF specifications, and video guides. All external references include{' '}
              <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded text-slate-800 border border-slate-200">
                rel=&quot;nofollow&quot;
              </span>
              .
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
                      {res.kind === 'YouTube Tutorial' ? (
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

      {/* ── BAND 8: RELATED TOOLS & INTERNAL GUIDES (bg-white) ── */}
      <section className="bg-white border-t border-slate-200/80 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className={`${subTitle} flex items-center gap-2`}>
              <Wrench className="w-4 h-4 text-indigo-600" />
              <span>Related free email diagnostic tools and guides</span>
            </h2>
            <Link href="/bulk-email-verifier" className="text-indigo-600 font-bold hover:underline text-sm">
              Try Bulk Email Verifier (1,000 free credits) →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {cfg.relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white text-xs font-bold text-slate-800 hover:text-indigo-700 transition-colors text-center"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BAND 9: FAQ ACCORDION (bg-slate-50/70, max-w-3xl per CLAUDE.md) ── */}
      <section className="bg-slate-50/70 border-t border-slate-200/80 py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className={sectionTitle}>{cfg.faqHeading}</h2>
          </div>
          <FaqAccordion items={cfg.faqs} />
        </div>
      </section>

      <div className="bg-white pt-16 border-t border-slate-200/80">
        <AltCtaBand
          headline={cfg.ctaHeadline}
          supporting="Clean hard bounces and catch-all addresses across 15 enterprise gateways from $9.90 per 10,000 non-expiring credits."
          buttonText="Start with 1,000 free credits"
        />
      </div>

      <Footer />
    </main>
  )
}
