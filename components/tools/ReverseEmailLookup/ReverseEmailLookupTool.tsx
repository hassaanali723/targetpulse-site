'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Loader2,
  User,
  Globe,
  ShieldCheck,
  Building2,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
} from 'lucide-react'
import { lookupMx, type MxLookupResult } from '@/lib/tools/mxLookupCore'
import { checkSpf, type SpfCheckResult } from '@/lib/tools/spfCheckerCore'
import { checkDmarcDomain, type DmarcCheckOutcome } from '@/lib/tools/dmarcCheckerCore'
import { resolveDns, answersOfType } from '@/lib/tools/dnsOverHttps'
import { lookupWhois, domainAge, formatDate, type WhoisOutcome } from '@/lib/tools/whoisLookupCore'
import type { ReverseLookupApiResult } from '@/app/api/tools/reverse-lookup/route'

const SAMPLE_EMAILS = ['beau@automattic.com', 'support@github.com', 'press@cloudflare.com']

interface ReverseLookupReport {
  api: ReverseLookupApiResult
  mx: MxLookupResult | null
  spf: SpfCheckResult | null
  dmarc: DmarcCheckOutcome | null
  bimiRecord: string | null
  whois: WhoisOutcome | null
}

export default function ReverseEmailLookupTool() {
  const [emailInput, setEmailInput] = useState('beau@automattic.com')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [report, setReport] = useState<ReverseLookupReport | null>(null)

  const handleLookup = async (overrideEmail?: string) => {
    const email = (overrideEmail ?? emailInput).trim()
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address (for example, name@company.com).')
      return
    }

    const domain = email.slice(email.lastIndexOf('@') + 1).toLowerCase()
    setIsLoading(true)
    setErrorMsg(null)
    setReport(null)

    try {
      const apiPromise = fetch('/api/tools/reverse-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const [apiRes, mxRes, spfRes, dmarcRes, bimiRes, whoisRes] = await Promise.all([
        apiPromise,
        lookupMx(domain).catch(() => null),
        checkSpf(domain).catch(() => null),
        checkDmarcDomain(domain).catch(() => null),
        resolveDns(`default._bimi.${domain}`, 'TXT').catch(() => null),
        lookupWhois(domain).catch(() => null),
      ])

      const apiData = await apiRes.json()
      if (!apiRes.ok) {
        setErrorMsg(apiData.error || 'Unable to run reverse email lookup.')
        return
      }

      let bimiRecord: string | null = null
      if (bimiRes) {
        const txts = answersOfType(bimiRes, 'TXT')
          .map((a) => a.data.replace(/^"|"$/g, '').trim())
          .filter((t) => /^v\s*=\s*BIMI1/i.test(t))
        if (txts.length > 0) bimiRecord = txts[0]
      }

      setReport({
        api: apiData,
        mx: mxRes,
        spf: spfRes,
        dmarc: dmarcRes,
        bimiRecord,
        whois: whoisRes,
      })
    } catch {
      setErrorMsg('Network error while checking public DNS, RDAP, and Gravatar records.')
    } finally {
      setIsLoading(false)
    }
  }

  const foundWhois = report?.whois?.kind === 'found' ? report.whois : null
  const whoisAge = foundWhois ? domainAge(foundWhois.record.registered) : null
  const registrantContact =
    foundWhois?.record.contacts.find((c) => c.roles.includes('registrant')) ?? foundWhois?.record.contacts[0]

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 md:p-8 space-y-6">
      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 px-4 py-3 text-xs font-semibold text-slate-700 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <span>
          Checks live public DNS, mail host provider, domain RDAP ownership, BIMI brand marks, mailbox status, and public Gravatar profiles. Never fabricates private personal phone numbers or home addresses.
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLookup()}
            placeholder="Enter email address (e.g. name@company.com)"
            aria-label="Email address for reverse lookup"
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>
        <button
          type="button"
          onClick={() => handleLookup()}
          disabled={isLoading}
          className="px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-extrabold text-sm md:text-base transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Looking up...</span>
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              <span>Lookup Email</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
        <span>Try examples:</span>
        {SAMPLE_EMAILS.map((em) => (
          <button
            key={em}
            type="button"
            onClick={() => {
              setEmailInput(em)
              handleLookup(em)
            }}
            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition-colors cursor-pointer"
          >
            {em}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {report && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
          {/* Card 1: Mailbox & Classification */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Mailbox Intelligence</span>
            </p>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Address Classification</span>
                <span className="font-bold text-slate-900">{report.api.mailboxType}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Mail Host / Provider</span>
                <span className="font-bold text-slate-900">
                  {report.mx?.primaryProvider || report.api.providerName || 'Custom Domain Mail Server'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Disposable / Burner</span>
                <span className="font-bold text-slate-900">{report.api.isDisposable ? 'Yes (Blocked)' : 'No'}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Role-Based Account</span>
                <span className="font-bold text-slate-900">
                  {report.api.isRoleBased ? `Yes (${report.api.roleCategory.replace(/_/g, ' ')})` : 'No'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Mailbox Status</span>
                <span className="font-bold text-slate-900 inline-flex items-center gap-1">
                  {report.api.mailboxOutcome.status === 'deliverable' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                  )}
                  {report.api.mailboxOutcome.title}
                </span>
              </div>
            </div>
            {report.api.mailboxOutcome.limited && (
              <p className="text-xs text-amber-700 font-semibold pt-1">
                {report.api.mailboxOutcome.desc}{' '}
                <a
                  href="https://emailverifier.giggal.ai/sign-up"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-700 underline"
                >
                  Get 1,000 free credits
                </a>
              </p>
            )}
          </div>

          {/* Card 2: Public Gravatar Profile */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
              <User className="w-4 h-4" />
              <span>Public Gravatar Profile</span>
            </p>
            {report.api.gravatar.found ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  {report.api.gravatar.thumbnailUrl && (
                    <img
                      src={report.api.gravatar.thumbnailUrl}
                      alt={report.api.gravatar.displayName || 'Public Gravatar avatar'}
                      className="w-12 h-12 rounded-full border border-slate-200 object-cover bg-white"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 truncate">
                      {report.api.gravatar.displayName || report.api.gravatar.preferredUsername || 'Public Profile'}
                    </p>
                    {report.api.gravatar.currentLocation && (
                      <p className="text-xs text-slate-600">{report.api.gravatar.currentLocation}</p>
                    )}
                  </div>
                </div>
                {report.api.gravatar.aboutMe && (
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{report.api.gravatar.aboutMe}</p>
                )}
                {report.api.gravatar.verifiedUrls.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {report.api.gravatar.verifiedUrls.map((u) => (
                      <a
                        key={u.value}
                        href={u.value}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-indigo-600 hover:border-indigo-300"
                      >
                        <span>{u.title}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                No public Gravatar profile is published for this address (SHA-256 hash returned 404). Domain registration and mail authentication details still appear alongside.
              </p>
            )}
          </div>

          {/* Card 3: Domain Registration & WHOIS/RDAP */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              <span>Domain Ownership &amp; RDAP</span>
            </p>
            {foundWhois ? (
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 font-medium">Domain</span>
                  <span className="font-bold text-slate-900 font-mono">{foundWhois.domain}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 font-medium">Registrar</span>
                  <span className="font-bold text-slate-900">{foundWhois.record.registrar.name || 'Not disclosed'}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 font-medium">Registered</span>
                  <span className="font-bold text-slate-900">
                    {formatDate(foundWhois.record.registered) || 'Unknown'}
                    {whoisAge ? ` (${whoisAge.years}y)` : ''}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 font-medium">Registrant Org</span>
                  <span className="font-bold text-slate-900">
                    {registrantContact?.organization ||
                      registrantContact?.name ||
                      (registrantContact?.redacted ? 'Redacted for Privacy' : 'Not listed')}
                  </span>
                </div>
                <Link
                  href={`/whois-lookup?domain=${encodeURIComponent(foundWhois.domain)}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline pt-1"
                >
                  <span>View full RDAP WHOIS report</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-600">
                RDAP registration details were unavailable or unsupported by this TLD registry.
              </p>
            )}
          </div>

          {/* Card 4: Domain Security & BIMI Posture */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              <span>Domain Security &amp; Brand Trust</span>
            </p>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Primary MX Host</span>
                <span className="font-bold text-slate-900 font-mono text-xs">{report.mx?.hosts[0]?.exchange || 'None'}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">DMARC Policy</span>
                <span className="font-bold text-slate-900">
                  {report.dmarc?.validation.isValid ? `p=${report.dmarc.validation.policy}` : 'Not published'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">SPF Record</span>
                <span className="font-bold text-slate-900">
                  {report.spf?.record ? `${report.spf.totalLookups}/10 lookups` : 'Not published'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-medium">BIMI Brand Record</span>
                <span className="font-bold text-slate-900">{report.bimiRecord ? 'Published' : 'None'}</span>
              </div>
              <Link
                href="/email-deliverability-test"
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline pt-1"
              >
                <span>Run full deliverability audit for {report.api.domain}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
