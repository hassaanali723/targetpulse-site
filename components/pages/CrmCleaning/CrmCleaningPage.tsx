import type { Metadata } from 'next'
import React from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NavbarL10n from '@/components/l10n/Navbar'
import FooterL10n from '@/components/l10n/Footer'
import CtaBandL10n from '@/components/l10n/CtaBand'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import RatingChips from '@/components/landing/RatingChips'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbLd, ORG_ID } from '@/lib/schema'
import { breadcrumbL10n } from '@/lib/i18n/schema'
import { CLUSTERS, hreflangAlternates, type Locale } from '@/lib/i18n/clusters'
import type { L10nLocale } from '@/lib/i18n/strings'
import { getCrmCleaningStrings } from '@/lib/i18n/pages/crmCleaning'
import { getListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'
import { Rich } from '@/components/disposable/LocalText'
import { gapAfter } from '@/lib/i18n/cjk'
import {
  ArrowRight, Check, MailX, UserMinus, Copy, Shuffle, FileQuestion, ShieldQuestion,
} from 'lucide-react'

// CRM data cleansing and CRM hygiene page, one component for every language.
// Routes: app/(en)/use-cases/crm-data-cleaning and one per locale, listed in
// CLUSTERS.useCaseCrmDataCleaning. Text: lib/i18n/pages/crmCleaning/<locale>.ts.

const SITE = 'https://giggal.ai'
const EN_PATH = '/use-cases/crm-data-cleaning'
const APP_URL = 'https://emailverifier.giggal.ai/sign-up'
const OG_IMAGE = '/blog/covers/outreach-email-deliverability.webp'

function pathOf(locale: Locale): string {
  return (CLUSTERS.useCaseCrmDataCleaning as Partial<Record<Locale, string>>)[locale] ?? EN_PATH
}

export function crmCleaningMetadata(locale: Locale): Metadata {
  const s = getCrmCleaningStrings(locale)
  const path = pathOf(locale)
  return {
    title: { absolute: s.metaTitle },
    description: s.description,
    alternates: {
      canonical: path,
      languages: hreflangAlternates('useCaseCrmDataCleaning'),
    },
    openGraph: {
      siteName: 'Giggal.ai',
      images: [{ url: OG_IMAGE, width: 1600, height: 840, alt: s.ogAlt }],
      title: s.ogTitle,
      description: s.description,
      url: `${SITE}${path}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: s.ogTitle,
      description: s.description,
    },
  }
}

const BAD_ICONS = [MailX, UserMinus, ShieldQuestion, Copy, Shuffle, FileQuestion]

const h2 = 'text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight'
const card = 'bg-white border-2 border-slate-200 rounded-2xl card-vivid-shadow'
const para = 'text-base text-slate-600 leading-relaxed'

export default function CrmCleaningPage({ locale }: { locale: Locale }) {
  const s = getCrmCleaningStrings(locale)
  const path = pathOf(locale)
  const isEn = locale === 'en'
  const faqs: FaqItem[] = s.faqs
  const ratings = isEn ? undefined : getListCleaningStrings(locale).ratings

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE}${path}#software`,
    name: s.softwareName,
    url: `${SITE}${path}`,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: s.softwareSubCategory,
    operatingSystem: 'Web',
    description: s.softwareDescription,
    publisher: { '@id': ORG_ID },
    featureList: s.softwareFeatures,
  }

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
      <JsonLd data={softwareLd} />
      <JsonLd data={isEn ? breadcrumbLd(s.crumb, path) : breadcrumbL10n(locale as L10nLocale, [{ name: s.crumb, path }])} />
      <JsonLd data={faqPageLd(faqs)} />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      {isEn ? <Navbar /> : <NavbarL10n locale={locale as L10nLocale} />}

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-900">
          {s.h1Lead}{gapAfter(s.h1Lead)}
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">{s.h1Highlight}</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed">{s.heroIntro}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a href={APP_URL} className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-600/20 transition-all">
            {s.ctaPrimary} <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#steps" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border-2 border-slate-200 hover:border-indigo-300 text-slate-800 font-black rounded-xl transition-all">
            {s.ctaSteps}
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2 text-xs font-bold text-slate-600">
          {s.heroChecks.map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" /> {t}
            </span>
          ))}
        </div>
        <div className="pt-6">
          <RatingChips
            {...(ratings
              ? { reviews: ratings.reviews, ratedAria: ratings.ratedAria, decimalComma: locale !== 'ja' && locale !== 'ko' }
              : {})}
          />
        </div>
      </section>

      {/* Definition */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className={h2}>{s.defTitle}</h2>
        {s.defParas.map((p, i) => (
          <p key={i} className={para}>{p}</p>
        ))}
      </section>

      {/* Types of bad CRM data */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className={h2}>{s.badTitle}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">{s.badIntro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.bad.map(({ title, body, fix }, i) => {
            const Icon = BAD_ICONS[i]
            const giggal = i < 3
            return (
              <div key={title} className={`${card} p-6 flex flex-col space-y-4`}>
                <div className="flex items-center justify-between">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-md ${giggal ? 'bg-indigo-600' : 'bg-slate-500'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${giggal ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {giggal ? s.badBadgeGiggal : s.badBadgeCrm}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
                <p className="text-[13px] text-slate-500 font-semibold leading-relaxed flex-1">{body}</p>
                <p className="text-[13px] font-bold text-slate-800">{fix}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 7 steps */}
      <section id="steps" className="cv-section scroll-mt-24 max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-8">
        <h2 className={h2}>{s.stepsTitle}</h2>
        <p className={para}>{s.stepsIntro}</p>
        {s.steps.map((st) => (
          <div key={st.title} className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">{st.title}</h3>
            <p className={para}>
              <Rich text={st.body} locale={locale} />
            </p>
          </div>
        ))}
      </section>

      {/* Results table */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className={h2}>{s.resultsTitle}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">{s.resultsIntro}</p>
        </div>
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full min-w-[680px] text-sm text-left">
            <thead className="bg-slate-50 text-xs font-black text-slate-700 uppercase tracking-wide">
              <tr>
                {s.resultsCols.map((c) => (
                  <th key={c} className="px-5 py-4">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {s.resultRows.map(([r, m, a]) => (
                <tr key={r}>
                  <td className="px-5 py-4 font-black text-slate-900 whitespace-nowrap">{r}</td>
                  <td className="px-5 py-4">{m}</td>
                  <td className="px-5 py-4">{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-sm text-slate-600 font-semibold">
          <Rich text={s.resultsNote} locale={locale} />
        </p>
      </section>

      {/* Schedule */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className={h2}>{s.scheduleTitle}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">{s.scheduleIntro}</p>
        </div>
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full min-w-[680px] text-sm text-left">
            <thead className="bg-slate-50 text-xs font-black text-slate-700 uppercase tracking-wide">
              <tr>
                {s.scheduleCols.map((c) => (
                  <th key={c} className="px-5 py-4">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {s.scheduleRows.map(([t, f, tool]) => (
                <tr key={t}>
                  <td className="px-5 py-4 font-black text-slate-900">{t}</td>
                  <td className="px-5 py-4">{f}</td>
                  <td className="px-5 py-4">{tool}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* HubSpot / Salesforce / others */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className={h2}>{s.crmsTitle}</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {s.crms.map((c) => (
            <div key={c.title} className={`${card} p-6 space-y-3`}>
              <h3 className="text-lg font-black text-slate-900">{c.title}</h3>
              {c.paras.map((p, i) => (
                <p key={i} className="text-sm text-slate-600 font-semibold leading-relaxed">
                  <Rich text={p} locale={locale} />
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Services vs software */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className={h2}>{s.servicesTitle}</h2>
        {s.servicesParas.map((p, i) => (
          <p key={i} className={para}>
            <Rich text={p} locale={locale} />
          </p>
        ))}
      </section>

      {/* FAQ */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{s.faqTitle}</h2>
        </div>
        <FaqAccordion items={faqs} />
      </section>

      {isEn ? (
        <AltCtaBand headline={s.ctaHeadline} supporting={s.ctaSupporting} buttonText={s.ctaButton} />
      ) : (
        <CtaBandL10n locale={locale as L10nLocale} headline={s.ctaHeadline} />
      )}

      {isEn ? <Footer /> : <FooterL10n locale={locale as L10nLocale} />}
    </main>
  )
}
