'use client'

import React, { useState, useMemo, useRef } from 'react'
import Link from 'next/link'
import {
  Copy,
  Check,
  Download,
  Upload,
  Trash2,
  Sparkles,
  FileSpreadsheet,
  ArrowRight,
} from 'lucide-react'
import { normalizeAddress } from '@/lib/tools/plusAddressingCore'
import { parseCsvRows, findEmailColumn } from '@/lib/tools/roleAccountCheckerPure'

const SAMPLE_LIST = `john.doe@gmail.com
johndoe+newsletter@gmail.com
John.Doe@googlemail.com
sarah@acme.com
SARAH@ACME.COM
team+crm@acme.com
mike@acme.com
mike@acme.com`

interface DedupeRowResult {
  lineNumber: number
  originalEmail: string
  canonicalKey: string
  reason: 'unique' | 'exact-duplicate' | 'case-duplicate' | 'gmail-alias-duplicate' | 'plus-tag-duplicate'
  matchedFirst?: string
  rawCsvRow?: Record<string, string>
}

export default function DuplicateEmailRemoverTool() {
  const [rawText, setRawText] = useState(SAMPLE_LIST)
  const [caseInsensitive, setCaseInsensitive] = useState(true)
  const [collapseGmailAliases, setCollapseGmailAliases] = useState(true)
  const [stripCustomPlusTags, setStripCustomPlusTags] = useState(false)
  const [activeTab, setActiveTab] = useState<'unique' | 'duplicates'>('unique')
  const [copied, setCopied] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const analysis = useMemo(() => {
    const trimmed = rawText.trim()
    if (!trimmed) {
      return {
        totalValid: 0,
        uniqueList: [] as DedupeRowResult[],
        duplicateList: [] as DedupeRowResult[],
        aliasCount: 0,
        csvHeaders: null as string[] | null,
        emailCol: null as string | null,
      }
    }

    const firstLine = trimmed.split(/\r?\n/)[0] || ''
    const looksLikeCsv = firstLine.includes(',') && firstLine.split(',').length >= 2 && /email|mail|@/i.test(firstLine)

    let items: { original: string; row?: Record<string, string>; lineNumber: number }[] = []
    let csvHeaders: string[] | null = null
    let emailCol: string | null = null

    if (looksLikeCsv) {
      const parsed = parseCsvRows(trimmed)
      if (parsed.headers.length >= 2 && parsed.rows.length > 0) {
        csvHeaders = parsed.headers
        emailCol = findEmailColumn(parsed.headers, parsed.rows)
        if (emailCol) {
          items = parsed.rows
            .map((r, i) => ({ original: (r[emailCol!] || '').trim(), row: r, lineNumber: i + 2 }))
            .filter((item) => item.original.includes('@'))
        }
      }
    }

    if (items.length === 0) {
      const tokens = trimmed
        .split(/[\r\n,;]+/)
        .map((t) => t.trim())
        .filter((t) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))
      items = tokens.map((t, i) => ({ original: t, lineNumber: i + 1 }))
      csvHeaders = null
      emailCol = null
    }

    const seen = new Map<string, string>()
    const uniqueList: DedupeRowResult[] = []
    const duplicateList: DedupeRowResult[] = []
    let aliasCount = 0

    for (const item of items) {
      const orig = item.original
      let key = caseInsensitive ? orig.toLowerCase() : orig
      let reasonTag: DedupeRowResult['reason'] = 'exact-duplicate'

      if (collapseGmailAliases || stripCustomPlusTags) {
        const norm = normalizeAddress(orig, stripCustomPlusTags)
        const baseLower = orig.toLowerCase()
        const domain = baseLower.slice(baseLower.lastIndexOf('@') + 1)
        const isGmail = domain === 'gmail.com' || domain === 'googlemail.com'

        if (isGmail && collapseGmailAliases) {
          key = norm.key
          if (norm.changed) reasonTag = 'gmail-alias-duplicate'
        } else if (!isGmail && stripCustomPlusTags) {
          key = norm.key
          if (norm.changed) reasonTag = 'plus-tag-duplicate'
        } else if (!caseInsensitive) {
          key = orig
        }
      }

      if (seen.has(key)) {
        const firstMatch = seen.get(key)!
        if (reasonTag === 'exact-duplicate' && firstMatch !== orig && firstMatch.toLowerCase() === orig.toLowerCase()) {
          reasonTag = 'case-duplicate'
        }
        if (reasonTag === 'gmail-alias-duplicate' || reasonTag === 'plus-tag-duplicate') {
          aliasCount++
        }
        duplicateList.push({
          lineNumber: item.lineNumber,
          originalEmail: orig,
          canonicalKey: key,
          reason: reasonTag,
          matchedFirst: firstMatch,
          rawCsvRow: item.row,
        })
      } else {
        seen.set(key, orig)
        uniqueList.push({
          lineNumber: item.lineNumber,
          originalEmail: orig,
          canonicalKey: key,
          reason: 'unique',
          rawCsvRow: item.row,
        })
      }
    }

    return {
      totalValid: items.length,
      uniqueList,
      duplicateList,
      aliasCount,
      csvHeaders,
      emailCol,
    }
  }, [rawText, caseInsensitive, collapseGmailAliases, stripCustomPlusTags])

  const cleanTextOutput = useMemo(
    () => analysis.uniqueList.map((u) => u.originalEmail).join('\n'),
    [analysis.uniqueList]
  )

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawText(reader.result)
      }
    }
    reader.readAsText(file)
  }

  const handleCopy = async () => {
    if (!cleanTextOutput) return
    try {
      await navigator.clipboard.writeText(cleanTextOutput)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored cleanly
    }
  }

  const handleDownloadCsv = () => {
    if (analysis.uniqueList.length === 0) return
    let csvContent = ''
    if (analysis.csvHeaders && analysis.uniqueList.every((u) => u.rawCsvRow)) {
      const headers = analysis.csvHeaders
      const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`
      csvContent = [
        headers.map(esc).join(','),
        ...analysis.uniqueList.map((u) => headers.map((h) => esc(u.rawCsvRow?.[h] ?? '')).join(',')),
      ].join('\n')
    } else {
      csvContent = ['email', ...analysis.uniqueList.map((u) => u.originalEmail)].join('\n')
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName ? `deduped-${fileName.replace(/\.[^.]+$/, '')}.csv` : 'deduplicated-emails.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload CSV or TXT</span>
          </button>
          <input ref={fileRef} type="file" accept=".csv,.txt" onChange={handleUpload} className="hidden" />

          <button
            type="button"
            onClick={() => {
              setRawText(SAMPLE_LIST)
              setFileName(null)
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRawText('')
              setFileName(null)
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>

        <span className="text-xs font-semibold text-slate-500">
          {fileName ? `Loaded: ${fileName}` : '100% browser-only processing. Nothing leaves your computer.'}
        </span>
      </div>

      {/* Input & Output Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <label htmlFor="dedupe-input" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Paste Email List or Full CSV Content
          </label>
          <textarea
            id="dedupe-input"
            rows={10}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Paste emails one per line, comma-separated, or full CSV rows..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />

          {/* Deduplication Rules */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={caseInsensitive}
                onChange={(e) => setCaseInsensitive(e.target.checked)}
                className="rounded text-indigo-600"
              />
              <span>Ignore uppercase/lowercase</span>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={collapseGmailAliases}
                onChange={(e) => setCollapseGmailAliases(e.target.checked)}
                className="rounded text-indigo-600"
              />
              <span>Collapse Gmail dots &amp; +tags</span>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={stripCustomPlusTags}
                onChange={(e) => setStripCustomPlusTags(e.target.checked)}
                className="rounded text-indigo-600"
              />
              <span>Strip custom domain +tags</span>
            </label>
          </div>
        </div>

        {/* Clean Output Box */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setActiveTab('unique')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === 'unique' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Unique Kept ({analysis.uniqueList.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('duplicates')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === 'duplicates' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Duplicates Removed ({analysis.duplicateList.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                disabled={analysis.uniqueList.length === 0}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 disabled:opacity-40 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={analysis.uniqueList.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CSV</span>
              </button>
            </div>
          </div>

          <div className="h-[224px] overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/50 p-4 font-mono text-xs sm:text-sm">
            {activeTab === 'unique' ? (
              analysis.uniqueList.length > 0 ? (
                <ul className="space-y-1 text-slate-900">
                  {analysis.uniqueList.map((u, idx) => (
                    <li key={`${u.lineNumber}-${idx}`} className="flex items-center justify-between gap-2">
                      <span>{u.originalEmail}</span>
                      <span className="text-[11px] text-slate-400">Row {u.lineNumber}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-400">No valid email rows detected yet.</p>
              )
            ) : analysis.duplicateList.length > 0 ? (
              <ul className="space-y-2 text-xs">
                {analysis.duplicateList.map((d, idx) => (
                  <li key={`${d.lineNumber}-${idx}`} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <div>
                      <span className="text-rose-700 font-bold">{d.originalEmail}</span>
                      <span className="block text-slate-500">Matched: {d.matchedFirst}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] uppercase">
                      {d.reason.replace(/-/g, ' ')}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-400">Zero duplicates detected in your list.</p>
            )}
          </div>

          {/* Live Summary Bar */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
              <p className="text-[10px] font-bold uppercase text-slate-500">Scanned</p>
              <p className="text-base font-black text-slate-900">{analysis.totalValid}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5">
              <p className="text-[10px] font-bold uppercase text-emerald-700">Unique Kept</p>
              <p className="text-base font-black text-slate-900">{analysis.uniqueList.length}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-2.5">
              <p className="text-[10px] font-bold uppercase text-amber-700">Removed ({analysis.aliasCount} alias)</p>
              <p className="text-base font-black text-slate-900">{analysis.duplicateList.length}</p>
            </div>
          </div>
        </div>
      </div>

      {analysis.csvHeaders && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 shrink-0" />
            <span>
              CSV structure detected on column <span className="font-mono font-bold">{analysis.emailCol}</span>. Exporting preserves every extra column cleanly.
            </span>
          </span>
          <Link href="/bulk-email-verifier" className="text-indigo-700 font-bold hover:underline inline-flex items-center gap-1 shrink-0">
            <span>Verify clean list</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  )
}
