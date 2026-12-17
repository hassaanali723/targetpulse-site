'use client'

import { useState } from 'react'
import { Calculator, Check, ShieldCheck } from 'lucide-react'
import { giggalTierAt, fmtCredits, fmtUsd } from '@/lib/competitorPricing'
import type { VolumeEstimate } from '@/lib/altWave2Data'

const PRESET_VOLUMES = [10000, 50000, 100000, 500000] as const

function giggalPaygCost(credits: number): number {
  if (credits === 50000) return 39
  if (credits === 500000) return 360
  return giggalTierAt(credits).totalUsd ?? 0
}

export default function AltWave2SavingsCalculator({
  competitorName,
  subtitle,
  estimates,
}: {
  competitorName: string
  subtitle: string
  estimates: VolumeEstimate[]
}) {
  const [selectedCredits, setSelectedCredits] = useState<(typeof PRESET_VOLUMES)[number]>(10000)
  const activeEstimate = estimates.find((e) => e.credits === selectedCredits) ?? estimates[0]
  const giggalTotal = giggalPaygCost(selectedCredits)
  const perEmail = (giggalTotal / selectedCredits).toFixed(5).replace(/0+$/, '').replace(/\.$/, '')

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(15,23,42,0.06)] overflow-hidden">
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Calculator className="w-4 h-4 text-indigo-600 shrink-0" />
          <p className="text-xs font-bold text-slate-900 truncate">
            {competitorName} vs. Giggal.ai Estimator
          </p>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
          Live Pricing Sync
        </span>
      </div>

      <div className="p-6 space-y-6">
        <p className="text-xs text-slate-600 font-medium leading-relaxed">{subtitle}</p>

        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Select verification volume</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESET_VOLUMES.map((vol) => {
              const isSelected = vol === selectedCredits
              return (
                <button
                  key={vol}
                  type="button"
                  onClick={() => setSelectedCredits(vol)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {fmtCredits(vol)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{competitorName}</p>
            <p className="text-base font-extrabold text-slate-900 leading-snug">{activeEstimate.competitorCostNote}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{activeEstimate.competitorCaveat}</p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Giggal.ai Pay-Once</p>
            <p className="text-2xl font-black text-slate-900">
              {fmtUsd(giggalTotal)}{' '}
              <span className="text-xs font-semibold text-slate-600">(${perEmail}/email)</span>
            </p>
            <p className="text-xs text-emerald-800 font-medium leading-relaxed">
              Never expires. Includes 98.5% catch-all verification across 15 gateways plus automatic Unknown refunds.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
            Optional 25% monthly / 40% yearly savings
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            1,000 free credits upfront
          </span>
        </div>
      </div>
    </div>
  )
}
