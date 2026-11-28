// ko facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
// Wording matches lib/i18n/altBrands/ko/facts.ts and the snovio ko entry in
// lib/i18n/alternativesL10n.ts. Hunter's claimedAccuracy is "-" in English, so it is skipped.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  hunter: {
    freeTier: '매월 무료 크레딧 50개',
    creditsExpire: '요금제 크레딧은 매월 초기화됩니다',
    catchAllCreditCost: 'accept-all로 표시만 하고 결과 없음',
    notes: { Enterprise: 'Enterprise' },
  },
  apollo: {
    freeTier: '월 크레딧이 제한된 무료 요금제',
    creditsExpire: '요금제 크레딧은 매월 초기화되며, 이월되지 않습니다',
    catchAllCreditCost: '캐치올 도메인에서 유효와 무효를 구별한다고 주장(91%)',
    claimedAccuracy: '91% 주장',
    notes: { 'Per seat': '사용자당 요금' },
  },
}
