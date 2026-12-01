import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import FaqAccordion, { type FaqItem } from '@/components/landing/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import { faqPageLd, breadcrumbLd, toolWebApplicationLd } from '@/lib/schema'
import { EPP_STATUS_EXPLANATIONS } from '@/lib/tools/whoisLookupCore'
import WhoisLookupTool from './WhoisLookupTool'

const SITE = 'https://giggal.ai'
const PATH = '/whois-lookup'
const CANONICAL = `${SITE}${PATH}`

const DESCRIPTION =
  'Free WHOIS lookup for any domain. See the registrar, registration and expiry dates, status codes, name servers and DNSSEC, straight from the registry over RDAP.'

export const whoisLookupMetadata: Metadata = {
  title: { absolute: 'Free WHOIS Lookup: Check Who Owns a Domain | Giggal.ai' },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    siteName: 'Giggal.ai',
    title: 'Free WHOIS Lookup: Check Who Owns a Domain',
    description: DESCRIPTION,
    url: CANONICAL,
    type: 'website',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: 'Free WHOIS lookup tool' }],
  },
}

const FAQS: FaqItem[] = [
  {
    q: 'Is this WHOIS lookup free?',
    a: 'Yes. The WHOIS lookup is free and needs no sign-up. The lookup runs in your browser and goes to the registry over RDAP. It is not sent to Giggal.ai and is not stored. Some registries limit how many lookups one connection can make in a short time. If that happens, wait a minute and try again.',
  },
  {
    q: 'Why is the domain owner hidden in the WHOIS result?',
    a: 'Most registrars hide personal data to comply with privacy laws such as the EU GDPR. ICANN’s Registration Data Policy, in force since 21 August 2025, lists the fields to redact. They include the registrant’s name, street, postal code and phone number. Some owners also pay for a privacy service, which puts the service’s details in place of their own.',
  },
  {
    q: 'Why is there no WHOIS result for some country domains?',
    a: 'Country-code domains such as .de, .io and .co are run by national registries, and each one sets its own rules. ICANN’s RDAP requirement covers generic domains such as .com and .org, not country-code domains. On 1 December 2026, the IANA list of RDAP servers had no entry for .de, .io, .co, .eu, .it, .es, .ch, .jp, .cn, .us or .me. For those, use the lookup on the registry’s own website. The tool shows that website when it knows it.',
  },
  {
    q: 'How do I find out when a domain expires?',
    a: 'Run a WHOIS lookup and read the expiration date. The tool also shows how many days are left. An owner can renew at any time, so the date can move. ICANN describes what happens after a domain is deleted: a 30-day redemption period when the owner can still restore it, then a pending delete status for about five days. After that, anyone can register the name.',
  },
  {
    q: 'What is RDAP?',
    a: 'RDAP stands for Registration Data Access Protocol. It is the standard that replaced WHOIS for generic domains. It sends lookups over HTTPS and returns the data as JSON, in the same layout from every registry. The IETF defines it in RFC 9082 and RFC 9083. Since 28 January 2025, ICANN treats RDAP as the definitive source for generic domain registration data.',
  },
  {
    q: 'Can I see the domain owner’s email address?',
    a: 'Usually not. Under ICANN’s Registration Data Policy, a registrar that redacts the email address must publish a web form or a relay email address instead. You can write to the owner through it without seeing their address. If you have a legal reason to see the real data, you can ask the registrar. For generic domains, ICANN’s Registration Data Request Service sends such requests to participating registrars.',
  },
  {
    q: 'Does a WHOIS lookup show who hosts a website?',
    a: 'No. The registrar is the company the domain was registered through. The name servers show who runs the domain’s DNS. The website and the email can be hosted by other companies. To see where a domain receives email, look up its MX records.',
  },
  {
    q: 'If the lookup finds no record, can I register the domain?',
    a: 'Often, but not always. A missing record usually means nobody holds the name. Some registries do not publish reserved or blocked names, so they also return no record. A registrar’s search page tells you for certain whether the name is available.',
  },
]

/** Fields in an RDAP domain record. Examples from example.com, looked up on 1 December 2026. */
const FIELDS = [
  {
    field: 'Domain name',
    meaning: 'The name you looked up, as the registry stores it.',
    example: 'example.com',
  },
  {
    field: 'Registrar',
    meaning: 'The company the domain was registered through. ICANN-accredited registrars have a numeric IANA ID.',
    example: 'RESERVED-Internet Assigned Numbers Authority, IANA ID 376',
  },
  {
    field: 'Registration date',
    meaning: 'The date the domain was first registered. The tool turns it into the domain age.',
    example: '14 August 1995',
  },
  {
    field: 'Expiration date',
    meaning: 'The date the paid registration period ends, unless the owner renews.',
    example: '13 August 2027',
  },
  {
    field: 'Last changed',
    meaning: 'The date the registry record was last updated, for example after a renewal or a name server change.',
    example: '14 August 2026',
  },
  {
    field: 'Status',
    meaning: 'EPP status codes. They show locks and pending actions, such as a transfer lock or a pending deletion.',
    example: 'clientDeleteProhibited, clientTransferProhibited, clientUpdateProhibited',
  },
  {
    field: 'Name servers',
    meaning: 'The DNS servers that answer for the domain. They show which DNS provider the owner uses.',
    example: 'elliott.ns.cloudflare.com, hera.ns.cloudflare.com',
  },
  {
    field: 'DNSSEC',
    meaning: 'Whether the domain’s DNS answers are signed, so resolvers can detect forged answers.',
    example: 'Signed',
  },
  {
    field: 'Registrant',
    meaning: 'The person or organization that holds the domain. Usually redacted for privacy.',
    example: 'Not in the registry response',
  },
  {
    field: 'Admin and tech contacts',
    meaning: 'The people who manage the domain and its technical setup. Usually redacted, or replaced by a contact form.',
    example: 'Not in the registry response',
  },
  {
    field: 'Registrar abuse contact',
    meaning: 'An email address or phone number for reporting spam, phishing or malware linked to the domain.',
    example: 'Empty for this domain',
  },
]

const STATUS_ROWS: { code: string; setBy: string }[] = [
  { code: 'ok', setBy: 'Registry' },
  { code: 'clientTransferProhibited', setBy: 'Registrar' },
  { code: 'clientDeleteProhibited', setBy: 'Registrar' },
  { code: 'clientUpdateProhibited', setBy: 'Registrar' },
  { code: 'clientRenewProhibited', setBy: 'Registrar' },
  { code: 'clientHold', setBy: 'Registrar' },
  { code: 'serverTransferProhibited', setBy: 'Registry' },
  { code: 'serverDeleteProhibited', setBy: 'Registry' },
  { code: 'serverUpdateProhibited', setBy: 'Registry' },
  { code: 'serverRenewProhibited', setBy: 'Registry' },
  { code: 'serverHold', setBy: 'Registry' },
  { code: 'inactive', setBy: 'Registry' },
  { code: 'addPeriod', setBy: 'Registry' },
  { code: 'autoRenewPeriod', setBy: 'Registry' },
  { code: 'pendingTransfer', setBy: 'Registry' },
  { code: 'redemptionPeriod', setBy: 'Registry' },
  { code: 'pendingRestore', setBy: 'Registry' },
  { code: 'pendingDelete', setBy: 'Registry' },
]

export default function WhoisLookupPage() {
  const jsonLds = [
    breadcrumbLd('WHOIS Lookup', PATH),
    faqPageLd(FAQS),
    toolWebApplicationLd({
      name: 'Free WHOIS Lookup',
      url: CANONICAL,
      description:
        'Free WHOIS domain lookup over RDAP. Shows the registrar, registration and expiry dates, domain age, EPP status codes, name servers, DNSSEC and published contacts.',
      featureList: [
        'Looks up a domain, a URL or the domain of an email address',
        'Queries the registry RDAP server from the browser, with no Giggal.ai server in between',
        'Shows domain age and the number of days until expiry',
        'Explains each EPP status code in plain English',
        'Follows the registrar RDAP link for thin registries such as .com',
        'Shows the raw RDAP JSON response',
      ],
    }),
  ]

  const sectionTitle = 'text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight'
  const subTitle = 'text-lg md:text-xl font-bold text-slate-900 tracking-tight'
  const proseP = 'text-slate-600 leading-relaxed text-sm md:text-base font-medium'
  const listCls = 'pl-5 space-y-2 text-slate-600 text-sm md:text-base font-medium'
  const code = 'font-mono text-[0.9em] font-semibold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded'
  const linkCls = 'text-indigo-600 font-bold hover:underline'
  const extRel = 'nofollow noopener noreferrer'
  const thCls = 'py-2.5 px-4'

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
      {jsonLds.map((ld, i) => (
        <JsonLd key={i} data={ld} />
      ))}

      <div className="absolute top-0 left-1/4 w-[840px] h-[840px] -translate-x-[120px] -translate-y-[120px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_60%)] -z-10 pointer-events-none" />

      <Navbar />

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-8 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-slate-900">
          Free WHOIS Lookup
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
          Look up any domain for free. See its registrar, when it was registered and when it expires. You also get its status codes, name servers and DNSSEC setting, straight from the registry.
        </p>
      </section>

      {/* THE TOOL */}
      <section className="cv-section max-w-5xl mx-auto px-6 pb-16">
        <WhoisLookupTool />
      </section>

      {/* HOW TO USE */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-4">
        <h2 className={sectionTitle}>How to use this free WHOIS lookup</h2>
        <ol className={`list-decimal ${listCls}`}>
          <li>Type a domain such as <span className={code}>example.com</span>. You can also paste a website address or an email address. For an email address, the tool looks up the part after the @ sign.</li>
          <li>Click <strong>Look up</strong>. Your browser asks the registry for that domain ending. A registry is the organization that runs an ending such as .com or .uk.</li>
          <li>Read the registrar, the dates and the status codes. Each status code has a one-line explanation.</li>
          <li>Open <strong>Raw RDAP response</strong> to see the full record the registry sent.</li>
        </ol>
        <p className={proseP}>
          If you type a subdomain such as <span className={code}>mail.example.com</span>, the registry has no record for it. The tool then looks up the registered domain, <span className={code}>example.com</span>.
        </p>
      </section>

      {/* WHAT IT SHOWS (table) */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-6">
        <div className="space-y-3">
          <h2 className={sectionTitle}>What a WHOIS domain lookup shows</h2>
          <p className={proseP}>
            A WHOIS lookup returns the registration record for a domain. The table explains each field. The example column shows the record for example.com on 1 December 2026.
          </p>
        </div>
        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                <tr>
                  <th className={thCls}>Field</th>
                  <th className={thCls}>What it means</th>
                  <th className={thCls}>Example: example.com</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white font-medium">
                {FIELDS.map((f) => (
                  <tr key={f.field} className="align-top">
                    <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">{f.field}</td>
                    <td className="py-3 px-4 text-slate-600 min-w-[16rem]">{f.meaning}</td>
                    <td className="py-3 px-4 font-mono text-xs text-indigo-700 break-words min-w-[12rem]">{f.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WHOIS VS RDAP */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-4">
        <h2 className={sectionTitle}>WHOIS vs RDAP: what changed in 2025</h2>
        <p className={proseP}>
          WHOIS is an old protocol for asking who holds a domain. It is described in{' '}
          <a href="https://www.rfc-editor.org/rfc/rfc3912" target="_blank" rel={extRel} className={linkCls}>RFC 3912</a>. A WHOIS server answers in plain text. Each registry chose its own layout, so the output was hard for software to read.
        </p>
        <p className={proseP}>
          RDAP, the Registration Data Access Protocol, replaces it. RDAP sends lookups over HTTPS and returns JSON, a structured data format. Every registry uses the same field names. The query format is in{' '}
          <a href="https://www.rfc-editor.org/rfc/rfc9082" target="_blank" rel={extRel} className={linkCls}>RFC 9082</a>, and the response format is in RFC 9083. RDAP also supports non-Latin domain names and different access levels for different users.
        </p>
        <p className={proseP}>
          ICANN, the body that oversees generic domains such as .com and .org, made the switch official.{' '}
          <a href="https://www.icann.org/en/announcements/details/icann-update-launching-rdap-sunsetting-whois-27-01-2025-en" target="_blank" rel={extRel} className={linkCls}>ICANN&apos;s announcement</a>{' '}
          says that from 28 January 2025, RDAP is the definitive source for generic domain registration data, in place of WHOIS. ICANN&apos;s RDAP page adds that registries and registrars of generic domains no longer have to run WHOIS services, except for .com, .name and .post.
        </p>
        <p className={proseP}>
          Country-code domains, such as .de or .uk, follow their national registry&apos;s rules. Some run RDAP and some do not. IANA publishes the list of registries with an RDAP server, defined in RFC 9224. This tool sends each lookup to rdap.org, which uses that list to forward it to the right registry.
        </p>
        <p className={proseP}>
          People still say &quot;WHOIS lookup&quot; for any domain ownership search. This tool uses RDAP, so the data is the same registration data in a cleaner format.
        </p>
      </section>

      {/* PRIVACY AND CONTACT */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-8">
        <div className="space-y-4">
          <h2 className={sectionTitle}>Why WHOIS hides the domain owner</h2>
          <p className={proseP}>
            Public WHOIS used to show the owner&apos;s name, postal address, phone number and email address. That changed when the EU General Data Protection Regulation (GDPR) started to apply on 25 May 2018.
          </p>
          <p className={proseP}>
            ICANN adopted a Temporary Specification for gTLD Registration Data on 17 May 2018 to bring its rules in line with GDPR. Since 21 August 2025, its{' '}
            <a href="https://www.icann.org/en/contracted-parties/consensus-policies/registration-data-policy" target="_blank" rel={extRel} className={linkCls}>Registration Data Policy</a>{' '}
            sets the rules. Where redaction applies, the policy requires these fields to be hidden:
          </p>
          <ul className={`list-disc ${listCls}`}>
            <li>the registrant&apos;s name, street, postal code, phone and fax</li>
            <li>the tech contact&apos;s name and phone</li>
            <li>the registrant and tech email addresses, in the registry&apos;s data</li>
          </ul>
          <p className={proseP}>
            The registrant&apos;s organization and city may also be redacted. Many owners add a privacy or proxy service on top. The record then shows the service&apos;s name and address in place of the owner&apos;s.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className={subTitle}>How to contact a domain owner</h3>
          <p className={proseP}>A hidden owner can still be reached. These are the legitimate routes, from the quickest to the most formal.</p>
          <ol className={`list-decimal ${listCls}`}>
            <li>Use the contact link in the record. When a registrar redacts the email address, the policy requires it to publish a web form or a relay email address instead. This tool shows that link on each contact.</li>
            <li>Use the contact page on the domain&apos;s website, if it has one.</li>
            <li>Report abuse to the registrar. Spam, phishing and malware reports go to the registrar abuse contact shown in the result.</li>
            <li>
              Ask for the real data. If you have a legitimate interest, such as law enforcement, security research or a trademark claim, ICANN runs the{' '}
              <a href="https://www.icann.org/rdrs-en" target="_blank" rel={extRel} className={linkCls}>Registration Data Request Service (RDRS)</a>. It sends your request to participating registrars. You need an ICANN account. It covers generic domains only, and the registrar decides whether to disclose anything.
            </li>
            <li>For a country-code domain, contact that domain&apos;s registry. Each one has its own process.</li>
          </ol>
        </div>
      </section>

      {/* STATUS CODES (table) */}
      <section className="cv-section max-w-6xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-6">
        <div className="space-y-3">
          <h2 className={sectionTitle}>Domain status codes in a WHOIS lookup</h2>
          <p className={proseP}>
            Status codes come from EPP, the protocol registrars use to manage domains at the registry. Codes that start with &quot;client&quot; are set by the registrar. Codes that start with &quot;server&quot; are set by the registry. RDAP writes them as words, such as &quot;client transfer prohibited&quot;, under the mapping in RFC 8056. The explanations below follow{' '}
            <a href="https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en" target="_blank" rel={extRel} className={linkCls}>ICANN&apos;s EPP status codes page</a>.
          </p>
          <p className={proseP}>
            Three &quot;prohibited&quot; codes on a domain is normal. They are locks that stop someone from moving or deleting the domain without the owner&apos;s approval.
          </p>
        </div>
        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase tracking-wider text-[11px] font-bold">
                <tr>
                  <th className={thCls}>Status code</th>
                  <th className={`${thCls} whitespace-nowrap`}>Set by</th>
                  <th className={thCls}>What it means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white font-medium">
                {STATUS_ROWS.map((s) => (
                  <tr key={s.code} className="align-top">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">{s.code}</td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{s.setBy}</td>
                    <td className="py-3 px-4 text-slate-600 min-w-[16rem]">{EPP_STATUS_EXPLANATIONS[s.code]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* EMAIL */}
      <section className="cv-section max-w-3xl mx-auto px-6 pt-12 pb-16 border-t border-slate-200 space-y-4">
        <h2 className={sectionTitle}>Why WHOIS data matters for email</h2>
        <p className={proseP}>
          Some phishing emails come from a domain that looks like a real one, such as a brand name with one letter changed. A WHOIS lookup shows when the sender&apos;s domain was registered. A domain that is only days old has no history, so an urgent request from it is a warning sign.
        </p>
        <p className={proseP}>To check a sender&apos;s domain age:</p>
        <ol className={`list-decimal ${listCls}`}>
          <li>Find the real sending domain. The name shown in your inbox can be fake. Paste the message headers into the <Link href="/email-header-analyzer" className={linkCls}>email header analyzer</Link> and read the domains in the From and Return-Path lines.</li>
          <li>Look up that domain above and read the registration date and domain age.</li>
          <li>Compare it with the company the email claims to come from. A bank or a large supplier does not usually write from a domain registered last week.</li>
        </ol>
        <p className={proseP}>
          The status codes help too. <span className={code}>clientHold</span> or <span className={code}>serverHold</span> means the domain is out of DNS, so it cannot receive replies. <span className={code}>redemptionPeriod</span> or <span className={code}>pendingDelete</span> means the domain is about to be deleted.
        </p>
        <p className={proseP}>
          Check the addresses too. A domain can be old and real while the address on it no longer exists. Giggal.ai&apos;s free <Link href="/email-checker" className={linkCls}>email checker</Link> tests one address at a time without sending an email.
        </p>
        <p className="text-xs text-slate-500 leading-relaxed pt-2">
          Sources: ICANN (RDAP announcement, Registration Data Policy, RDRS and EPP status codes pages), IANA (RDAP bootstrap file and Root Zone Database), and IETF RFC 3912, 8056, 9082, 9083 and 9224.
        </p>
      </section>

      {/* FAQ */}
      <section className="cv-section max-w-3xl mx-auto px-6 py-16 border-t border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h2 className={sectionTitle}>WHOIS lookup questions</h2>
        </div>
        <FaqAccordion items={FAQS} />
      </section>

      <AltCtaBand
        headline="Check the email addresses on a domain before you send"
        supporting="1,000 free credits with no card. After that, $9.90 per 10,000 emails, and credits never expire."
        buttonText="Start verifying for free"
      />

      <Footer />
    </main>
  )
}
