// tr facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  hunter: {
    freeTier: "Ayda 50 kredi, ücretsiz",
    creditsExpire: "Paket kredileri her ay sıfırlanır",
    catchAllCreditCost: "Accept-all olarak işaretlenir, sonuç verilmez",
    notes: { Enterprise: "Enterprise" },
  },
  apollo: {
    freeTier: "Sınırlı aylık kredi içeren ücretsiz paket",
    creditsExpire: "Paket kredileri her ay sıfırlanır, sonraki aya aktarılmaz",
    catchAllCreditCost: "Catch-all adreslerde geçerli ve geçersizi ayırdığını iddia eder (%91)",
    claimedAccuracy: "%91 iddia eder",
    notes: { 'Per seat': "Kullanıcı başına" },
  },
}
