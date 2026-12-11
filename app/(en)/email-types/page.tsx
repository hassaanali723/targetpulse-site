import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/landing/MotionRuntime'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import MailboxRiskInspector from '@/components/email-types/MailboxRiskInspector'
import JsonLd from '@/components/JsonLd'
import { breadcrumbLd, faqPageLd, itemListLd, ORG_ID } from '@/lib/schema'
import { EMAIL_TYPE_HUB_DIRECTORY } from '@/lib/emailTypesData'
import { ArrowRight, ArrowUpRight, Check, ExternalLink, FileText, ShieldCheck, Youtube } from 'lucide-react'

const APP_URL = 'https://emailverifier.giggal.ai/sign-up'
const CANONICAL = '/email-types'
const META_TITLE = 'Email Address Types & Risky Mailbox Guide | Giggal.ai'
const META_DESC =
  'Complete taxonomy of risky email address types: noreply senders, AI-managed inboxes, abuse@ mailboxes, catch-alls, burner domains, spam traps, and bounces.'

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESC,
  alternates: { canonical: `https://giggal.ai${CANONICAL}` },
  openGraph: {
    siteName: 'Giggal.ai',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: 'Email Address Types and Risky Mailbox Taxonomy' }],
    title: META_TITLE,
    description: META_DESC,
    url: `https://giggal.ai${CANONICAL}`,
    type: 'website',
  },
}

const HUB_FAQS: FaqItem[] = [
  {
    q: 'Why do email verification teams group addresses by mailbox type?',
    a: 'Not all active mailboxes behave safely on a campaign list. A technically valid inbox such as abuse@, noreply@, or a shared info@ queue carries zero sales conversion value and triggers complaint spikes or trap penalties if mailed like a named buyer.',
  },
  {
    q: 'What makes a catch-all corporate domain different from a burner domain?',
    a: 'Both may accept arbitrary local-parts at the mail server edge, yet corporate catch-all domains belong to genuine employers running Microsoft 365 or Google Workspace, whereas burner domains exist solely to auto-expire throwaway signups.',
  },
  {
    q: 'Should outbound campaigns always strip role-based and no-reply prefixes?',
    a: 'Yes. Prefixes such as noreply@, mailer-daemon@, abuse@, postmaster@, and security@ should never enter outreach sequences or newsletters because they either bounce automated replies or feed direct security complaint logs.',
  },
  {
    q: 'How do AI-managed mailboxes impact email deliverability metrics?',
    a: 'Apple Intelligence Mail summaries and Gmail Gemini side panels generate automated thread overviews before humans read mail, while Apple Mail Privacy Protection caches tracking images. Measuring verified delivery and real replies beats tracking pixel opens.',
  },
  {
    q: 'Why does Giggal.ai host separate deep guides for specific mailbox classes?',
    a: 'Each address class solves a distinct technical problem, from Feedback Loop ARF triage on abuse@ desks and Reply-To header setup on noreply@ systems to deep catch-all checks and instant disposable domain filtering.',
  },
  {
    q: 'How many free checks do I get to classify and clean an existing CSV?',
    a: 'Every new Giggal.ai account starts with 1,000 free credits with no card required, checking valid vs. invalid status, catch-all domains, role accounts, and disposable hosts in one batch.',
  },
]

const HUB_EXTERNAL_RESOURCES = [
  {
    title: 'RFC 2142: Mailbox Names for Common Services, Roles and Functions',
    sourceName: 'IETF Datatracker',
    kind: 'RFC Standard' as const,
    url: 'https://datatracker.ietf.org/doc/html/rfc2142',
    description:
      'Foundational specification reserving postmaster@, abuse@, sales@, support@, info@, and hostmaster@ addresses across internet domains.',
  },
  {
    title: 'Google Email Sender Guidelines (Auth, Bounces & Spam Ceiling)',
    sourceName: 'Google Workspace Support',
    kind: 'Official Docs' as const,
    url: 'https://support.google.com/mail/answer/81126',
    description:
      'Mandatory SPF, DKIM, DMARC, one-click unsubscribe, and 0.3% spam complaint thresholds governing Gmail inbox delivery.',
  },
  {
    title: 'Microsoft Defender Email Authentication Standards',
    sourceName: 'Microsoft Learn',
    kind: 'Official Docs' as const,
    url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
    description:
      'Microsoft 365 technical reference covering sender authentication, junk reporting, and mailbox reputation trust.',
  },
  {
    title: 'Get Started with Apple Intelligence in Mail',
    sourceName: 'Apple Support',
    kind: 'Official Docs' as const,
    url: 'https://support.apple.com/guide/iphone/use-apple-intelligence-in-mail-iph057d5e515/ios',
    description:
      'Official Apple guide detailing Mail thread summaries, Priority Messages, and categorization rules.',
  },
  {
    title: 'RFC 5965: Abuse Reporting Format (ARF) Specification',
    sourceName: 'IETF Datatracker',
    kind: 'RFC Standard' as const,
    url: 'https://datatracker.ietf.org/doc/html/rfc5965',
    description:
      'Standardized format ISPs use to return structured complaint feedback loop reports back to sending domains.',
  },
  {
    title: 'Email Feedback Loop Explained (Yahoo, Microsoft, Gmail)',
    sourceName: 'Mailtrap (YouTube)',
    kind: 'YouTube Guide' as const,
    url: 'https://www.youtube.com/watch?v=ef9n0iAiRUg',
    description:
      'Video walkthrough demonstrating how ISP feedback loops process complaints and protect domain sender reputation.',
  },
]

export default function EmailTypesHubPage() {
  const canonicalUrl = `https://giggal.ai${CANONICAL}`

  const collectionLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl}#collection`,
    name: 'Email Address Types and Risky Mailbox Taxonomy',
    url: canonicalUrl,
    description: META_DESC,
    publisher: { '@id': ORG_ID },
  }

  const listLd = itemListLd({
    id: `${canonicalUrl}#list`,
    name: 'Risky and Non-Standard Email Mailbox Classifications',
    description: 'Nine mailbox and domain behavior classifications affecting email deliverability, list cleaning, and compliance.',
    items: EMAIL_TYPE_HUB_DIRECTORY.map((item) => ({
      name: item.name,
      url: `https://giggal.ai${item.href}`,
      description: item.summary,
    })),
  })

  const breadcrumbData = breadcrumbLd('Email Types', CANONICAL)
  const faqData = faqPageLd(HUB_FAQS)

  const sectionTitle = 'text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight'
  const proseP = 'text-slate-600 leading-relaxed text-sm md:text-base font-medium'
  const card = 'rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]'

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd data={collectionLd} />
      <JsonLd data={listLd} />
      <JsonLd data={breadcrumbData} />
      <JsonLd data={faqData} />

      <div className="absolute top-0 left-1/4 w-[840px] h-[840px] -translate-x-[120px] -translate-y-[120px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_60%)] -z-10 pointer-events-none" />

      <MotionRuntime />
      <Navbar tone="light" />

      {/* ── HERO SECTION WITH INTERACTIVE TAXONOMY INSPECTOR (max-w-6xl per CLAUDE.md) ── */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.07] text-slate-900">
              Email address types{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">
                and mailbox risk taxonomy
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
              Syntax checks alone cannot separate real customer inboxes from noreply@ blackholes, AI-screened mailboxes, abuse@ endpoints, catch-all domains, burner signups, and hidden spam traps. Classify every risky address class cleanly before hitting Send.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shadow-lg shadow-indigo-600/25 transition-colors text-sm"
              >
                <span>Verify your CSV list free</span>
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
              {['9 mailbox classes', '1,000 free credits', '98.5% catch-all & SEG accuracy'].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" strokeWidth={3} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <MailboxRiskInspector topic="hub" />
        </div>
      </section>

      {/* ── COMPLETE 9-CLASS TAXONOMY DIRECTORY (max-w-6xl) ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Nine email address classifications affecting deliverability</h2>
          <p className={proseP}>
            Browse our complete mailbox taxonomy covering outbound sender identity risks, modern AI inbox screeners, RFC 2142 compliance queues, catch-all servers, temporary burner domains, and rejection codes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EMAIL_TYPE_HUB_DIRECTORY.map((entry) => (
            <Link
              key={entry.name}
              href={entry.href}
              className={`${card} p-6 hover:border-indigo-300 transition-colors flex flex-col justify-between space-y-4 group`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">{entry.categoryTag}</span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      entry.riskLevel === 'High Risk'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : entry.riskLevel === 'Moderate Risk'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    }`}
                  >
                    {entry.riskLevel}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
                  {entry.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{entry.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                {entry.ctaLabel} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── DEEP OVERVIEW PROSE (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-12 border-t border-slate-200 space-y-8">
        <div className="space-y-4">
          <h2 className={sectionTitle}>Why syntax validity never guarantees safe inbox delivery</h2>
          <p className={proseP}>
            Every day, B2B growth teams, newsletter operators, and SaaS engineering pipelines treat a passing regex syntax test as proof that an email address is safe to message. In reality, perfectly formatted addresses split into distinct behavioral categories that trigger completely different outcomes inside Google Workspace, Microsoft 365, and Yahoo Mail.
          </p>
          <p className={proseP}>
            A message directed to an unmonitored noreply@ blackhole yields zero buyer replies and raises complaint probability; an outreach sequence sent to external abuse@ or postmaster@ RFC 2142 compliance queues walks directly into DNSBL security desks; a signup arriving from a throwaway burner domain abuses free trials and bounces hours later; and an email landing inside an Apple Intelligence or Gmail Gemini inbox relies on crisp live body text and strict domain authentication to survive AI pre-open screening.
          </p>
          <p className={proseP}>
            Separating these nine mailbox behaviors clearly lets engineering teams suppress dangerous queues early with browser tools such as our{' '}
            <Link href="/role-account-checker" className="text-indigo-600 font-bold hover:underline">
              Role Account Checker
            </Link>{' '}
            and{' '}
            <Link href="/disposable-email-checker" className="text-indigo-600 font-bold hover:underline">
              Disposable Email Checker
            </Link>
            , while rescuing valid corporate catch-all leads at 98.5% accuracy through Giggal.ai.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`${card} p-5 space-y-2`}>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-600" />
              Always Suppress Ahead of Outreach
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Remove noreply@, do-not-reply@, abuse@, postmaster@, security@, temporary burner hosts, pristine/recycled spam traps, and confirmed 550 hard bounces permanently before queueing mail.
            </p>
          </div>
          <div className={`${card} p-5 space-y-2`}>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Verify & Segment Before Discarding
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Resolve accept-all corporate domains deeply instead of blindly deleting them, verify enterprise mailboxes behind Proofpoint and Mimecast, and inspect AI preview text clarity before sending.
            </p>
          </div>
        </div>
      </section>

      {/* ── VERIFIED EXTERNAL SOURCES (max-w-6xl, rel="nofollow") ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Primary RFCs, platform standards, and reference guides</h2>
          <p className={proseP}>
            Review original IETF specifications and official provider guidelines referenced throughout our email type guides. External links carry{' '}
            <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">rel=&quot;nofollow&quot;</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HUB_EXTERNAL_RESOURCES.map((res) => (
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

      {/* ── HUB FAQS (max-w-3xl) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-16 border-t border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h2 className={sectionTitle}>Email Types & Mailbox Taxonomy FAQs</h2>
        </div>
        <FaqAccordion items={HUB_FAQS} />
      </section>

      <AltCtaBand
        headline="Verify every mailbox class accurately before launch"
        supporting="Resolve catch-all and gateway domains at 98.5% accuracy while isolating risky prefixes and throwaway hosts."
        buttonText="Get 1,000 free credits"
      />

      <Footer />
    </main>
  )
}
