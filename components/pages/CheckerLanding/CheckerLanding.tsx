import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import VerifierConsole from '@/components/landing/VerifierConsole'
import FaqAccordion from '@/components/landing/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbLd } from '@/lib/schema'
import { LocalLink, Rich } from '@/components/disposable/LocalText'
import type { CheckerLandingContent, LandingSection } from '@/lib/checkerLandings/types'
import { ArrowRight } from 'lucide-react'

// English landing pages built on the free email checker. One component, one
// content file per page in lib/checkerLandings/. Widths follow CLAUDE.md:
// hero, cards and tables at max-w-6xl, the checker at max-w-5xl, prose and
// FAQ at max-w-3xl.

const SITE = 'https://giggal.ai'

export function checkerLandingMetadata(c: CheckerLandingContent): Metadata {
  return {
    title: { absolute: c.metaTitle },
    description: c.description,
    alternates: { canonical: c.path },
    openGraph: {
      siteName: 'Giggal.ai',
      images: [{ url: '/og-card.png', width: 1200, height: 630, alt: 'Giggal.ai' }],
      title: c.ogTitle,
      description: c.description,
      url: `${SITE}${c.path}`,
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: c.ogTitle, description: c.description },
  }
}

const sectionTitle = 'text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight'
const proseP = 'text-slate-600 leading-relaxed text-sm md:text-base font-medium'
const STEP_COLORS = [
  'bg-indigo-50 text-indigo-600',
  'bg-rose-50 text-rose-600',
  'bg-emerald-50 text-emerald-600',
  'bg-violet-50 text-violet-600',
  'bg-amber-50 text-amber-600',
  'bg-sky-50 text-sky-600',
]

function Section({ s }: { s: LandingSection }) {
  if (s.kind === 'prose') {
    return (
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-5">
        <h2 className={sectionTitle}>{s.heading}</h2>
        {s.paragraphs.map((p, i) => (
          <p key={i} className={proseP}>
            <Rich text={p} locale="en" />
          </p>
        ))}
        {s.bullets && (
          <ul className="list-disc pl-5 space-y-2">
            {s.bullets.map((b, i) => (
              <li key={i} className={proseP}>
                <Rich text={b} locale="en" />
              </li>
            ))}
          </ul>
        )}
        {s.figure && (
          <figure className="pt-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.figure.src} alt={s.figure.alt} loading="lazy" className="w-full rounded-2xl border border-slate-200 shadow-sm" />
            {s.figure.caption && <figcaption className="mt-2 text-center text-xs text-slate-500">{s.figure.caption}</figcaption>}
          </figure>
        )}
      </section>
    )
  }

  if (s.kind === 'steps') {
    return (
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-8">
        <div className="space-y-3">
          <h2 className={sectionTitle}>{s.heading}</h2>
          {s.intro && (
            <p className={proseP}>
              <Rich text={s.intro} locale="en" />
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.steps.map((step, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-300 transition-colors space-y-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${STEP_COLORS[i % STEP_COLORS.length]}`}>{i + 1}</div>
              <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                <Rich text={step.text} locale="en" />
              </p>
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (s.kind === 'cards') {
    return (
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-8">
        <div className="space-y-3">
          <h2 className={sectionTitle}>{s.heading}</h2>
          {s.intro && (
            <p className={proseP}>
              <Rich text={s.intro} locale="en" />
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {s.cards.map((card, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                <Rich text={card.text} locale="en" />
              </p>
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-6">
      <div className="space-y-3">
        <h2 className={sectionTitle}>{s.heading}</h2>
        {s.intro && (
          <p className={proseP}>
            <Rich text={s.intro} locale="en" />
          </p>
        )}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-900">
            <tr>
              {s.cols.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {s.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className={`px-4 py-3 align-top text-slate-600 ${j === 0 ? 'font-semibold text-slate-800' : ''}`}>
                    <Rich text={cell} locale="en" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {s.note && <p className="text-xs text-slate-500">{s.note}</p>}
    </section>
  )
}

export default function CheckerLanding({ c }: { c: CheckerLandingContent }) {
  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
      <JsonLd data={breadcrumbLd(c.crumb, c.path)} />
      <JsonLd data={faqPageLd(c.faqs)} />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      <Navbar />

      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-10 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-900">
          {c.h1}{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-rose-500 bg-clip-text text-transparent">{c.h1Accent}</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
          <Rich text={c.heroIntro} locale="en" />
        </p>
      </section>

      <section className="cv-section max-w-5xl mx-auto px-6 pb-16">
        <VerifierConsole
          variant="catchall"
          endpoint="/api/tools/catch-all-check"
          defaultEmail=""
          emailFromQuery
          stringOverrides={{ header: c.consoleHeader, live: 'Free', actionLabel: 'One address', actionTitle: 'Check an email address', diagnostics: 'Checks' }}
          showStatusBar={false}
        />
        <p className="text-center text-[13px] text-slate-500 font-medium mt-4">
          <Rich text={c.toolNote} locale="en" />
        </p>
        <p className="mt-3 text-center">
          <a
            href="https://emailverifier.giggal.ai/sign-up"
            className="group inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-[13px] font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-200 hover:bg-emerald-100 transition-colors"
          >
            Need more checks? Create an account and get 1,000 free credits. No card needed.
            <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </a>
        </p>
      </section>

      {c.sections.map((s, i) => (
        <Section key={i} s={s} />
      ))}

      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-20 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className={sectionTitle}>Frequently asked questions</h2>
        </div>
        <FaqAccordion items={c.faqs} />
      </section>

      <AltCtaBand headline={c.ctaBand} />

      <section className="cv-section max-w-3xl mx-auto px-6 pb-24">
        <div className="border-t border-slate-200 pt-8 space-y-3">
          {c.related.map((l) => (
            <LocalLink
              key={l.href}
              href={l.href}
              locale="en"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3.5 hover:border-indigo-300 hover:bg-indigo-50/40 transition-all card-vivid-shadow"
            >
              <span className="text-sm font-bold text-slate-700 group-hover:text-indigo-700">{l.label}</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
            </LocalLink>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
