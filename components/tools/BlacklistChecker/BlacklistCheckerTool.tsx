'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  Server,
} from 'lucide-react'
import type { DomainBlacklistAnalysis } from '@/lib/tools/domainBlacklistPure'

const SAMPLES = ['google.com', 'dbltest.com', 'cloudflare.com']

export default function BlacklistCheckerTool() {
  const [input, setInput] = useState('google.com')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [isRawIp, setIsRawIp] = useState(false)
  const [result, setResult] = useState<DomainBlacklistAnalysis | null>(null)

  const handleScan = async (override?: string) => {
    const val = (override ?? input).trim()
    if (!val) return

    setIsLoading(true)
    setErrorMsg(null)
    setIsRawIp(false)
    setResult(null)

    try {
      const res = await fetch('/api/tools/domain-blacklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: val }),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to scan domain blacklists.')
        setIsRawIp(Boolean(data.isRawIp))
        return
      }
      setResult(data)
    } catch {
      setErrorMsg('Network error while checking domain and MX blacklists.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleScan()}
            placeholder="Enter domain or email address (e.g. company.com or team@company.com)"
            aria-label="Domain or email address for blacklist check"
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>
        <button
          type="button"
          onClick={() => handleScan()}
          disabled={isLoading}
          className="px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-extrabold text-sm md:text-base transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Scanning zones...</span>
            </>
          ) : (
            <>
              <ShieldAlert className="w-4 h-4" />
              <span>Check Blacklists</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          <span>Samples:</span>
          {SAMPLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setInput(s)
                handleScan(s)
              }}
              className="px-3 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition-colors cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
        <Link href="/ip-reputation-checker" className="text-indigo-600 hover:underline inline-flex items-center gap-1">
          <span>Have a raw server IPv4/IPv6? Check IP Reputation</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>{errorMsg}</span>
          {isRawIp && (
            <Link
              href="/ip-reputation-checker"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 hover:underline shrink-0"
            >
              <span>Open IP Reputation Checker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}

      {result && (
        <div className="space-y-6 pt-2 border-t border-slate-100">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              className={`rounded-2xl border p-4 ${
                result.overallStatus === 'clean'
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : result.overallStatus === 'warning'
                    ? 'border-amber-200 bg-amber-50/60'
                    : 'border-rose-200 bg-rose-50/60'
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Blacklist Score</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{result.overallScore}/100</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Domain RHSBL Hits</p>
              <p className="text-2xl font-black text-slate-900 mt-1">
                {result.rhsblListedCount}{' '}
                <span className="text-xs font-bold text-slate-500">/ {result.rhsblResults.length} zones</span>
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">MX IPs Scanned</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{result.mxIpScans.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">MX IP Listings</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{result.mxIpListedCount}</p>
            </div>
          </div>

          {/* Domain RHSBL Table */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Domain Blacklist (RHSBL) Scan for {result.domain}
            </h3>
            <div className="rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px] font-bold">
                  <tr>
                    <th className="py-3 px-4">Blacklist</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Details</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-medium">
                  {result.rhsblResults.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {row.name}
                        <span className="block text-[11px] font-mono font-normal text-slate-400">{row.zone}</span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.status === 'clean' && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                            <CheckCircle2 className="w-4 h-4" /> Clean
                          </span>
                        )}
                        {row.status === 'listed' && (
                          <span className="inline-flex items-center gap-1 text-rose-700 font-bold">
                            <XCircle className="w-4 h-4" /> Listed
                          </span>
                        )}
                        {(row.status === 'unverified' || row.status === 'error') && (
                          <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                            <AlertTriangle className="w-4 h-4" /> Unverified
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{row.explanation}</td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <a
                          href={row.delistUrl}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="inline-flex items-center gap-1 text-indigo-600 font-bold hover:underline text-xs"
                        >
                          <span>Lookup</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Resolved MX IPs & DNSBL Summary */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-600" />
              <span>Resolved Mail Server IPs and DNSBL Standing</span>
            </h3>
            {result.mxIpScans.length === 0 ? (
              <p className="text-xs sm:text-sm text-slate-600 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                No public MX IPv4 servers were resolved for {result.domain}.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.mxIpScans.map((scan) => (
                  <div key={scan.ip} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-extrabold text-slate-900">{scan.ip}</span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          scan.listedCount === 0
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {scan.listedCount === 0 ? `Clean (${scan.score}/100)` : `${scan.listedCount} Listed`}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      MX Host(s): <span className="font-mono text-slate-800">{scan.mxHosts.join(', ')}</span>
                    </p>
                    <p className="text-xs text-slate-600">FCrDNS: {scan.fcrdns.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
