// pt-br facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
// Hunter already has pt-br facts in lib/i18n/alternativesL10n.ts, so only Apollo is added here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  apollo: {
    freeTier: 'Plano grátis com créditos mensais limitados',
    creditsExpire: 'Os créditos do plano zeram todo mês, sem acúmulo',
    catchAllCreditCost: 'Diz separar válidos de inválidos em catch-all (91%)',
    claimedAccuracy: 'Declara 91%',
    notes: { 'Per seat': 'Por usuário' },
  },
}
