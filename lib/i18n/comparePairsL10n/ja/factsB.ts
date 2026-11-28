// ja facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
// Translated from lib/competitorPricing.ts (2026-11-28).
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: '公開されていません',
    creditsExpire: 'クレジットは購入から12か月で失効します',
    catchAllCreditCost: 'Accept-All（リスクあり）に分類され、存在は確認されません',
    notes: { 'Quote only': '見積もりのみ' },
  },
  emailable: {
    freeTier: '250クレジット',
    creditsExpire: 'クレジットに有効期限はありません',
    catchAllCreditCost: 'Accept-All／Risky（リスクあり）と表示され、結果は出ません',
    claimedAccuracy: '99%と主張',
  },
  kickbox: {
    freeTier: '100件の検証',
    creditsExpire: '公開されていません',
    catchAllCreditCost: 'accept_allフィールドでフラグを付けるのみで、結果は出ません',
  },
  clearout: {
    freeTier: '100クレジット',
    creditsExpire: 'クレジットに有効期限はなく、繰り越されます',
    catchAllCreditCost: '「Catch-All」というステータスで返され、存在は確認されません',
    claimedAccuracy: '99%と主張',
  },
  millionverifier: {
    freeTier: '100クレジット',
    creditsExpire: 'クレジットに有効期限はありません',
    catchAllCreditCost: 'Catch-All Verifierで30〜40%に結果を出し、残りはRisky（リスクあり）',
    claimedAccuracy: '99%以上と主張',
  },
  debounce: {
    freeTier: '100クレジット',
    creditsExpire: 'クレジットに有効期限はなく、重複アドレスは無料です',
    catchAllCreditCost: '別製品として10クレジット',
    claimedAccuracy: '97.5%の到達率の保証を主張',
  },
  bouncer: {
    freeTier: '100クレジット',
    creditsExpire: 'クレジットに有効期限はありません',
    catchAllCreditCost: 'Deep Catch-All Verificationで、主要プロバイダーのアドレスに結果を出します',
    claimedAccuracy: '99%超と主張',
  },
}
