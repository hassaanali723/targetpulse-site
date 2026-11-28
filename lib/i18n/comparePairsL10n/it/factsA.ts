// it facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  hunter: {
    freeTier: '50 crediti al mese, gratis',
    creditsExpire: 'I crediti del piano si azzerano ogni mese',
    catchAllCreditCost: 'Segnalato come accept-all, non risolto',
    notes: { Enterprise: 'Enterprise' },
  },
  apollo: {
    freeTier: 'Piano gratuito con crediti mensili limitati',
    creditsExpire: 'I crediti del piano si azzerano ogni mese e non passano al mese successivo',
    catchAllCreditCost: 'Dichiara di distinguere gli indirizzi validi da quelli non validi sui catch-all (91%)',
    claimedAccuracy: 'Dichiara 91%',
    notes: { 'Per seat': 'Per utente' },
  },
}
