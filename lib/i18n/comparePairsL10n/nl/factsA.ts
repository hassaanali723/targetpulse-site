// nl facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  apollo: {
    freeTier: 'Een gratis plan met een beperkt aantal credits per maand',
    creditsExpire: 'Credits van het plan worden elke maand gereset, zonder doorschuiven',
    catchAllCreditCost: 'Claimt geldig en ongeldig te onderscheiden bij catch-all (91%)',
    claimedAccuracy: 'Claimt 91%',
    notes: { 'Per seat': 'Per gebruiker' },
  },
  hunter: {
    freeTier: '50 gratis credits per maand',
    creditsExpire: 'Credits van het plan worden elke maand gereset',
    catchAllCreditCost: 'Gemarkeerd als accept-all, niet opgelost',
    notes: { Enterprise: 'Enterprise' },
  },
}
