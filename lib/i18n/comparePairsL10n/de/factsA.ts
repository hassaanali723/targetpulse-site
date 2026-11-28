// de facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
// Hunter already has German facts in lib/i18n/alternativesL10n.ts, so only Apollo is added.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

const NB = ' ' // no-break space before the percent sign: 91 %

export const FACTS: Record<string, AltFacts> = {
  apollo: {
    freeTier: 'Kostenloser Plan mit begrenzten Credits pro Monat',
    creditsExpire: 'Plan-Credits werden jeden Monat zurückgesetzt, ohne Übertragung',
    catchAllCreditCost: `Gibt an, auf Catch-all-Domains gültig und ungültig zu unterscheiden (91${NB}%)`,
    claimedAccuracy: `Gibt 91${NB}% an`,
    notes: { 'Per seat': 'Pro Nutzer' },
  },
}
