// tr facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Yayınlanmamış',
    creditsExpire: 'Kredilerin süresi satın almadan 12 ay sonra dolar',
    catchAllCreditCost: 'Accept-All (riskli) olarak gruplanır, doğrulanmaz',
    notes: { 'Quote only': 'Yalnızca teklif üzerine' },
  },
  emailable: {
    freeTier: '250 kredi',
    creditsExpire: 'Kredilerin süresi hiç dolmaz',
    catchAllCreditCost: 'Accept-All / Risky olarak işaretlenir, sonuç verilmez',
    claimedAccuracy: '%99 iddia eder',
  },
  kickbox: {
    freeTier: '100 doğrulama',
    creditsExpire: 'Yayınlanmamış',
    catchAllCreditCost: 'accept_all alanıyla işaretlenir, sonuç verilmez',
  },
  clearout: {
    freeTier: '100 kredi',
    creditsExpire: 'Kredilerin süresi hiç dolmaz ve sonraki döneme aktarılır',
    catchAllCreditCost: 'Catch-All durumu olarak döndürülür, doğrulanmaz',
    claimedAccuracy: '%99 iddia eder',
  },
  millionverifier: {
    freeTier: '100 kredi',
    creditsExpire: 'Kredilerin süresi hiç dolmaz',
    catchAllCreditCost: 'Catch-All Verifier, %30 ila %40 için sonuç verir, geri kalanı Risky',
    claimedAccuracy: "%99'un üzerinde iddia eder",
  },
  debounce: {
    freeTier: '100 kredi',
    creditsExpire: 'Kredilerin süresi hiç dolmaz ve yinelenen adresler ücretsizdir',
    catchAllCreditCost: '10 kredi, ayrı bir ürün olarak',
    claimedAccuracy: "%97,5'lik bir teslim edilebilirlik garantisi iddia eder",
  },
  bouncer: {
    freeTier: '100 kredi',
    creditsExpire: 'Kredilerin süresi hiç dolmaz',
    catchAllCreditCost: 'Deep Catch-All Verification, büyük sağlayıcılarda sonuç verir',
    claimedAccuracy: "%99'un üzerinde iddia eder",
  },
}
