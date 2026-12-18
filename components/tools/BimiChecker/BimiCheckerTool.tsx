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
  Image as ImageIcon,
  Award,
  ArrowRight,
} from 'lucide-react'
import { resolveDns, answersOfType } from '@/lib/tools/dnsOverHttps'
import { checkDmarcDomain, cleanDomainInput, type DmarcCheckOutcome } from '@/lib/tools/dmarcCheckerCore'
import type { BimiAssetAuditResult } from '@/app/api/tools/bimi-check/route'

const SAMPLE_BIMI = ['cnn.com', 'paypal.com', 'google.com']

interface BimiLiveReport {
  domain: string
  selector: string
  host: string
  rawRecord: string | null
  version: string | null
  logoUrl: string | null
  certUrl: string | null
  dmarc: DmarcCheckOutcome | null
  dmarcEligible: boolean
  assets: BimiAssetAuditResult | null
}

function parseBimiTags(txt: string): { version: string | null; logoUrl: string | null; certUrl: string | null } {
  let version: string | null = null
  let logoUrl: string | null = null
  let certUrl: string | null = null
  for (const part of txt.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const k = part.slice(0, idx).trim().toLowerCase()
    const v = part.slice(idx + 1).trim()
    if (k === 'v') version = v
    if (k === 'l') logoUrl = v || null
    if (k === 'a') certUrl = v || null
  }
  return { version, logoUrl, certUrl }
}

export default function BimiCheckerTool() {
  const [domainInput, setDomainInput] = useState('cnn.com')
  const [selectorInput, setSelectorInput] = useState('default')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [report, setReport] = useState<BimiLiveReport | null>(null)

  const handleCheck = async (overrideDomain?: string) => {
    const domain = cleanDomainInput(overrideDomain ?? domainInput)
    const selector = selectorInput.trim().toLowerCase() || 'default'
    if (!domain || !domain.includes('.')) {
      setErrorMsg('Please enter a valid domain name such as cnn.com.')
      return
    }

    setIsLoading(true)
    setErrorMsg(null)
    setReport(null)

    try {
      const host = `${selector}._bimi.${domain}`
      const [txtRes, dmarcRes] = await Promise.all([
        resolveDns(host, 'TXT'),
        checkDmarcDomain(domain).catch(() => null),
      ])

      const matches = answersOfType(txtRes, 'TXT')
        .map((a) => a.data.replace(/^"|"$/g, '').trim())
        .filter((t) => /^v\s*=\s*BIMI1/i.test(t))

      const rawRecord = matches[0] || null
      const parsed = rawRecord ? parseBimiTags(rawRecord) : { version: null, logoUrl: null, certUrl: null }

      let assets: BimiAssetAuditResult | null = null
      if (parsed.logoUrl || parsed.certUrl) {
        const assetRes = await fetch('/api/tools/bimi-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            logoUrl: parsed.logoUrl || '',
            certificateUrl: parsed.certUrl || '',
          }),
        })
        if (assetRes.ok) {
          assets = await assetRes.json()
        }
      }

      const pol = dmarcRes?.validation.policy
      const pct = dmarcRes?.validation.percentage ?? 100
      const dmarcEligible = Boolean(
        dmarcRes?.validation.isValid && (pol === 'reject' || (pol === 'quarantine' && pct === 100))
      )

      setReport({
        domain,
        selector,
        host,
        rawRecord,
        version: parsed.version,
        logoUrl: parsed.logoUrl,
        certUrl: parsed.certUrl,
        dmarc: dmarcRes,
        dmarcEligible,
        assets,
      })
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to check BIMI DNS record.')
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
            value={domainInput}
            onChange={(e) => setDomainInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
            placeholder="Enter domain (e.g. cnn.com)"
            aria-label="Domain for BIMI lookup"
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>
        <input
          type="text"
          value={selectorInput}
          onChange={(e) => setSelectorInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
          placeholder="Selector (default)"
          aria-label="BIMI DNS selector"
          className="md:w-44 px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
        />
        <button
          type="button"
          onClick={() => handleCheck()}
          disabled={isLoading}
          className="px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-extrabold text-sm md:text-base transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Checking BIMI...</span>
            </>
          ) : (
            <>
              <Award className="w-4 h-4" />
              <span>Check BIMI Record</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          <span>Try live BIMI domains:</span>
          {SAMPLE_BIMI.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => {
                setDomainInput(dom)
                handleCheck(dom)
              }}
              className="px-3 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition-colors cursor-pointer"
            >
              {dom}
            </button>
          ))}
        </div>
        <Link href="/bimi-generator" className="text-indigo-600 hover:underline inline-flex items-center gap-1">
          <span>Need to build a new record or inspect local SVG? Open BIMI Generator</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {report && (
        <div className="space-y-6 pt-2 border-t border-slate-100">
          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className={`rounded-2xl border p-4 ${
                report.rawRecord ? 'border-emerald-200 bg-emerald-50/50' : 'border-rose-200 bg-rose-50/50'
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">BIMI DNS TXT</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1 flex items-center gap-1.5">
                {report.rawRecord ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Record Found
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600" /> Missing at {report.host}
                  </>
                )}
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 ${
                report.dmarcEligible ? 'border-emerald-200 bg-emerald-50/50' : 'border-amber-200 bg-amber-50/50'
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">DMARC Prerequisite</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1 flex items-center gap-1.5">
                {report.dmarcEligible ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Enforced (p={report.dmarc?.validation.policy})
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-600" /> Not Enforced (Requires quarantine/reject at 100%)
                  </>
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">VMC / CMC Certificate</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1">
                {report.assets?.certificateCheck
                  ? report.assets.certificateCheck.hasPemMarker
                    ? 'Valid PEM Reachable'
                    : report.assets.certificateCheck.error || 'Certificate Issue'
                  : report.certUrl
                    ? 'Checked URL'
                    : 'Not Declared (Self-Asserted Only)'}
              </p>
            </div>
          </div>

          {/* Raw Record String */}
          {report.rawRecord && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Published DNS TXT at {report.host}
              </p>
              <p className="font-mono text-xs sm:text-sm text-slate-900 break-all">{report.rawRecord}</p>
            </div>
          )}

          {/* Hosted SVG Preview + Tiny PS Audit */}
          {report.assets?.logoCheck && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-indigo-600" />
                  <span>Inbox Brand Logo Preview</span>
                </p>
                <div className="flex items-center gap-3.5 bg-white p-4 rounded-2xl border border-slate-200">
                  {report.assets.logoCheck.previewDataUrl ? (
                    <img
                      src={report.assets.logoCheck.previewDataUrl}
                      alt={`${report.domain} BIMI brand mark`}
                      className="w-12 h-12 rounded-full object-contain border border-slate-200 bg-white shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold uppercase">
                      {report.domain.slice(0, 1)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{report.domain}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {report.assets.logoCheck.reachable
                        ? `HTTP 200 (${(report.assets.logoCheck.svgAudit?.byteSize ?? 0) / 1000} KB)`
                        : report.assets.logoCheck.error}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 rounded-2xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 text-xs font-bold text-slate-700">
                  SVG Tiny PS Specification Checks ({report.assets.logoCheck.svgAudit?.checks.filter((c) => c.passed).length ?? 0}/12 Passed)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px bg-slate-100">
                  {report.assets.logoCheck.svgAudit?.checks.map((chk) => (
                    <div key={chk.id} className="bg-white p-3 flex items-start gap-2 text-xs">
                      {chk.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : chk.isWarning ? (
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-bold text-slate-900">{chk.title}</p>
                        <p className="text-slate-600">{chk.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
