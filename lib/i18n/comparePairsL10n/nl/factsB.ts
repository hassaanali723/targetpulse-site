// nl facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Niet gepubliceerd',
    creditsExpire: 'Credits verlopen 12 maanden na aankoop',
    catchAllCreditCost: 'Gegroepeerd als Accept-All (riskant), niet bevestigd',
    notes: { 'Quote only': 'Alleen op aanvraag' },
  },
  emailable: {
    freeTier: '250 credits',
    creditsExpire: 'Credits verlopen nooit',
    catchAllCreditCost: 'Gemarkeerd als Accept-All / Risky, niet opgelost',
    claimedAccuracy: 'Claimt 99%',
  },
  kickbox: {
    freeTier: '100 verificaties',
    creditsExpire: 'Niet gepubliceerd',
    catchAllCreditCost: 'Gemarkeerd via het veld accept_all, niet opgelost',
  },
  clearout: {
    freeTier: '100 credits',
    creditsExpire: 'Credits verlopen nooit en schuiven door',
    catchAllCreditCost: 'Krijgt de status Catch-All, niet bevestigd',
    claimedAccuracy: 'Claimt 99%',
  },
  millionverifier: {
    freeTier: '100 credits',
    creditsExpire: 'Credits verlopen nooit',
    catchAllCreditCost: 'Catch-All Verifier, lost 30 tot 40% op, de rest Risky',
    claimedAccuracy: 'Claimt meer dan 99%',
  },
  debounce: {
    freeTier: '100 credits',
    creditsExpire: 'Credits verlopen nooit, en dubbele adressen zijn gratis',
    catchAllCreditCost: '10 credits, als apart product',
    claimedAccuracy: 'Claimt een bezorggarantie van 97,5%',
  },
  bouncer: {
    freeTier: '100 credits',
    creditsExpire: 'Credits verlopen nooit',
    catchAllCreditCost: 'Deep Catch-All Verification, lost grote providers op',
    claimedAccuracy: 'Claimt meer dan 99%',
  },
}
