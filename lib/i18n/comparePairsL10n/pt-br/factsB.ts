// pt-br facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Não publicado',
    creditsExpire: 'Os créditos expiram 12 meses após a compra',
    catchAllCreditCost: 'Agrupado como Accept-All (arriscado), sem confirmação',
    notes: { 'Quote only': 'Só sob consulta' },
  },
  emailable: {
    freeTier: '250 créditos',
    creditsExpire: 'Os créditos nunca expiram',
    catchAllCreditCost: 'Marcado como Accept-All / Risky, não resolvido',
    claimedAccuracy: 'Declara 99%',
  },
  kickbox: {
    freeTier: '100 verificações',
    creditsExpire: 'Não publicado',
    catchAllCreditCost: 'Sinalizado por um campo accept_all, não resolvido',
  },
  clearout: {
    freeTier: '100 créditos',
    creditsExpire: 'Os créditos nunca expiram e acumulam',
    catchAllCreditCost: 'Devolvido com o status Catch-All, sem confirmação',
    claimedAccuracy: 'Declara 99%',
  },
  millionverifier: {
    freeTier: '100 créditos',
    creditsExpire: 'Os créditos nunca expiram',
    catchAllCreditCost: 'Catch-All Verifier, resolve de 30% a 40%, o resto fica como Risky',
    claimedAccuracy: 'Declara mais de 99%',
  },
  debounce: {
    freeTier: '100 créditos',
    creditsExpire: 'Os créditos nunca expiram, e os duplicados são grátis',
    catchAllCreditCost: '10 créditos, como produto separado',
    claimedAccuracy: 'Declara uma garantia de entregabilidade de 97,5%',
  },
  bouncer: {
    freeTier: '100 créditos',
    creditsExpire: 'Os créditos nunca expiram',
    catchAllCreditCost: 'Deep Catch-All Verification, resolve os grandes provedores',
    claimedAccuracy: 'Declara mais de 99%',
  },
}
