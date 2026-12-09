import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import RatingChips from '@/components/landing/RatingChips'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbLd, ORG_ID } from '@/lib/schema'
import {
  ArrowRight, Check, MailX, UserMinus, Copy, Shuffle, FileQuestion, ShieldQuestion,
} from 'lucide-react'

// CRM data cleansing and CRM hygiene page. Rewritten 2026-12-08 to target the CRM
// cleaning keyword cluster (crm hygiene, crm data cleansing, crm data cleanup, crm
// cleansing, crm data cleaning services). Facts only: HubSpot billing and bounce
// facts come from HubSpot's own pages (see /blog/what-is-hubspot). Do not add
// decay rates, bounce targets or sample audit numbers without a source.

const CANONICAL = '/use-cases/crm-data-cleaning'
const APP_URL = 'https://emailverifier.giggal.ai/sign-up'

const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `https://giggal.ai${CANONICAL}#software`,
  name: 'Giggal.ai CRM Data Cleansing',
  url: `https://giggal.ai${CANONICAL}`,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'CRM Data Cleansing and Email Verification',
  operatingSystem: 'Web',
  description:
    'Verify every email address in your CRM. Clean HubSpot contacts directly, or Salesforce and other CRMs through CSV, Zapier or n8n. Catch-all addresses get a valid or invalid result.',
  publisher: { '@id': ORG_ID },
  featureList: [
    'Direct HubSpot integration that writes results to five contact properties',
    'CSV and Excel upload for Salesforce, Pipedrive and other CRM exports',
    'Valid or invalid results on catch-all and SEG-protected addresses',
    'Flags for disposable, role-based and free webmail addresses',
    'Zapier, n8n and REST API for checks on new records',
    '1,000 free credits with no card',
  ],
}

// ── Types of bad CRM data ───────────────────────────────────────────────────
const badData = [
  {
    Icon: MailX,
    title: 'Invalid email addresses',
    body: 'Typos, made-up addresses and domains with no mail server. Every send to them is a hard bounce.',
    fix: 'Email verification finds them.',
    giggal: true,
  },
  {
    Icon: UserMinus,
    title: 'Contacts who left the company',
    body: 'When a person leaves, the company usually closes their mailbox. The record looks fine in your CRM, but the address now bounces.',
    fix: 'Email verification finds closed mailboxes.',
    giggal: true,
  },
  {
    Icon: ShieldQuestion,
    title: 'Catch-all and gateway contacts with no clear status',
    body: 'Most verifiers mark catch-all addresses as risky or accept-all, and addresses behind a secure email gateway as unknown. Teams then guess.',
    fix: 'Giggal returns valid or invalid for both.',
    giggal: true,
  },
  {
    Icon: Copy,
    title: 'Duplicate records',
    body: 'The same person saved twice, often from a form fill and a list import. Duplicates split activity history and inflate contact counts.',
    fix: 'Merge them with your CRM’s duplicate tool.',
    giggal: false,
  },
  {
    Icon: Shuffle,
    title: 'Inconsistent formats',
    body: 'One country written three ways, phone numbers with and without codes, job titles in free text. Filters and reports miss records.',
    fix: 'Set picklists and fix values in your CRM.',
    giggal: false,
  },
  {
    Icon: FileQuestion,
    title: 'Missing fields',
    body: 'No company, no job title or no lifecycle stage. These records cannot be routed, scored or segmented.',
    fix: 'Make key fields required, or enrich them.',
    giggal: false,
  },
]

// ── Result handling table ───────────────────────────────────────────────────
const resultRows = [
  ['Valid', 'The mailbox exists and accepts mail.', 'Keep the contact. It is safe to email.'],
  ['Invalid', 'The mailbox or domain does not exist.', 'Stop emailing it. Suppress it or set it as non-marketing. Keep the record if it has deal history.'],
  ['Catch-all, checked valid', 'The domain accepts all mail, and Giggal confirmed this mailbox exists.', 'Keep it. Most tools would have marked it risky.'],
  ['Catch-all, checked invalid', 'The domain accepts all mail, but this mailbox does not exist.', 'Treat it as invalid.'],
  ['Disposable', 'A temporary inbox service. The address will stop working soon.', 'Do not use it for sales follow-up. Ask for a work email.'],
  ['Role-based', 'A shared inbox such as info@ or sales@, not one person.', 'Keep it for support or billing. Leave it out of personal sales sequences.'],
  ['Free webmail', 'A personal Gmail, Outlook or Yahoo address.', 'Keep it, but mark it as personal if you sell to companies.'],
]

// ── Hygiene schedule ────────────────────────────────────────────────────────
const schedule = [
  ['Verify each new lead when it enters the CRM', 'Every new record', 'Giggal API, Zapier or n8n on your forms and imports'],
  ['Verify a segment before you email it', 'Before every campaign or sequence', 'HubSpot integration or CSV upload'],
  ['Verify the whole database', 'Every quarter (our suggestion)', 'HubSpot integration or CSV upload'],
  ['Merge duplicate records', 'Every month', 'Your CRM’s duplicate tool'],
  ['Review records with missing key fields', 'Every month', 'A saved CRM report or view'],
  ['Suppress addresses that hard bounced', 'After every send', 'Your CRM or email platform'],
]

const faqs: FaqItem[] = [
  {
    q: 'What is CRM hygiene?',
    a: 'CRM hygiene is the ongoing habit of keeping CRM records accurate and complete. It includes checking email addresses, merging duplicates, fixing formats and filling key fields. It is a routine you repeat, not a single project.',
  },
  {
    q: 'What is the difference between CRM data cleansing and CRM data cleanup?',
    a: 'They mean almost the same thing. CRM data cleansing is the process of finding and fixing bad records. A CRM data cleanup usually means one project to clean the whole database at once. CRM hygiene is the routine that keeps it clean after that.',
  },
  {
    q: 'How often should we clean CRM data?',
    a: 'Verify new records when they enter the CRM and check each segment before you email it. Then verify the whole database on a regular schedule. We suggest every quarter for an active B2B sales team.',
  },
  {
    q: 'Can CRM data cleansing lower our HubSpot bill?',
    a: 'It can. On paid Marketing Hub plans, HubSpot bills for marketing contacts, the contacts you send marketing email to. HubSpot lets you store non-marketing contacts for free, up to 15 million contacts in total. When you set invalid addresses as non-marketing, you stop paying for them.',
  },
  {
    q: 'Does Giggal.ai merge duplicate CRM records?',
    a: 'No. Giggal.ai verifies email addresses. When you upload a file, it removes duplicate email addresses inside that file before checking. Merging duplicate contact records happens in your CRM, with its own duplicate tool.',
  },
  {
    q: 'Does Giggal.ai delete contacts from our CRM?',
    a: 'No. Giggal.ai never creates or deletes contacts. In HubSpot, it writes the result to five Giggal properties on each contact. You decide what to do with each result.',
  },
  {
    q: 'How do we clean Salesforce data with Giggal.ai?',
    a: 'Export your contacts or leads as a CSV file and upload it to Giggal.ai. Then import the result column back into Salesforce, for example with the Data Import Wizard, and filter on it. To check new leads as they arrive, connect Salesforce through Zapier or n8n.',
  },
  {
    q: 'Do you offer CRM data cleaning services for large databases?',
    a: 'Giggal.ai is software, and you run the cleanup yourself. For databases with hundreds of thousands or millions of contacts, we offer volume pricing, higher limits and help setting up the cleanup. Ask on the enterprise page.',
  },
]

const h2 = 'text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight'
const card = 'bg-white border-2 border-slate-200 rounded-2xl card-vivid-shadow'
const para = 'text-base text-slate-600 leading-relaxed'
const link = 'text-indigo-600 font-bold hover:underline'

export default function CrmDataCleaningPage() {
  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
      <JsonLd data={softwareLd} />
      <JsonLd data={breadcrumbLd('CRM Data Cleaning', CANONICAL)} />
      <JsonLd data={faqPageLd(faqs)} />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-900">
          CRM data cleansing and{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">CRM hygiene</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed">
          CRM data cleansing means finding and fixing bad records in your CRM: dead email addresses, duplicates,
          messy formats and empty fields. This guide shows the full cleanup, step by step. Giggal.ai does the email
          part: it verifies every address in HubSpot, Salesforce or a CSV file, catch-all contacts included.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a href={APP_URL} className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-600/20 transition-all">
            Clean a CRM export free <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#steps" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border-2 border-slate-200 hover:border-indigo-300 text-slate-800 font-black rounded-xl transition-all">
            See the 7 steps
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2 text-xs font-bold text-slate-600">
          {['Direct HubSpot integration', 'Salesforce through CSV, Zapier or n8n', 'Catch-all contacts get valid or invalid', '1,000 free credits, no card'].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" /> {t}
            </span>
          ))}
        </div>
        <div className="pt-6">
          <RatingChips />
        </div>
      </section>

      {/* Definition */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className={h2}>What is CRM data cleansing?</h2>
        <p className={para}>
          CRM data cleansing is the process of finding records in your CRM that are wrong, out of date, duplicated or
          incomplete, and then fixing or removing them. You will also see it called CRM cleansing, CRM data cleaning or a
          CRM data cleanup.
        </p>
        <p className={para}>
          A CRM data cleanup is usually a single project, such as cleaning the database before a migration or a big
          campaign. CRM hygiene is the routine after that. It keeps new bad data out and checks old records on a schedule.
        </p>
        <p className={para}>
          Cleansing is not the same as data enrichment. Cleansing fixes or removes bad data. Enrichment adds data that is
          missing, such as a job title or company size. Most teams need both, in that order: clean first, then enrich the
          records that are worth keeping.
        </p>
        <p className={para}>
          CRM data goes bad on its own. People change jobs, companies close or rebrand, and forms collect typos. A record
          that was correct last year can bounce today, even if nobody touched it.
        </p>
      </section>

      {/* Types of bad CRM data */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className={h2}>The 6 kinds of bad CRM data</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">
            Each one needs a different fix. Giggal.ai handles the three email problems. The other three are fixed inside your CRM.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badData.map(({ Icon, title, body, fix, giggal }) => (
            <div key={title} className={`${card} p-6 flex flex-col space-y-4`}>
              <div className="flex items-center justify-between">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-md ${giggal ? 'bg-indigo-600' : 'bg-slate-500'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${giggal ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                  {giggal ? 'Giggal checks this' : 'Fix in your CRM'}
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900 leading-tight">{title}</h3>
              <p className="text-[13px] text-slate-500 font-semibold leading-relaxed flex-1">{body}</p>
              <p className="text-[13px] font-bold text-slate-800">{fix}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7 steps */}
      <section id="steps" className="cv-section scroll-mt-24 max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-8">
        <h2 className={h2}>How to clean CRM data in 7 steps</h2>
        <p className={para}>
          This order matters. Merge duplicates before you verify, so you do not pay to check the same address twice.
          Verify before you enrich, so you do not pay to enrich dead contacts.
        </p>

        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">1. Export a backup</h3>
          <p className={para}>
            Export every contact, lead and account before you change anything. If a merge or an import goes wrong, you can
            restore the old values.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">2. Write down your rules</h3>
          <p className={para}>
            Decide what counts as a duplicate, which fields every record must have, and what happens to invalid
            addresses. Write it in one short document so sales, marketing and operations follow the same rules.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">3. Merge duplicate records</h3>
          <p className={para}>
            Use the duplicate tool built into your CRM. HubSpot has a duplicate management tool, and Salesforce uses
            matching rules and duplicate rules. Keep the record with the most activity history.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">4. Fix formats</h3>
          <p className={para}>
            Pick one format for countries, states, phone numbers and company names. Turn free-text fields into picklists
            where you can, so new records follow the format.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">5. Verify every email address</h3>
          <p className={para}>
            This is the step that protects your sending domain. In HubSpot, connect the{' '}
            <Link href="/integrations/hubspot" className={link}>Giggal.ai HubSpot integration</Link>, choose a list and
            verify it. The result is written to five Giggal properties on each contact. For Salesforce, Pipedrive or any
            other CRM, export a CSV file and upload it to the{' '}
            <Link href="/bulk-email-verifier" className={link}>bulk email verifier</Link>. Each file can hold up to 50,000
            addresses.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">6. Act on the results</h3>
          <p className={para}>
            Suppress invalid addresses, or set them as non-marketing contacts. Do not delete a record that has deals,
            calls or notes on it. Keep catch-all contacts that were checked valid. The table below shows what to do with
            each result.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-black text-slate-900">7. Keep new bad data out</h3>
          <p className={para}>
            Check each new address when it enters the CRM. Connect your forms and list imports to the{' '}
            <Link href="/email-verification-api" className={link}>email verification API</Link>, or use Zapier or n8n
            if you do not write code. Then follow the schedule further down this page.
          </p>
        </div>
      </section>

      {/* Results table */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className={h2}>What to do with each email result in your CRM</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">
            Giggal.ai gives every address a valid or invalid result, plus flags for the address type.
          </p>
        </div>
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full min-w-[680px] text-sm text-left">
            <thead className="bg-slate-50 text-xs font-black text-slate-700 uppercase tracking-wide">
              <tr>
                <th className="px-5 py-4">Result</th>
                <th className="px-5 py-4">What it means</th>
                <th className="px-5 py-4">What to do in the CRM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {resultRows.map(([r, m, a]) => (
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
          Why catch-all contacts are hard for other tools:{' '}
          <Link href="/catch-all-verification" className={link}>catch-all verification explained</Link>.
        </p>
      </section>

      {/* Schedule */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-10">
        <div className="text-center space-y-3">
          <h2 className={h2}>A CRM hygiene schedule you can follow</h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-sm md:text-base font-medium">
            A one-time cleanup does not last. These six tasks keep the CRM clean after it.
          </p>
        </div>
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full min-w-[680px] text-sm text-left">
            <thead className="bg-slate-50 text-xs font-black text-slate-700 uppercase tracking-wide">
              <tr>
                <th className="px-5 py-4">Task</th>
                <th className="px-5 py-4">How often</th>
                <th className="px-5 py-4">Tool</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {schedule.map(([t, f, tool]) => (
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
          <h2 className={h2}>CRM data cleansing in HubSpot, Salesforce and other CRMs</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`${card} p-6 space-y-3`}>
            <h3 className="text-lg font-black text-slate-900">HubSpot</h3>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              Connect Giggal.ai once, pick All contacts or a list, and verify it. Each contact gets five Giggal
              properties, such as Giggal email status and Giggal verified at. Use them in filters and active lists.
            </p>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              Two HubSpot rules make this worth doing. On paid Marketing Hub plans, you pay for marketing contacts, so
              setting invalid addresses as non-marketing saves money. HubSpot&apos;s knowledge base also says a 5% hard
              bounce rate in a month can lead to a marketing email suspension.
            </p>
          </div>
          <div className={`${card} p-6 space-y-3`}>
            <h3 className="text-lg font-black text-slate-900">Salesforce</h3>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              Run a report of contacts or leads and export it as CSV. Upload the file to Giggal.ai, then import the result
              column back, for example with the Data Import Wizard. Build a list view that hides invalid addresses.
            </p>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              To check new leads as they arrive, connect Salesforce to Giggal.ai through Zapier or n8n.
            </p>
          </div>
          <div className={`${card} p-6 space-y-3`}>
            <h3 className="text-lg font-black text-slate-900">Pipedrive, Zoho and other CRMs</h3>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              Any CRM that exports CSV works. Export, upload, download the results as CSV, Excel or JSON, and import the
              result field back.
            </p>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              For ongoing checks, the{' '}
              <Link href="/integrations/zapier" className={link}>Zapier integration</Link> connects Giggal.ai to Pipedrive and many other apps.
            </p>
          </div>
        </div>
      </section>

      {/* Services vs software */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-5">
        <h2 className={h2}>CRM data cleaning services or software?</h2>
        <p className={para}>
          You can clean CRM data in two ways. A CRM data cleaning service or company does the work for you, usually as a
          paid project. Software lets your own team do it, and repeat it whenever you need.
        </p>
        <p className={para}>
          A service makes sense for a one-time cleanup that needs many manual decisions, such as merging two CRMs after a
          company merger. Software makes sense for hygiene, because the checks repeat every month and every campaign.
        </p>
        <p className={para}>
          Giggal.ai is software for the email part of the job. For large databases, with hundreds of thousands or millions
          of contacts, see our{' '}
          <Link href="/enterprise" className={link}>enterprise email verification</Link> plans. They include volume
          pricing, higher API limits and help with the setup.
        </p>
      </section>

      {/* FAQ */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-24 border-t border-slate-200 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">CRM data cleansing questions</h2>
        </div>
        <FaqAccordion items={faqs} />
      </section>

      <AltCtaBand
        headline="Clean one CRM segment free"
        supporting="Upload a HubSpot or Salesforce export with 1,000 free credits. No card required."
        buttonText="Start your CRM cleanup"
      />

      <Footer />
    </main>
  )
}
