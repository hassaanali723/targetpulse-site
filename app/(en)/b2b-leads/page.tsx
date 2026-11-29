import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/landing/MotionRuntime'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import CatchAllRecoveryCalculator from '@/components/agency-leads/CatchAllRecoveryCalculator'
import B2bLeadCsvInspector from '@/components/b2b-leads/B2bLeadCsvInspector'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbLd, ORG_ID } from '@/lib/schema'
import { B2B_LEADS_LIST } from '@/lib/b2bLeadsData'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  ExternalLink,
  FileText,
  Youtube,
  ShieldCheck,
} from 'lucide-react'

const CANONICAL = '/b2b-leads'
const APP_URL = 'https://emailverifier.giggal.ai/sign-up'

const softwareLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `https://giggal.ai${CANONICAL}#software`,
  name: 'Giggal.ai B2B Lead Database Email Verification Suite',
  url: `https://giggal.ai${CANONICAL}`,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'B2B Lead Database and Contact Finder CSV Verification',
  operatingSystem: 'Web',
  description:
    'Verify B2B lead database CSV exports from SignalHire, Skrapp.io, Evaboot, ContactOut, GetProspect, RocketReach, Wiza, and AeroLeads. Resolve catch-all domains at 98.5% accuracy and keep cold bounce rates under 2%.',
  publisher: { '@id': ORG_ID },
  featureList: [
    'Verify CSV and Excel exports up to 50,000 rows from B2B contact finders and Sales Navigator scrapers',
    'Resolve catch-all and Riskier statuses into plain Deliverable or Undeliverable outcomes at 98.5% accuracy',
    'Verification for corporate domains behind Proofpoint, Mimecast, Barracuda, and Cisco IronPort',
    'Separate personal webmail (Gmail, Yahoo) and role accounts from direct corporate contacts',
    '1,000 free credits on signup (no card needed) and automatic refunds on Unknown checks',
  ],
}

const hubFaqs: FaqItem[] = [
  {
    q: 'Why do exported B2B lead database emails still bounce?',
    a: 'Contact finders rely on cached profiles, pattern matching, and point-in-time scraping. Employees switch companies continuously, domains rotate mail routing, and roughly 30% to 40% of corporate rows sit on catch-all domains where ordinary checkers stop at Risky. Live mailbox verification right before launching outreach removes dead addresses before they trigger 550 hard bounces.',
  },
  {
    q: 'How does Giggal.ai verify catch-all and Riskier leads from B2B contact finders?',
    a: 'Tools such as Evaboot, Wiza, Skrapp.io, and GetProspect stamp catch-all domains as Riskier, Catch-all, or Accept-all because basic checks accept any username. Giggal.ai checks whether the specific target mailbox actually exists behind the catch-all domain, resolving risky buckets with 98.5% accuracy on business lists.',
  },
  {
    q: 'Can I upload CSV files directly from SignalHire, Evaboot, Skrapp, or RocketReach?',
    a: 'Yes. Upload raw CSV or Excel exports containing up to 50,000 rows per file without stripping extra columns. Giggal.ai keeps all original name, job title, company, and LinkedIn fields untouched and appends verification status and attributes.',
  },
  {
    q: 'Does Giggal.ai flag personal consumer webmail inside recruiting and lead exports?',
    a: 'Yes. Contact finders like SignalHire and ContactOut often capture personal Gmail or Yahoo mailboxes alongside corporate work emails. Giggal.ai flags every free consumer provider via free_email so B2B sales teams can remove personal inboxes easily.',
  },
  {
    q: 'What makes Giggal.ai handle Secure Email Gateways better than database verifiers?',
    a: 'Mid-market and enterprise domains inside RocketReach, ContactOut, and Wiza regularly route mail through Proofpoint, Mimecast, Barracuda, and Cisco IronPort. Legacy checkers stall with Unknown status on those gateways. Giggal.ai supports 12 Secure Email Gateways directly.',
  },
  {
    q: 'What bounce rate should outbound teams keep across Google Workspace and Microsoft 365?',
    a: 'Lists cleaned through Giggal.ai typically bounce under 3%. Cold sales teams removing Undeliverable, Disposable, and unwanted Role-based contacts consistently maintain hard bounces below 2% to protect sending domains.',
  },
  {
    q: 'Can we automate CSV and API lead verification using Zapier, n8n, or Clay?',
    a: 'Yes. Giggal.ai connects with Zapier, n8n, HubSpot, Clay API workflows, REST API, and an MCP server for Claude and ChatGPT so B2B lead database verification runs automatically before leads hit Smartlead, Woodpecker, or your CRM.',
  },
  {
    q: 'How do credits and Unknown refunds work for bulk B2B exports?',
    a: 'Verification costs 1 credit per email with catch-all verification included, and Unknown checks (such as temporary greylisting) are refunded automatically. New signups get 1,000 free credits with no card required and zero expiry.',
  },
]

const HUB_EXTERNAL_RESOURCES = [
  {
    title: 'Google Email Sender Guidelines (Bulk Auth & Bounce Limits)',
    sourceName: 'Google Workspace Support',
    kind: 'Sender Standard' as const,
    url: 'https://support.google.com/mail/answer/81126',
    description: 'Official Google guidance covering bounce controls, spam complaint ceilings under 0.3%, and SPF, DKIM, and DMARC requirements.',
  },
  {
    title: 'Microsoft Defender Email Authentication Standards',
    sourceName: 'Microsoft Learn',
    kind: 'Sender Standard' as const,
    url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
    description: 'Official Microsoft 365 reference covering inbound mailbox verification, domain trust, and authentication hygiene.',
  },
  {
    title: 'How to Verify Catch-All Emails for High Deliverability',
    sourceName: 'YouTube (Instantly)',
    kind: 'YouTube Guide' as const,
    url: 'https://www.youtube.com/watch?v=AkK4LHPfDyk',
    description: 'Video walkthrough explaining catch-all domain risks across B2B lead exports and how catch-all verification protects outreach.',
  },
]

export const metadata: Metadata = {
  title: {
    absolute: 'B2B Lead Database Email Verification | Clean Contact Finder CSVs | Giggal.ai',
  },
  description:
    'Verify B2B lead database CSV exports from SignalHire, Skrapp.io, Evaboot, ContactOut, GetProspect, RocketReach, Wiza, and AeroLeads at 98.5% accuracy. 1,000 free credits.',
  alternates: { canonical: `https://giggal.ai${CANONICAL}` },
  openGraph: {
    siteName: 'Giggal.ai',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: 'Giggal.ai B2B Lead Database Email Verification' }],
    title: 'B2B Lead Database Email Verification | Clean Contact Finder CSVs',
    description:
      'Clean B2B contact finder exports before cold outreach. Resolve catch-all and Riskier leads at 98.5% accuracy and keep campaign bounces under 2%.',
    url: `https://giggal.ai${CANONICAL}`,
    type: 'website',
  },
}

export default function B2bLeadsHubPage() {
  const breadcrumbData = breadcrumbLd('B2B Lead Databases', CANONICAL)
  const faqData = faqPageLd(hubFaqs)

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

      {/* ── HUB HERO ── */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.07] text-slate-900">
              B2B lead database{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">
                email verification
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
              Clean contact finder CSV exports from SignalHire, Skrapp.io, Evaboot, ContactOut, GetProspect, RocketReach, Wiza, and AeroLeads. Resolve catch-all domains at 98.5% accuracy and keep cold outreach bounces under 2%.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shadow-lg shadow-indigo-600/25 transition-colors text-sm"
              >
                <span>Verify B2B lead CSV free</span>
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

          <B2bLeadCsvInspector platform="hub" />
        </div>

        {/* Calm Stats Strip */}
        <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { v: '< 3% bounces', l: 'Typical bounce rate on cleaned B2B CSVs (aim below 2% for cold send)' },
            { v: '98.5% accuracy', l: 'Verified accuracy resolving catch-all domains and 12 security gateways' },
            { v: '50,000 rows', l: 'Upload CSV or Excel lists per batch with all contact columns kept intact' },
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

      {/* ── DIRECTORY OF 8 B2B LEAD DATABASE WORKFLOWS ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 pb-16 space-y-8">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Select your B2B lead database or contact finder workflow</h2>
          <p className={proseP}>
            Every contact finder handles exports, status tags, and catch-all domains differently. Pick your platform below for step-by-step CSV cleanup instructions and status mappings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {B2B_LEADS_LIST.map((item) => (
            <Link
              key={item.slug}
              href={`/b2b-leads/${item.slug}`}
              className={`${card} p-5 hover:border-indigo-300 transition-colors flex flex-col justify-between space-y-4 group`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                    <Database className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {item.focusTag.split(' ')[0]}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                  {item.name} Email Verification
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{item.hazardSummary}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                Inspect {item.name} workflow
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CATCH-ALL RECOVERY CALCULATOR ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 pb-16">
        <CatchAllRecoveryCalculator platformLabel="B2B Database" defaultCatchAllRate={30} />
      </section>

      {/* ── LONG-FORM READING GUIDE (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-12 border-t border-slate-200 space-y-12">
        <div className="space-y-4">
          <h2 className={sectionTitle}>Why B2B lead database email verification stops domain burn</h2>
          <p className={proseP}>
            Contact databases such as SignalHire, RocketReach, Skrapp.io, Evaboot, ContactOut, GetProspect, Wiza, and AeroLeads help sales and recruiting teams discover thousands of buyer emails in minutes. Yet built-in status badges only go so far before outbound launch.
          </p>
          <p className={proseP}>
            Three data hazards affect nearly every exported B2B contact CSV: corporate job-change decay on cached profiles, unresolved catch-all (or Riskier) tags that fail to check actual inbox existence, and enterprise security gateways like Proofpoint and Mimecast that block lightweight handshakes. Running dedicated B2B lead database email verification inside Giggal.ai verifies live mailbox availability right before your first campaign sends.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>How Giggal.ai solves catch-all ambiguity across contact finders</h2>
          <p className={proseP}>
            Around 30% to 40% of corporate prospects pulled from LinkedIn and Sales Navigator sit behind Google Workspace or Microsoft 365 catch-all setups. Tools like Evaboot report ~83% average deliverability inside their Riskier bucket, while GetProspect and Skrapp mark them Accept-all or Catch-all. Sending blindly to those rows causes sudden bounce spikes.
          </p>
          <p className={proseP}>
            Giggal.ai resolves catch-all mailboxes at 98.5% accuracy on business lists, converting Risky rows into plain Deliverable or Undeliverable outcomes so you recover real executives instead of throwing away a third of every paid export.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className={sectionTitle}>Recommended verification workflow before launching outreach</h2>
          <ol className="list-decimal pl-5 space-y-2 text-slate-600 text-sm md:text-base font-medium">
            <li><strong>Export full CSV including catch-all segments:</strong> Keep Riskier or Catch-all leads inside your downloaded file instead of tossing out viable decision-makers prematurely.</li>
            <li><strong>Upload to Giggal.ai (up to 50,000 rows per file):</strong> Run live verification covering standard domains, catch-alls, role accounts, disposable traps, and 12 Secure Email Gateways.</li>
            <li><strong>Audit sending infrastructure simultaneously:</strong> Check your outbound DNS authentication with our <Link href="/spf-flattener" className={linkCls}>SPF Flattener</Link>, <Link href="/dkim-checker" className={linkCls}>DKIM Checker</Link>, <Link href="/dmarc-checker" className={linkCls}>DMARC Checker</Link>, and <Link href="/ip-reputation-checker" className={linkCls}>IP Reputation Checker</Link>.</li>
            <li><strong>Import only Deliverable corporate rows:</strong> Sync clean lists into <Link href="/verify-for/smartlead" className={linkCls}>Smartlead</Link>, <Link href="/verify-for/woodpecker" className={linkCls}>Woodpecker</Link>, or HubSpot via CSV, Zapier, n8n, REST API, or <Link href="/use-cases/b2b-lead-enrichment" className={linkCls}>B2B Lead Enrichment workflows</Link>.</li>
          </ol>
        </div>
      </section>

      {/* ── EXTERNAL SENDER STANDARDS & VIDEO GUIDES (max-w-6xl, rel="nofollow") ── */}
      <section className="cv-section max-w-6xl mx-auto px-6 py-12 border-t border-slate-200 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className={sectionTitle}>Official sender standards and catch-all verification guides</h2>
          <p className={proseP}>
            External documentation and walkthrough links carry <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">rel=&quot;nofollow&quot;</span>.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 leading-snug">
                  {res.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{res.description}</p>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">Source: {res.sourceName}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── FAQS (max-w-3xl per CLAUDE.md) ── */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-16 border-t border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h2 className={sectionTitle}>B2B Lead Database Verification FAQs</h2>
        </div>
        <FaqAccordion items={hubFaqs} />
      </section>

      <AltCtaBand
        headline="Verify your B2B lead exports with 98.5% accuracy"
        supporting="Clean up to 50,000 rows per file, resolve catch-all domains, and claim 1,000 free credits."
        buttonText="Start verifying free"
      />

      <Footer />
    </main>
  )
}
