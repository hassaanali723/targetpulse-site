// fr facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
// Translated from lib/competitorPricing.ts (2026-11-28). French typography: no-break
// space before the percent sign (99 %).
import type { AltFacts } from '@/lib/i18n/altBrands/types'

const NB = ' '

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Non publié',
    creditsExpire: "Les crédits expirent 12 mois après l'achat",
    catchAllCreditCost: 'Regroupé en Accept-All (risqué), non confirmé',
    notes: { 'Quote only': 'Sur devis uniquement' },
  },
  emailable: {
    freeTier: '250 crédits',
    creditsExpire: "Les crédits n'expirent jamais",
    catchAllCreditCost: 'Marqué Accept-All ou Risky, non résolu',
    claimedAccuracy: `Annonce 99${NB}%`,
  },
  kickbox: {
    freeTier: '100 vérifications',
    creditsExpire: 'Non publié',
    catchAllCreditCost: 'Signalé par un champ accept_all, non résolu',
  },
  clearout: {
    freeTier: '100 crédits',
    creditsExpire: "Les crédits n'expirent jamais et sont reportés",
    catchAllCreditCost: 'Renvoyé avec le statut Catch-All, non confirmé',
    claimedAccuracy: `Annonce 99${NB}%`,
  },
  millionverifier: {
    freeTier: '100 crédits',
    creditsExpire: "Les crédits n'expirent jamais",
    catchAllCreditCost: `Catch-All Verifier, résout 30 à 40${NB}%, le reste en Risky`,
    claimedAccuracy: `Annonce 99${NB}% ou plus`,
  },
  debounce: {
    freeTier: '100 crédits',
    creditsExpire: "Les crédits n'expirent jamais, et les doublons sont gratuits",
    catchAllCreditCost: '10 crédits, en produit séparé',
    claimedAccuracy: `Annonce une garantie de délivrabilité de 97,5${NB}%`,
  },
  bouncer: {
    freeTier: '100 crédits',
    creditsExpire: "Les crédits n'expirent jamais",
    catchAllCreditCost: 'Deep Catch-All Verification, résout les grands fournisseurs',
    claimedAccuracy: `Annonce plus de 99${NB}%`,
  },
}
