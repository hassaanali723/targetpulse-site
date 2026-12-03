'use client'

import React, { useState } from 'react'
import { RAW_OFFERS, planCents, type Offer, type PlanMode } from '@/components/landing/pricingOffers'

// Checkout lives in the dashboard, not on this site. Same host the navbar's
// sign-in/sign-up links use.
const DASHBOARD_PRICING_URL = 'https://emailverifier.giggal.ai/pricing'

// The dashboard's names for the three modes, used in the ?mode= deep link.
const DASHBOARD_MODE: Record<PlanMode, string> = { pay: 'payg', sub: 'subscription', year: 'yearly' }

// Credits added per payment: one pack, one month, or twelve months up front.
function creditsPerPayment(offer: Offer, mode: PlanMode): number {
  return mode === 'year' ? offer.credits * 12 : offer.credits
}

// Dollars per credit for this mode, from the exact cents the backend charges.
function ratePerCredit(offer: Offer, mode: PlanMode): number {
  return planCents(offer, mode) / 100 / creditsPerPayment(offer, mode)
}

export interface PricingStrings {
  payg: string
  subscription: string
  // Badge on the monthly tab, for example "Save 25%".
  save: string
  yearly: string
  // Badge on the yearly tab, for example "Save 40%".
  saveYearly: string
  // Line under the yearly per-month price. "{total}" is replaced with the
  // amount charged once a year, already formatted with the currency.
  billedYearly: string
  colVolume: string
  colRate: string
  colSave: string
  colTotal: string
  credits: string
  popular: string
  perCredit: string
  oneTime: string
  perMonth: string
  // "{pct}" is replaced with the percentage. Plain string, not a function:
  // this object crosses the server/client boundary and must be serializable.
  saveBadge: string
  buy: string
  subscribe: string
  noDiscount: string
  // Short labels shown beside each cell on phones.
  mobVolume: string
  mobRate: string
  mobSave: string
  mobPrice: string
  // Number formatting: BCP 47 locale for toLocaleString, and whether the
  // dollar sign goes after the number (Italian style: 9,90 $). Brazilian
  // Portuguese writes the symbol first with a space and a country marker
  // (US$ 9,90), which is what currencyPrefix is for.
  numberLocale: string
  currencySuffix: boolean
  currencyPrefix?: string
  // Text written after the number when currencySuffix is true, in place of
  // " $". Polish uses " USD" (9,90 USD).
  currencySuffixText?: string
}

// English, unchanged from the inline strings this component used to carry.
export const EN_PRICING_STRINGS: PricingStrings = {
  payg: 'Pay-As-You-Go (One-Time)',
  subscription: 'Monthly Subscription',
  save: 'Save 25%',
  yearly: 'Yearly Subscription',
  saveYearly: 'Save 40%',
  billedYearly: '{total} billed yearly',
  colVolume: 'Credit Volume',
  colRate: 'Price per Credit',
  colSave: 'Save',
  colTotal: 'Total Price',
  credits: 'Credits',
  popular: 'Popular',
  perCredit: '/ credit',
  oneTime: 'one-time',
  perMonth: '/mo',
  saveBadge: 'Save {pct}%',
  buy: 'Buy',
  subscribe: 'Subscribe',
  noDiscount: 'No discount',
  mobVolume: 'Volume',
  mobRate: 'Rate',
  mobSave: 'Save',
  mobPrice: 'Price',
  numberLocale: 'en-US',
  currencySuffix: false,
}

function money(t: PricingStrings, n: number, digits: number): string {
  const num = n.toLocaleString(t.numberLocale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
  if (t.currencyPrefix) return `${t.currencyPrefix}${num}`
  return t.currencySuffix ? `${num}${t.currencySuffixText ?? ' $'}` : `$${num}`
}

export default function PricingTable({ strings = EN_PRICING_STRINGS }: { strings?: PricingStrings } = {}) {
  const t = strings
  // Opens on Monthly, the same default as the dashboard's pricing page.
  const [mode, setMode] = useState<PlanMode>('sub')

  // "Save" is always measured against the smallest one-time pack, on every
  // tab, so plan rows show the volume and plan discounts together.
  const baseRate = ratePerCredit(RAW_OFFERS[0], 'pay')
  const unitLabel = mode === 'pay' ? t.oneTime : t.perMonth
  const btnText = mode === 'pay' ? t.buy : t.subscribe

  const activeBtn = 'bg-white text-slate-800 shadow-sm border border-slate-200/50'
  const idleBtn = 'text-slate-500 hover:text-slate-800'
  const tabs: { id: PlanMode; label: string; badge?: string }[] = [
    { id: 'pay', label: t.payg },
    { id: 'sub', label: t.subscription, badge: t.save },
    { id: 'year', label: t.yearly, badge: t.saveYearly },
  ]

  return (
    <>
      {/* Mode selector */}
      <div className="flex justify-center">
        <div className="bg-slate-100 p-1.5 rounded-2xl inline-flex flex-wrap items-center justify-center gap-1 border border-slate-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs font-black transition-all ${mode === tab.id ? activeBtn : idleBtn}`}
            >
              {tab.label}
              {tab.badge && (
                <span className="bg-emerald-100 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold ml-1">{tab.badge}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing table */}
      <div data-spotlight className="spotlight relative bg-white border-2 border-slate-200 rounded-3xl overflow-hidden card-vivid-shadow">
        {/* Header (desktop only) */}
        <div className="hidden md:grid grid-cols-12 gap-4 bg-slate-50 pl-7 pr-8 py-5 border-b-2 border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-wider">
          <div className="col-span-3">{t.colVolume}</div>
          <div className="col-span-3 text-right">{t.colRate}</div>
          <div className="col-span-2 text-right">{t.colSave}</div>
          <div className="col-span-2 text-right">{t.colTotal}</div>
          <div className="col-span-2" />
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-100">
          {RAW_OFFERS.map((offer) => {
            const rate = ratePerCredit(offer, mode)
            const chargedCents = planCents(offer, mode)
            // Yearly is shown per month, like the dashboard; the yearly charge
            // goes on the line below it.
            const shownCents = mode === 'year' ? Math.round(chargedCents / 12) : chargedCents
            const rateText = money(t, rate, 4)
            const totalText = money(t, shownCents / 100, 2)
            // One-time price of the same monthly pack, struck through on plans.
            const listText = mode === 'pay' ? null : money(t, offer.price, 2)
            const billedText = mode === 'year' ? t.billedYearly.replace('{total}', money(t, chargedCents / 100, 2)) : null
            const savingsPercent = Math.round((1 - rate / baseRate) * 100)
            const rowBg = offer.popular
              ? 'bg-indigo-50/30 border-l-4 border-indigo-600'
              : 'bg-white hover:bg-slate-50/50 border-l-4 border-transparent'

            return (
              <div key={offer.credits} className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-center pl-7 pr-8 py-5 transition-all ${rowBg}`}>
                {/* Volume */}
                <div className="col-span-12 md:col-span-3 flex items-center justify-between md:justify-start">
                  <span className="text-[10px] font-black text-slate-400 md:hidden uppercase tracking-wider">{t.mobVolume}</span>
                  <div className="flex items-center">
                    <span className="text-lg font-black text-slate-900">{offer.credits.toLocaleString(t.numberLocale)}</span>
                    <span className="text-xs text-slate-500 font-semibold ml-1">{t.credits}</span>
                    {offer.popular && (
                      <span className="bg-indigo-600 text-white text-[9px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider ml-2.5 shadow-sm shadow-indigo-600/10 shrink-0">{t.popular}</span>
                    )}
                  </div>
                </div>

                {/* Rate */}
                <div className="col-span-12 md:col-span-3 flex items-center justify-between md:justify-end md:text-right">
                  <span className="text-[10px] font-black text-slate-400 md:hidden uppercase tracking-wider">{t.mobRate}</span>
                  <span className="text-sm font-bold text-slate-700">{rateText} <span className="text-[10px] text-slate-400 font-medium">{t.perCredit}</span></span>
                </div>

                {/* Savings */}
                <div className="col-span-12 md:col-span-2 flex items-center justify-between md:justify-end md:text-right">
                  <span className="text-[10px] font-black text-slate-400 md:hidden uppercase tracking-wider">{t.mobSave}</span>
                  <div className="flex items-baseline justify-end">
                    {savingsPercent > 0 ? (
                      <span className="bg-emerald-50 text-emerald-600 text-[11px] px-2 py-0.5 rounded-lg font-extrabold border border-emerald-200 shadow-sm shrink-0">{t.saveBadge.replace('{pct}', String(savingsPercent))}</span>
                    ) : (
                      // Base tier has nothing to save against. Plain hyphen
                      // rather than an em dash, which the copy rules exclude.
                      <span className="text-slate-300 font-bold" aria-label={t.noDiscount}>-</span>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-12 md:col-span-2 flex items-center justify-between md:justify-end md:text-right">
                  <span className="text-[10px] font-black text-slate-400 md:hidden uppercase tracking-wider">{t.mobPrice}</span>
                  <div className="flex flex-col items-end">
                    <div className="flex items-baseline justify-end">
                      {listText && (
                        <span className="text-xs font-bold text-slate-400 line-through mr-1.5">{listText}</span>
                      )}
                      <span className="text-xl font-black text-slate-900">{totalText}</span>
                      <span className="text-[10px] text-slate-500 font-bold ml-1">{unitLabel}</span>
                    </div>
                    {billedText && (
                      <span className="text-[10px] text-slate-500 font-semibold mt-0.5 whitespace-nowrap">{billedText}</span>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <div className="col-span-12 md:col-span-2 flex justify-end">
                  {/* Straight to the dashboard's pricing page, where checkout
                      actually happens. This used to point at /sign-up — a second
                      marketing page — so "Buy" opened another pitch instead of a
                      purchase, and the reader had to find pricing again inside
                      the app. Signed-out visitors are handled by Clerk: the
                      route is protected, so they get /sign-in?redirect_url=…
                      and come back here authenticated, query string intact.

                      credits + mode carry the row the reader actually clicked,
                      so the dashboard can scroll to and highlight it instead of
                      dropping them at the top of a nine-row table. The credit
                      tiers are identical on both sides, and `mode` is
                      translated to the dashboard's own naming (payg /
                      subscription / yearly) rather than this component's
                      pay / sub / year. */}
                  <a
                    href={`${DASHBOARD_PRICING_URL}?credits=${offer.credits}&mode=${DASHBOARD_MODE[mode]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full md:w-auto px-6 py-2.5 text-xs font-black rounded-xl transition-all text-center ${
                      offer.popular
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {btnText}
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
