import type { Metadata } from 'next'
import React from 'react'
import {
  ArrowRight, Check, Building2, Database, Code2, Users, Layers, Server,
  FileUp, Plug, Infinity as InfinityIcon, Gauge, UserPlus, Upload, FileSearch, Download,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NavbarL10n from '@/components/l10n/Navbar'
import FooterL10n from '@/components/l10n/Footer'
import CtaBandL10n from '@/components/l10n/CtaBand'
import JsonLd from '@/components/JsonLd'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import RatingChips from '@/components/landing/RatingChips'
import EnterpriseContactForm from '@/components/pages/Enterprise/EnterpriseContactForm'
import { RAW_OFFERS, planCents, MONTHLY_PERCENT_OFF, YEARLY_PERCENT_OFF } from '@/components/landing/pricingOffers'
import { breadcrumbLd, faqPageLd } from '@/lib/schema'
import { breadcrumbL10n } from '@/lib/i18n/schema'
import { CLUSTERS, hreflangAlternates, type Locale } from '@/lib/i18n/clusters'
import { getStrings, type L10nLocale } from '@/lib/i18n/strings'
import { getEnterpriseStrings } from '@/lib/i18n/pages/enterprise'
import { getListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'
import { Rich } from '@/components/disposable/LocalText'
import { gapAfter } from '@/lib/i18n/cjk'

// Enterprise and high-volume email verification page, one component for every
// language. Routes: app/(en)/enterprise and one per locale, listed in
// CLUSTERS.enterprise. Text: lib/i18n/pages/enterprise/<locale>.ts.
//
// Every price on it is computed from RAW_OFFERS and planCents, so it always
// matches /pricing and the dashboard. Product facts come from the pricing page,
// the verification API page and the privacy policy. Do not add certifications,
// SLAs or response times we do not have.

const SITE = 'https://giggal.ai'
const EN_PATH = '/enterprise'
const SIGNUP_URL = 'https://emailverifier.giggal.ai/sign-up'

function pathOf(locale: Locale): string {
  return (CLUSTERS.enterprise as Partial<Record<Locale, string>>)[locale] ?? EN_PATH
}

/** hreflang alternates once at least one translation is live. */
function languagesOf(): Record<string, string> | undefined {
  return Object.keys(CLUSTERS.enterprise).length > 1 ? hreflangAlternates('enterprise') : undefined
}

export function enterpriseMetadata(locale: Locale): Metadata {
  const s = getEnterpriseStrings(locale)
  const path = pathOf(locale)
  const languages = languagesOf()
  return {
    title: { absolute: s.metaTitle },
    description: s.description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      siteName: 'Giggal.ai',
      title: s.ogTitle,
      description: s.description,
      url: `${SITE}${path}`,
      type: 'website',
      images: [{ url: '/og-card.png', width: 1200, height: 630, alt: s.ogAlt }],
    },
    twitter: { card: 'summary_large_image', title: s.ogTitle, description: s.description, images: ['/og-card.png'] },
  }
}

// ── Prices, computed from the public price list ─────────────────────────────
const VOLUME_ROWS = [100_000, 300_000, 500_000, 1_000_000].map((credits) => {
  const offer = RAW_OFFERS.find((o) => o.credits === credits)
  if (!offer) throw new Error(`No offer for ${credits} credits`)
  const yearMonthly = planCents(offer, 'year') / 12
  return {
    credits,
    pay: planCents(offer, 'pay'),
    sub: planCents(offer, 'sub'),
    yearMonthly,
    perThousand: yearMonthly / (credits / 1000),
  }
})
const MILLION = VOLUME_ROWS[VOLUME_ROWS.length - 1]

/** A price in cents, in the locale's format with 2 decimals. */
function money(locale: Locale, cents: number): string {
  if (locale === 'en') {
    return `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }
  return getStrings(locale as L10nLocale).usd(cents / 100, 2)
}
function num(locale: Locale, n: number): string {
  return locale === 'en' ? n.toLocaleString('en-US') : getStrings(locale as L10nLocale).number(n)
}

const TEAM_ICONS = [Users, Database, Code2, Building2]
const INCLUDED_ICONS = [Layers, Server, Gauge, Plug, InfinityIcon, FileUp]
const STEP_ICONS = [UserPlus, Upload, FileSearch, Download]

export default function EnterprisePage({ locale }: { locale: Locale }) {
  const s = getEnterpriseStrings(locale)
  const path = pathOf(locale)
  const isEn = locale === 'en'
  const fill = (t: string) =>
    t
      .replace('{pay}', money(locale, MILLION.pay))
      .replace('{yearMonthly}', money(locale, MILLION.yearMonthly))
      .replace('{perThousand}', money(locale, MILLION.perThousand))
      .replace('{monthlyPct}', String(MONTHLY_PERCENT_OFF))
      .replace('{yearlyPct}', String(YEARLY_PERCENT_OFF))
  const faqs: FaqItem[] = s.faqs.map((f) => ({ q: f.q, a: fill(f.a) }))
  const ratings = isEn ? undefined : getListCleaningStrings(locale).ratings

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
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
          <a href="#quote" className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-600/20 transition-all">
            {s.ctaQuote} <ArrowRight className="w-4 h-4" />
          </a>
          <a href={SIGNUP_URL} className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border-2 border-slate-200 hover:border-indigo-300 text-slate-800 font-black rounded-xl transition-all">
            {s.ctaFree}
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

      {/* Who it is for */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.teamsTitle}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">{s.teamsIntro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {s.teams.map(({ title, body }, i) => {
            const Icon = TEAM_ICONS[i]
            return (
              <div key={title} className="bg-white border-2 border-slate-200 rounded-2xl p-6 card-vivid-shadow flex flex-col space-y-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
                <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Why catch-all and SEG matter */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.whyTitle}</h2>
        {s.whyParas.map((p, i) => (
          <p key={i} className="text-base text-slate-600 leading-relaxed">
            <Rich text={p} locale={locale} />
          </p>
        ))}
      </section>

      {/* Pricing by volume */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.pricingTitle}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">{fill(s.pricingIntro)}</p>
        </div>
        <div className="overflow-x-auto bg-white border-2 border-slate-200 rounded-2xl card-vivid-shadow">
          <table className="w-full min-w-[640px] text-sm text-left">
            <thead className="bg-slate-50 text-xs font-black text-slate-700 uppercase tracking-wide">
              <tr>
                {s.pricingCols.map((c) => (
                  <th key={c} className="px-5 py-4">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {VOLUME_ROWS.map((r) => (
                <tr key={r.credits}>
                  <td className="px-5 py-4 font-black text-slate-900">{num(locale, r.credits)}</td>
                  <td className="px-5 py-4">{money(locale, r.pay)}</td>
                  <td className="px-5 py-4">{money(locale, r.sub)}</td>
                  <td className="px-5 py-4">{money(locale, r.yearMonthly)}</td>
                  <td className="px-5 py-4 text-emerald-700 font-black">{money(locale, r.perThousand)}</td>
                </tr>
              ))}
              <tr className="bg-indigo-50/60">
                <td className="px-5 py-4 font-black text-slate-900">{s.customRowLabel}</td>
                <td className="px-5 py-4" colSpan={4}>
                  {s.customRowText}{' '}
                  <a href="#quote" className="text-indigo-600 font-black hover:underline">{s.customRowLink}</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-center text-xs text-slate-500 font-semibold">
          <Rich text={s.pricingNote} locale={locale} />
        </p>
      </section>

      {/* What big accounts get */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.includedTitle}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">{s.includedIntro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.included.map(({ title, body }, i) => {
            const Icon = INCLUDED_ICONS[i]
            return (
              <div key={title} className="bg-white border-2 border-slate-200 rounded-2xl p-6 card-vivid-shadow flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
                  <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{body}</p>
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-center text-sm text-slate-600 font-semibold">
          <Rich text={s.apiNote} locale={locale} />
        </p>
      </section>

      {/* How it works */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.stepsTitle}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {s.steps.map(({ title, body }, i) => {
            const Icon = STEP_ICONS[i]
            return (
              <div key={title} className="bg-white border-2 border-slate-200 rounded-2xl p-6 card-vivid-shadow space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-black flex items-center justify-center">{i + 1}</span>
                  <Icon className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
                <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Data handling */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.dataTitle}</h2>
        <p className="text-base text-slate-600 leading-relaxed">{s.dataIntro}</p>
        <ul className="space-y-3 text-base text-slate-600 leading-relaxed">
          {s.dataItems.map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-500 font-semibold">
          <Rich text={s.dataNote} locale={locale} />
        </p>
      </section>

      {/* Quote form */}
      <section id="quote" className="cv-section scroll-mt-24 max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{s.quoteTitle}</h2>
            <p className="text-base text-slate-600 leading-relaxed">{s.quoteIntro}</p>
            <ul className="space-y-2.5 text-sm font-semibold text-slate-600">
              {s.quoteItems.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <EnterpriseContactForm t={s.form} locale={locale} />
          </div>
        </div>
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
