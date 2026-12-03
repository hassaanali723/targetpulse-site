// Single source of truth for the pay-as-you-go credit packages. Rendered by
// PricingTable (the /pricing page + homepage pricing block) AND read by the
// SoftwareApplication JSON-LD offers, so the visible prices and the structured
// data can never drift. Sourced from the backend (frontend/src/constants/pricing.ts).
export interface Offer {
  credits: number
  price: number
  popular?: boolean
}

export const RAW_OFFERS: Offer[] = [
  { credits: 3000, price: 5.0 },
  { credits: 10000, price: 9.9 },
  { credits: 30000, price: 28.0 },
  { credits: 50000, price: 39.0 },
  { credits: 100000, price: 76.0, popular: true },
  { credits: 300000, price: 222.0 },
  { credits: 500000, price: 360.0 },
  { credits: 800000, price: 559.0 },
  { credits: 1000000, price: 680.0 },
]

// Plan discounts off the pack price above. Must match the dashboard and the
// backend (backend/utils/pricing.js in the app repo), which charge these.
export const MONTHLY_PERCENT_OFF = 25
export const YEARLY_PERCENT_OFF = 40

export type PlanMode = 'pay' | 'sub' | 'year'

// Amount charged per payment, in whole cents, with the same rounding the
// backend uses: one pack (pay), one month (sub) or twelve months (year).
export function planCents(offer: Offer, mode: PlanMode): number {
  const cents = Math.round(offer.price * 100)
  if (mode === 'sub') return Math.round((cents * (100 - MONTHLY_PERCENT_OFF)) / 100)
  if (mode === 'year') return Math.round((cents * 12 * (100 - YEARLY_PERCENT_OFF)) / 100)
  return cents
}
