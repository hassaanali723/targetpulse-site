// pl facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Nie opublikowano',
    creditsExpire: 'Kredyty wygasają 12 miesięcy po zakupie',
    catchAllCreditCost: 'Grupowane jako Accept-All (ryzykowne), bez potwierdzenia',
    notes: { 'Quote only': 'Na zapytanie' },
  },
  emailable: {
    freeTier: '250 kredytów',
    creditsExpire: 'Kredyty nigdy nie wygasają',
    catchAllCreditCost: 'Oznaczane jako Accept-All / Risky, bez rozstrzygnięcia',
    claimedAccuracy: 'Deklaruje 99%',
  },
  kickbox: {
    freeTier: '100 weryfikacji',
    creditsExpire: 'Nie opublikowano',
    catchAllCreditCost: 'Oznaczane polem accept_all, bez rozstrzygnięcia',
  },
  clearout: {
    freeTier: '100 kredytów',
    creditsExpire: 'Kredyty nigdy nie wygasają i przechodzą na kolejny okres',
    catchAllCreditCost: 'Zwracane ze statusem Catch-All, bez potwierdzenia',
    claimedAccuracy: 'Deklaruje 99%',
  },
  millionverifier: {
    freeTier: '100 kredytów',
    creditsExpire: 'Kredyty nigdy nie wygasają',
    catchAllCreditCost: 'Catch-All Verifier, rozstrzyga od 30 do 40%, reszta jako Risky',
    claimedAccuracy: 'Deklaruje ponad 99%',
  },
  debounce: {
    freeTier: '100 kredytów',
    creditsExpire: 'Kredyty nigdy nie wygasają, a duplikaty są bezpłatne',
    catchAllCreditCost: '10 kredytów, jako osobny produkt',
    claimedAccuracy: 'Deklaruje gwarancję dostarczalności 97,5%',
  },
  bouncer: {
    freeTier: '100 kredytów',
    creditsExpire: 'Kredyty nigdy nie wygasają',
    catchAllCreditCost: 'Deep Catch-All Verification, rozstrzyga adresy u dużych dostawców',
    claimedAccuracy: 'Deklaruje ponad 99%',
  },
}
