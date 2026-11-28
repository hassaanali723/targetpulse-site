// ko facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
// Translated from lib/competitorPricing.ts (2026-11-28). Terms follow
// SEO-Plan/i18n-batch4-ko-terminology.md and lib/i18n/altBrands/ko/facts.ts.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: '공개되지 않음',
    creditsExpire: '크레딧은 구매 후 12개월이 지나면 만료됩니다',
    catchAllCreditCost: 'Accept-All(위험)로 분류, 확인하지 않음',
    notes: { 'Quote only': '견적 문의' },
  },
  emailable: {
    freeTier: '크레딧 250개',
    creditsExpire: '크레딧에 유효기간이 없습니다',
    catchAllCreditCost: 'Accept-All 또는 Risky로 표시, 결과 없음',
    claimedAccuracy: '99% 주장',
  },
  kickbox: {
    freeTier: '검증 100회',
    creditsExpire: '공개되지 않음',
    catchAllCreditCost: 'accept_all 필드로 표시, 결과 없음',
  },
  clearout: {
    freeTier: '크레딧 100개',
    creditsExpire: '크레딧에 유효기간이 없으며 이월됩니다',
    catchAllCreditCost: 'Catch-All 상태로 반환, 확인하지 않음',
    claimedAccuracy: '99% 주장',
  },
  millionverifier: {
    freeTier: '크레딧 100개',
    creditsExpire: '크레딧에 유효기간이 없습니다',
    catchAllCreditCost: 'Catch-All Verifier로 30~40%에 결과, 나머지는 Risky',
    claimedAccuracy: '99% 이상 주장',
  },
  debounce: {
    freeTier: '크레딧 100개',
    creditsExpire: '크레딧에 유효기간이 없으며, 중복 주소는 무료입니다',
    catchAllCreditCost: '별도 상품으로 크레딧 10개',
    claimedAccuracy: '도달률 97.5% 보장 주장',
  },
  bouncer: {
    freeTier: '크레딧 100개',
    creditsExpire: '크레딧에 유효기간이 없습니다',
    catchAllCreditCost: 'Deep Catch-All Verification으로 주요 메일 서비스 주소에 결과',
    claimedAccuracy: '99%가 넘는 정확도 주장',
  },
}
