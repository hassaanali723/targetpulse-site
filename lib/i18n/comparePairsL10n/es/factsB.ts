// es facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'No publicado',
    creditsExpire: 'Los créditos caducan 12 meses después de la compra',
    catchAllCreditCost: 'Agrupados como Accept-All (arriesgados), sin confirmar',
    notes: { 'Quote only': 'Precio bajo petición' },
  },
  emailable: {
    freeTier: '250 créditos',
    creditsExpire: 'Los créditos no caducan nunca',
    catchAllCreditCost: 'Marcados como Accept-All o Risky, sin resolver',
    claimedAccuracy: 'Declara 99%',
  },
  kickbox: {
    freeTier: '100 verificaciones',
    creditsExpire: 'No publicado',
    catchAllCreditCost: 'Marcados con un campo accept_all, sin resolver',
  },
  clearout: {
    freeTier: '100 créditos',
    creditsExpire: 'Los créditos no caducan nunca y se acumulan',
    catchAllCreditCost: 'Se devuelve con el estado Catch-All, sin confirmar',
    claimedAccuracy: 'Declara 99%',
  },
  millionverifier: {
    freeTier: '100 créditos',
    creditsExpire: 'Los créditos no caducan nunca',
    catchAllCreditCost: 'Catch-All Verifier, resuelve entre el 30 y el 40%; el resto queda como Risky',
    claimedAccuracy: 'Declara más del 99%',
  },
  debounce: {
    freeTier: '100 créditos',
    creditsExpire: 'Los créditos no caducan nunca, y los duplicados son gratis',
    catchAllCreditCost: '10 créditos, como producto aparte',
    claimedAccuracy: 'Declara una garantía de entregabilidad del 97,5%',
  },
  bouncer: {
    freeTier: '100 créditos',
    creditsExpire: 'Los créditos no caducan nunca',
    catchAllCreditCost: 'Deep Catch-All Verification, resuelve los grandes proveedores',
    claimedAccuracy: 'Declara más del 99%',
  },
}
