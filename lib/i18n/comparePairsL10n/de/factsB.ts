// de facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

const NB = ' '

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Nicht veröffentlicht',
    creditsExpire: 'Credits verfallen 12 Monate nach dem Kauf',
    catchAllCreditCost: 'Als Accept-All (riskant) gruppiert, nicht bestätigt',
    notes: { 'Quote only': 'Nur auf Anfrage' },
  },
  emailable: {
    freeTier: '250 Credits',
    creditsExpire: 'Credits verfallen nie',
    catchAllCreditCost: 'Als Accept-All oder Risky markiert, nicht aufgelöst',
    claimedAccuracy: `Gibt 99${NB}% an`,
  },
  kickbox: {
    freeTier: '100 Verifizierungen',
    creditsExpire: 'Nicht veröffentlicht',
    catchAllCreditCost: 'Über ein accept_all-Feld markiert, nicht aufgelöst',
  },
  clearout: {
    freeTier: '100 Credits',
    creditsExpire: 'Credits verfallen nie und werden übertragen',
    catchAllCreditCost: 'Mit dem Status Catch-All gemeldet, nicht bestätigt',
    claimedAccuracy: `Gibt 99${NB}% an`,
  },
  millionverifier: {
    freeTier: '100 Credits',
    creditsExpire: 'Credits verfallen nie',
    catchAllCreditCost: `Catch-All Verifier, löst 30 bis 40${NB}% auf, der Rest wird als Risky markiert`,
    claimedAccuracy: `Gibt 99${NB}% oder mehr an`,
  },
  debounce: {
    freeTier: '100 Credits',
    creditsExpire: 'Credits verfallen nie, und Duplikate sind kostenlos',
    catchAllCreditCost: '10 Credits, als eigenes Produkt',
    claimedAccuracy: `Gibt eine Zustellgarantie von 97,5${NB}% an`,
  },
  bouncer: {
    freeTier: '100 Credits',
    creditsExpire: 'Credits verfallen nie',
    catchAllCreditCost: 'Deep Catch-All Verification, löst große Anbieter auf',
    claimedAccuracy: `Gibt über 99${NB}% an`,
  },
}
