// it facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Non pubblicato',
    creditsExpire: "I crediti scadono 12 mesi dopo l'acquisto",
    catchAllCreditCost: 'Raggruppato come Accept-All (rischioso), non confermato',
    notes: { 'Quote only': 'Solo su richiesta' },
  },
  emailable: {
    freeTier: '250 crediti',
    creditsExpire: 'I crediti non scadono mai',
    catchAllCreditCost: 'Segnato come Accept-All / Risky, non risolto',
    claimedAccuracy: 'Dichiara 99%',
  },
  kickbox: {
    freeTier: '100 verifiche',
    creditsExpire: 'Non pubblicato',
    catchAllCreditCost: 'Segnalato tramite un campo accept_all, non risolto',
  },
  clearout: {
    freeTier: '100 crediti',
    creditsExpire: 'I crediti non scadono mai e passano al mese successivo',
    catchAllCreditCost: 'Restituito come stato Catch-All, non confermato',
    claimedAccuracy: 'Dichiara 99%',
  },
  millionverifier: {
    freeTier: '100 crediti',
    creditsExpire: 'I crediti non scadono mai',
    catchAllCreditCost: 'Catch-All Verifier, risolve tra il 30% e il 40%, il resto è Risky',
    claimedAccuracy: 'Dichiara oltre il 99%',
  },
  debounce: {
    freeTier: '100 crediti',
    creditsExpire: 'I crediti non scadono mai e i duplicati sono gratis',
    catchAllCreditCost: '10 crediti, come prodotto separato',
    claimedAccuracy: 'Dichiara una garanzia di consegnabilità del 97,5%',
  },
  bouncer: {
    freeTier: '100 crediti',
    creditsExpire: 'I crediti non scadono mai',
    catchAllCreditCost: 'Deep Catch-All Verification, risolve i provider principali',
    claimedAccuracy: 'Dichiara oltre il 99%',
  },
}
