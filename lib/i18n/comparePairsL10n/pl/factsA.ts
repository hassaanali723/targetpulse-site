// pl facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  apollo: {
    freeTier: 'Darmowy plan z ograniczoną liczbą kredytów miesięcznie',
    creditsExpire: 'Kredyty z planu zerują się co miesiąc i nie przechodzą dalej',
    catchAllCreditCost: 'Deklaruje odróżnianie adresów prawidłowych od nieprawidłowych w domenach catch-all (91%)',
    claimedAccuracy: 'Deklaruje 91%',
    notes: { 'Per seat': 'Za użytkownika' },
  },
  hunter: {
    freeTier: '50 kredytów miesięcznie, za darmo',
    creditsExpire: 'Kredyty z planu zerują się co miesiąc',
    catchAllCreditCost: 'Oznaczane jako accept-all, bez rozstrzygnięcia',
    notes: { Enterprise: 'Enterprise' },
  },
}
