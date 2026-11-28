// es facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
// Hunter already has es facts in lib/i18n/alternativesL10n.ts, so only apollo is here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  apollo: {
    freeTier: 'Plan gratuito con créditos mensuales limitados',
    creditsExpire: 'Los créditos del plan se reinician cada mes, sin acumulación',
    catchAllCreditCost: 'Dice distinguir válido de no válido en catch-all (91%)',
    claimedAccuracy: 'Declara 91%',
    notes: { 'Per seat': 'Por usuario' },
  },
}
