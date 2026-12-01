'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Globe,
  Search,
  Loader2,
  XCircle,
  CalendarDays,
  CalendarClock,
  Clock,
  Building2,
  ShieldCheck,
  ShieldOff,
  Server,
  Lock,
  User,
  ChevronDown,
  ExternalLink,
  Info,
  ArrowRight,
  Copy,
  Check,
  EyeOff,
  FileJson,
} from 'lucide-react'
import {
  lookupWhois,
  domainAge,
  daysUntil,
  formatDate,
  type WhoisOutcome,
  type WhoisContact,
} from '@/lib/tools/whoisLookupCore'

const SAMPLES = ['example.com', 'google.com', 'bbc.co.uk']

const ROLE_LABELS: Record<string, string> = {
  registrant: 'Registrant (owner)',
  administrative: 'Admin contact',
  technical: 'Tech contact',
  billing: 'Billing contact',
}

function roleLabel(roles: string[]): string {
  return roles.map((r) => ROLE_LABELS[r] ?? r).join(', ')
}

function plural(n: number, word: string): string {
  return `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`
}

export default function WhoisLookupTool() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [outcome, setOutcome] = useState<WhoisOutcome | null>(null)
  const [copied, setCopied] = useState(false)

  const run = async (value?: string) => {
    const q = (value ?? input).trim()
    if (!q || loading) return
    setLoading(true)
    setOutcome(null)
    setCopied(false)
    try {
      setOutcome(await lookupWhois(q))
    } catch {
      setOutcome({ kind: 'error', query: q, domain: q, message: 'The lookup failed. Check your connection and try again.' })
    } finally {
      setLoading(false)
    }
  }

  const copyRaw = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard not available. The JSON stays selectable.
    }
  }

  return (
    <div className="w-full space-y-6">
      {/* Input card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="pb-5 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Globe className="w-5 h-5 text-indigo-600" />
            WHOIS domain lookup
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Enter a domain, a website address or an email address. The lookup runs in your browser and asks the domain&apos;s registry over RDAP.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            run()
          }}
          className="mt-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="whois-input" className="sr-only">
              Domain name
            </label>
            <input
              id="whois-input"
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="example.com"
              className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="py-3 px-6 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Looking up...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Look up
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Try:</span>
            {SAMPLES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setInput(d)
                  run(d)
                }}
                className="px-2.5 py-1 text-xs font-semibold font-mono rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              >
                {d}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Your lookup is not sent to Giggal.ai and is not stored. It goes from your browser to rdap.org, which forwards it to the registry for that domain ending.
          </p>
        </form>
      </div>

      {outcome && <OutcomeView outcome={outcome} copied={copied} onCopy={copyRaw} />}
    </div>
  )
}

function OutcomeView({
  outcome,
  copied,
  onCopy,
}: {
  outcome: WhoisOutcome
  copied: boolean
  onCopy: (text: string) => void
}) {
  if (outcome.kind === 'error') {
    return (
      <div role="alert" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2">
        <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
        <span>{outcome.message}</span>
      </div>
    )
  }

  if (outcome.kind === 'not-found') {
    return (
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-5 h-5 text-slate-500" />
          No record found for <span className="font-mono">{outcome.domain}</span>
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          No record found. The domain may be available or the registry may not publish it.
        </p>
      </div>
    )
  }

  if (outcome.kind === 'no-rdap') {
    return (
      <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-5 h-5 text-amber-600" />
          The .{outcome.tld} registry does not offer RDAP
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed">
          The IANA list of RDAP servers has no entry for .{outcome.tld} domains, so this tool cannot look up{' '}
          <span className="font-mono font-semibold">{outcome.domain}</span> from your browser.
          {outcome.registry
            ? ' The registry runs its own lookup service on its website.'
            : ' IANA lists the registry and its website on the page below.'}
        </p>
        <ul className="text-sm text-slate-700 space-y-1.5">
          {outcome.registry && (
            <>
              <li>
                Registry website:{' '}
                <a href={outcome.registry.website} target="_blank" rel="nofollow noopener noreferrer" className="text-indigo-600 font-semibold hover:underline break-all">
                  {outcome.registry.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
              </li>
              <li>
                Registry WHOIS server: <span className="font-mono">{outcome.registry.whoisServer}</span>
              </li>
            </>
          )}
          <li>
            IANA record for .{outcome.tld}:{' '}
            <a href={outcome.ianaUrl} target="_blank" rel="nofollow noopener noreferrer" className="text-indigo-600 font-semibold hover:underline break-all">
              iana.org/domains/root/db/{outcome.tld}.html
            </a>
          </li>
        </ul>
      </div>
    )
  }

  const r = outcome.record
  const age = domainAge(r.registered)
  const left = daysUntil(r.expires)
  const hiddenContacts = r.contacts.filter((c) => c.redacted).length
  const rawText = JSON.stringify(
    outcome.raw.registrar ? { registry: outcome.raw.registry, registrar: outcome.raw.registrar } : outcome.raw.registry,
    null,
    2,
  )
  const lockedCount = r.statuses.filter((s) => /Prohibited$/.test(s.code ?? '')).length

  return (
    <div className="space-y-6" aria-live="polite">
      {outcome.domain !== outcome.query && (
        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            The registry has no record for <span className="font-mono font-semibold">{outcome.query}</span>. It is a subdomain, so this is the record for the registered domain{' '}
            <span className="font-mono font-semibold">{outcome.domain}</span>.
          </span>
        </div>
      )}

      {/* Headline */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <span className="text-xs font-medium text-slate-500">Domain</span>
        <h3 className="text-2xl md:text-3xl font-black text-slate-900 font-mono break-all">{r.unicodeName && r.unicodeName !== r.domain ? r.unicodeName : r.domain}</h3>
        {r.unicodeName && r.unicodeName !== r.domain && <p className="text-xs text-slate-500 font-mono mt-1">ASCII form: {r.domain}</p>}
        <p className="text-xs text-slate-500 mt-2">
          Source: registry RDAP server at <span className="font-mono">{hostOf(outcome.registryUrl)}</span>
          {outcome.registrarStatus === 'merged' && r.registrarRdapUrl && (
            <>
              {' '}and registrar RDAP server at <span className="font-mono">{hostOf(r.registrarRdapUrl)}</span>
            </>
          )}
          .
        </p>
      </div>

      {/* Key facts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Fact icon={<Building2 className="w-4 h-4 text-indigo-600" />} label="Registrar">
          <div className="text-base font-bold text-slate-900 break-words">{r.registrar.name ?? 'Not published'}</div>
          {r.registrar.ianaId && <p className="text-[11px] text-slate-500 mt-0.5">IANA ID {r.registrar.ianaId}</p>}
        </Fact>
        <Fact icon={<CalendarDays className="w-4 h-4 text-indigo-600" />} label="Registered on">
          <div className="text-base font-bold text-slate-900">{formatDate(r.registered) ?? 'Not published'}</div>
          {age && (
            <p className="text-[11px] text-slate-500 mt-0.5">
              Domain age: {age.years > 0 ? `${plural(age.years, 'year')}, ` : ''}
              {plural(age.days, 'day')}
            </p>
          )}
        </Fact>
        <Fact icon={<CalendarClock className="w-4 h-4 text-indigo-600" />} label="Expires on">
          <div className="text-base font-bold text-slate-900">{formatDate(r.expires) ?? 'Not published'}</div>
          {left !== null && (
            <p className={`text-[11px] mt-0.5 ${left < 0 ? 'text-rose-600 font-semibold' : left <= 30 ? 'text-amber-600 font-semibold' : 'text-slate-500'}`}>
              {left < 0 ? `Expired ${plural(-left, 'day')} ago` : `${plural(left, 'day')} until expiry`}
            </p>
          )}
        </Fact>
        <Fact icon={<Clock className="w-4 h-4 text-indigo-600" />} label="Last changed">
          <div className="text-base font-bold text-slate-900">{formatDate(r.lastChanged) ?? 'Not published'}</div>
          {r.lastTransferred && <p className="text-[11px] text-slate-500 mt-0.5">Last transfer: {formatDate(r.lastTransferred)}</p>}
        </Fact>
      </div>

      {age && age.totalDays < 30 && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            This domain was registered {plural(age.totalDays, 'day')} ago. Be careful with email from a domain this new, especially if it asks for a payment or a login.
          </span>
        </div>
      )}

      {/* Status */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-indigo-600" />
            Domain status ({r.statuses.length})
          </h3>
          {lockedCount > 0 && <span className="text-[11px] text-slate-500">{plural(lockedCount, 'lock')} set</span>}
        </div>
        {r.statuses.length ? (
          <ul className="divide-y divide-slate-100">
            {r.statuses.map((s) => (
              <li key={s.raw} className="px-4 py-3 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                <span className="font-mono text-xs font-semibold text-indigo-700 sm:w-64 shrink-0 break-all">{s.code ?? s.raw}</span>
                <span className="text-xs text-slate-600 leading-relaxed">
                  {s.explanation ?? 'This code is not on ICANN’s list of common status codes. Check with the registry.'}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-4 text-xs text-slate-500">The registry did not publish any status values.</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name servers */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-600" />
            Name servers ({r.nameservers.length})
          </h3>
          {r.nameservers.length ? (
            <ul className="space-y-1">
              {r.nameservers.map((ns) => (
                <li key={ns} className="font-mono text-xs text-slate-800 break-all">
                  {ns}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">No name servers are set, so the domain does not work in DNS.</p>
          )}
        </div>

        {/* DNSSEC */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            {r.dnssec ? <ShieldCheck className="w-4 h-4 text-emerald-600" /> : <ShieldOff className="w-4 h-4 text-slate-500" />}
            DNSSEC
          </h3>
          <p className="text-sm font-bold text-slate-900">
            {r.dnssec === true ? 'Signed' : r.dnssec === false ? 'Not signed' : 'Not stated by the registry'}
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            {r.dnssec === true
              ? 'The registry holds a DNSSEC key record for this domain. Resolvers can check that its DNS answers were not altered.'
              : r.dnssec === false
                ? 'The registry holds no DNSSEC key record for this domain. Its DNS answers are not signed.'
                : 'The registry response does not include DNSSEC information.'}
          </p>
        </div>
      </div>

      {/* Registrar contact */}
      {(r.registrar.abuseEmail || r.registrar.abusePhone || r.registrar.url) && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-600" />
            Registrar contact
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-x-4 gap-y-1 text-xs">
            {r.registrar.url && (
              <>
                <dt className="text-slate-500">Website or contact page</dt>
                <dd className="font-mono text-slate-800 break-all">{r.registrar.url}</dd>
              </>
            )}
            {r.registrar.abuseEmail && (
              <>
                <dt className="text-slate-500">Abuse email</dt>
                <dd className="font-mono text-slate-800 break-all">{r.registrar.abuseEmail}</dd>
              </>
            )}
            {r.registrar.abusePhone && (
              <>
                <dt className="text-slate-500">Abuse phone</dt>
                <dd className="font-mono text-slate-800 break-all">{r.registrar.abusePhone}</dd>
              </>
            )}
          </dl>
          <p className="text-[11px] text-slate-500">Use the abuse contact to report spam, phishing or malware sent from or hosted on this domain.</p>
        </div>
      )}

      {/* Contacts */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <User className="w-4 h-4 text-indigo-600" />
          Registrant, admin and tech contacts
        </h3>
        {r.contacts.length === 0 ? (
          <p className="text-xs text-slate-600 leading-relaxed">
            {outcome.registrarStatus === 'failed'
              ? 'The registry does not hold contact data for this domain, and the registrar’s RDAP server did not answer from your browser. Contact details are usually hidden for privacy anyway.'
              : 'The registry published no contact data for this domain. Owner details are usually withheld for privacy under GDPR and ICANN’s Registration Data Policy.'}
          </p>
        ) : (
          <>
            {hiddenContacts > 0 && (
              <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                <EyeOff className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-500" />
                <span>
                  Some contact fields are redacted or replaced by a privacy service. This is normal. Registrars hide personal data under GDPR and ICANN&apos;s Registration Data Policy.
                </span>
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {r.contacts.map((c, i) => (
                <ContactCard key={i} contact={c} />
              ))}
            </div>
          </>
        )}
        {r.redactedFields.length > 0 && (
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Fields the response marks as redacted: {r.redactedFields.join(', ')}.
          </p>
        )}
      </div>

      {/* Raw */}
      <details className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <summary className="cursor-pointer list-none p-4 flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
          <span className="flex items-center gap-2">
            <FileJson className="w-4 h-4 text-indigo-600" />
            Raw RDAP response
          </span>
          <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180" />
        </summary>
        <div className="border-t border-slate-200 p-4 space-y-2">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onCopy(rawText)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
          <pre className="max-h-96 overflow-auto p-3.5 rounded-xl bg-slate-50 border border-slate-100 font-mono text-[11px] leading-relaxed text-slate-800 whitespace-pre">
            {rawText}
          </pre>
        </div>
      </details>

      {/* Next steps */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-2">
        <h3 className="text-sm font-bold text-slate-900">Check how this domain handles email</h3>
        <ul className="text-xs text-slate-600 space-y-1.5">
          <li className="flex items-start gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-indigo-600" />
            <span>
              See which servers receive its mail with the <Link href="/mx-lookup" className="text-indigo-600 font-semibold hover:underline">MX lookup</Link>.
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-indigo-600" />
            <span>
              See which servers may send mail for it with the <Link href="/spf-checker" className="text-indigo-600 font-semibold hover:underline">SPF checker</Link>.
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-indigo-600" />
            <span>
              See what receivers should do with fake mail from it with the <Link href="/dmarc-checker" className="text-indigo-600 font-semibold hover:underline">DMARC checker</Link>.
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}

function Fact({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
      <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
        {icon}
        {label}
      </span>
      <div className="mt-1">{children}</div>
    </div>
  )
}

function ContactCard({ contact: c }: { contact: WhoisContact }) {
  const rows: [string, string | null][] = [
    ['Name', c.name],
    ['Organization', c.organization],
    ['Email', c.email],
    ['Phone', c.phone],
    ['Address', c.address],
    ['Country', c.country],
  ]
  const shown = rows.filter(([, v]) => v)
  return (
    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-bold text-slate-900">{roleLabel(c.roles)}</span>
        {c.redacted && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600 bg-slate-200/70 px-2 py-0.5 rounded">
            <EyeOff className="w-3 h-3" />
            Hidden for privacy
          </span>
        )}
      </div>
      {shown.length ? (
        <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1 text-xs">
          {shown.map(([k, v]) => (
            <React.Fragment key={k}>
              <dt className="text-slate-500">{k}</dt>
              <dd className="font-mono text-slate-800 break-all">{v}</dd>
            </React.Fragment>
          ))}
        </dl>
      ) : (
        <p className="text-xs text-slate-500">No fields published.</p>
      )}
      {c.contactUrl && /^https?:\/\//i.test(c.contactUrl) && (
        <a
          href={c.contactUrl}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
        >
          Contact form from the registrar
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  )
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}
