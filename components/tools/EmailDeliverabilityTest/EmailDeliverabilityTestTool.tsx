'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  Mail,
  ArrowRight,
  Server,
} from 'lucide-react'
import { lookupMx, type MxLookupResult } from '@/lib/tools/mxLookupCore'
import { checkSpf, LOOKUP_LIMIT, type SpfCheckResult } from '@/lib/tools/spfCheckerCore'
import { checkDmarcDomain, type DmarcCheckOutcome } from '@/lib/tools/dmarcCheckerCore'
import { checkDkimSelector, type DkimCheckOutcome } from '@/lib/tools/dkimCheckerCore'
import { resolveDns, answersOfType } from '@/lib/tools/dnsOverHttps'
import type { DomainBlacklistAnalysis } from '@/lib/tools/domainBlacklistPure'

const SAMPLE_DOMAINS = ['google.com', 'github.com', 'stripe.com']
const COMMON_DKIM_SELECTORS = ['google', 'selector1', 'selector2', 'k1', 's1', 's2', 'default', 'dkim']

interface AuditReport {
  domain: string
  score: number
  gradeLabel: 'Excellent' | 'Needs Attention' | 'At Risk'
  mx: MxLookupResult | null
  spf: SpfCheckResult | null
  dmarc: DmarcCheckOutcome | null
  dkimMatches: DkimCheckOutcome[]
  bimiRecord: string | null
  blacklist: DomainBlacklistAnalysis | null
  actionItems: { severity: 'pass' | 'warn' | 'fail'; area: string; message: string; toolHref: string; toolLabel: string }[]
}

function cleanTargetDomain(raw: string): string {
  let clean = raw.trim().toLowerCase()
  if (clean.includes('@')) clean = clean.slice(clean.lastIndexOf('@') + 1)
  clean = clean.replace(/^(https?:\/\/)?(www\.)?/i, '').split('/')[0].split('?')[0].split(':')[0]
  return clean.replace(/\.$/, '')
}

export default function EmailDeliverabilityTestTool() {
  const [targetInput, setTargetInput] = useState('google.com')
  const [customSelector, setCustomSelector] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [report, setReport] = useState<AuditReport | null>(null)

  const runTest = async (overrideDomain?: string) => {
    const domain = cleanTargetDomain(overrideDomain ?? targetInput)
    if (!domain || !domain.includes('.')) {
      setErrorMsg('Please enter a valid domain name or email address (for example, company.com).')
      return
    }

    setIsLoading(true)
    setErrorMsg(null)
    setReport(null)

    try {
      const selectorsToCheck = customSelector.trim()
        ? [customSelector.trim().toLowerCase()]
        : COMMON_DKIM_SELECTORS

      const [mxRes, spfRes, dmarcRes, dkimResults, bimiRes, blRes] = await Promise.all([
        lookupMx(domain).catch(() => null),
        checkSpf(domain).catch(() => null),
        checkDmarcDomain(domain).catch(() => null),
        Promise.allSettled(selectorsToCheck.map((sel) => checkDkimSelector(sel, domain))),
        resolveDns(`default._bimi.${domain}`, 'TXT').catch(() => null),
        fetch('/api/tools/domain-blacklist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ domain }),
        })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
      ])

      const dkimMatches: DkimCheckOutcome[] = []
      for (const settled of dkimResults) {
        if (settled.status === 'fulfilled' && settled.value.validation.isValid) {
          dkimMatches.push(settled.value)
        }
      }

      let bimiRecord: string | null = null
      if (bimiRes) {
        const txts = answersOfType(bimiRes, 'TXT')
          .map((a) => a.data.replace(/^"|"$/g, '').trim())
          .filter((t) => /^v=BIMI1/i.test(t))
        if (txts.length > 0) bimiRecord = txts[0]
      }

      const blacklist: DomainBlacklistAnalysis | null = blRes

      // Deterministic 100-point scoring based solely on live DNS & DNSBL answers
      let score = 0
      const actionItems: AuditReport['actionItems'] = []

      // 1. MX Infrastructure (20 pts)
      if (mxRes && (mxRes.outcome === 'ok' || mxRes.outcome === 'ok-with-issues') && mxRes.hosts.length > 0) {
        score += mxRes.hosts.length >= 2 ? 20 : 16
        actionItems.push({
          severity: mxRes.issues.length > 0 ? 'warn' : 'pass',
          area: 'MX Infrastructure',
          message:
            mxRes.issues.length > 0
              ? `Found ${mxRes.hosts.length} MX host(s), with ${mxRes.issues.length} configuration notice(s).`
              : `Found ${mxRes.hosts.length} healthy MX host(s)${mxRes.primaryProvider ? ` (${mxRes.primaryProvider})` : ''}.`,
          toolHref: '/mx-lookup',
          toolLabel: 'Open MX Lookup',
        })
      } else {
        actionItems.push({
          severity: 'fail',
          area: 'MX Infrastructure',
          message: 'No valid public MX records resolved for this domain.',
          toolHref: '/mx-lookup',
          toolLabel: 'Inspect MX Records',
        })
      }

      // 2. SPF Record (25 pts)
      if (spfRes && spfRes.record && spfRes.outcome !== 'invalid' && spfRes.totalLookups <= LOOKUP_LIMIT) {
        const spfPts = spfRes.allQualifier === '-' || spfRes.allQualifier === '~' ? 25 : 15
        score += spfPts
        actionItems.push({
          severity: spfRes.outcome === 'warnings' || spfPts < 25 ? 'warn' : 'pass',
          area: 'SPF Authentication',
          message: `SPF published using ${spfRes.totalLookups}/${LOOKUP_LIMIT} DNS lookups (ending ${spfRes.allQualifier ?? '?'}all).`,
          toolHref: '/spf-checker',
          toolLabel: 'Audit SPF Record',
        })
      } else if (spfRes && spfRes.record) {
        score += 10
        actionItems.push({
          severity: 'warn',
          area: 'SPF Authentication',
          message: `SPF record found but has lookup/syntax issues (${spfRes.totalLookups}/${LOOKUP_LIMIT} lookups).`,
          toolHref: '/spf-checker',
          toolLabel: 'Fix SPF Lookups',
        })
      } else {
        actionItems.push({
          severity: 'fail',
          area: 'SPF Authentication',
          message: 'No valid SPF TXT record found at the root domain.',
          toolHref: '/spf-checker',
          toolLabel: 'Create SPF Record',
        })
      }

      // 3. DMARC Policy (25 pts)
      if (dmarcRes && dmarcRes.validation.isValid) {
        const pol = dmarcRes.validation.policy
        const dmarcPts = pol === 'reject' || pol === 'quarantine' ? 25 : 14
        score += dmarcPts
        actionItems.push({
          severity: pol === 'none' ? 'warn' : 'pass',
          area: 'DMARC Enforcement',
          message:
            pol === 'none'
              ? 'DMARC record is active in monitoring mode (p=none). Move toward p=quarantine or p=reject for stronger inbox trust.'
              : `DMARC is enforced with p=${pol}.`,
          toolHref: '/dmarc-checker',
          toolLabel: 'Open DMARC Checker',
        })
      } else {
        actionItems.push({
          severity: 'fail',
          area: 'DMARC Enforcement',
          message: 'No valid DMARC TXT record found at _dmarc. Required by Google, Yahoo, and Microsoft for bulk senders.',
          toolHref: '/dmarc-generator',
          toolLabel: 'Generate DMARC Record',
        })
      }

      // 4. DKIM Selectors (15 pts)
      if (dkimMatches.length > 0) {
        score += 15
        actionItems.push({
          severity: 'pass',
          area: 'DKIM Signatures',
          message: `Detected valid DKIM key(s) on selector(s): ${dkimMatches.map((d) => d.selector).join(', ')}.`,
          toolHref: '/dkim-checker',
          toolLabel: 'Inspect DKIM Key',
        })
      } else {
        actionItems.push({
          severity: 'warn',
          area: 'DKIM Signatures',
          message: customSelector.trim()
            ? `No valid DKIM key found for selector "${customSelector.trim()}".`
            : 'No common DKIM selector matched. Enter your provider selector above if you use a custom DKIM key name.',
          toolHref: '/dkim-checker',
          toolLabel: 'Test Custom Selector',
        })
      }

      // 5. Domain & MX Blacklist Standing (15 pts)
      if (blacklist) {
        if (blacklist.rhsblListedCount === 0 && blacklist.mxIpListedCount === 0) {
          score += 15
          actionItems.push({
            severity: 'pass',
            area: 'Domain & MX Blacklists',
            message: `Clean standing across domain blocklists and ${blacklist.mxIpScans.length} resolved MX server IP(s).`,
            toolHref: '/blacklist-checker',
            toolLabel: 'Open Blacklist Report',
          })
        } else {
          actionItems.push({
            severity: 'fail',
            area: 'Domain & MX Blacklists',
            message: `Detected ${blacklist.rhsblListedCount} domain listing(s) and ${blacklist.mxIpListedCount} MX IP listing(s).`,
            toolHref: '/blacklist-checker',
            toolLabel: 'View Delisting Steps',
          })
        }
      } else {
        score += 10
      }

      // BIMI advisory check
      actionItems.push({
        severity: bimiRecord ? 'pass' : 'warn',
        area: 'BIMI Brand Logo',
        message: bimiRecord
          ? 'Published default._bimi TXT record found.'
          : 'No default._bimi TXT record found (optional, improves visual brand trust once DMARC is enforced).',
        toolHref: '/bimi-checker',
        toolLabel: 'Check BIMI Setup',
      })

      const gradeLabel: AuditReport['gradeLabel'] =
        score >= 85 ? 'Excellent' : score >= 60 ? 'Needs Attention' : 'At Risk'

      setReport({
        domain,
        score,
        gradeLabel,
        mx: mxRes,
        spf: spfRes,
        dmarc: dmarcRes,
        dkimMatches,
        bimiRecord,
        blacklist,
        actionItems,
      })
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to complete deliverability check.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && runTest()}
            placeholder="Enter sending domain or email (e.g. company.com)"
            aria-label="Domain or email address"
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>
        <input
          type="text"
          value={customSelector}
          onChange={(e) => setCustomSelector(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && runTest()}
          placeholder="DKIM selector (optional)"
          aria-label="Optional DKIM selector"
          className="md:w-52 px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
        />
        <button
          type="button"
          onClick={() => runTest()}
          disabled={isLoading}
          className="px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-extrabold text-sm md:text-base transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Testing domain...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              <span>Run Deliverability Test</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
        <span>Try live domains:</span>
        {SAMPLE_DOMAINS.map((dom) => (
          <button
            key={dom}
            type="button"
            onClick={() => {
              setTargetInput(dom)
              runTest(dom)
            }}
            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition-colors cursor-pointer"
          >
            {dom}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {report && (
        <div className="space-y-6 pt-2 border-t border-slate-100">
          {/* Top Score Strip */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div
              className={`rounded-2xl border p-5 ${
                report.score >= 85
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : report.score >= 60
                    ? 'border-amber-200 bg-amber-50/60'
                    : 'border-rose-200 bg-rose-50/60'
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Deliverability Score</p>
              <p className="text-3xl font-black text-slate-900 mt-1">
                {report.score}
                <span className="text-base font-bold text-slate-500">/100</span>
              </p>
              <p className="text-xs font-bold text-slate-700 mt-1">{report.gradeLabel} for {report.domain}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Mail Provider & MX</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1.5">
                {report.mx?.primaryProvider || (report.mx?.hosts.length ? `${report.mx.hosts.length} MX Host(s)` : 'No MX Found')}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {report.mx?.hosts[0]?.exchange || 'Configure MX records to receive replies'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">SPF & DMARC Status</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1.5">
                SPF {report.spf?.totalLookups ?? 0}/{LOOKUP_LIMIT} · DMARC {report.dmarc?.validation.policy || 'Missing'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                DKIM Keys Found: {report.dkimMatches.length} selector(s)
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Blacklist Standing</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1.5">
                {report.blacklist
                  ? report.blacklist.rhsblListedCount === 0 && report.blacklist.mxIpListedCount === 0
                    ? 'Clean Across Tested Lists'
                    : `${report.blacklist.rhsblListedCount + report.blacklist.mxIpListedCount} Hit(s) Detected`
                  : 'Scan Unavailable'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Scanned {report.blacklist?.mxIpScans.length ?? 0} resolved MX server IP(s)
              </p>
            </div>
          </div>

          {/* 5-Layer Itemized Breakdown */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-600" />
              <span>Authentication, Infrastructure, and Blacklist Breakdown</span>
            </p>
            <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden bg-white">
              {report.actionItems.map((item) => (
                <div
                  key={item.area}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    {item.severity === 'pass' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : item.severity === 'warn' ? (
                      <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.area}</p>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium">{item.message}</p>
                    </div>
                  </div>
                  <Link
                    href={item.toolHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline shrink-0"
                  >
                    <span>{item.toolLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Next Step CTA */}
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
              <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>DNS passes only protect sending reputation when recipient addresses are valid.</span>
            </div>
            <Link
              href="/bulk-email-verifier"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-colors shrink-0 text-center"
            >
              Clean Your Contact List Free
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
