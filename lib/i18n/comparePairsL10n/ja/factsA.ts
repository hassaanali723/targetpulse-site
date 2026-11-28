// ja facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  hunter: {
    freeTier: '毎月50クレジット（無料）',
    creditsExpire: 'プランのクレジットは毎月リセットされます',
    catchAllCreditCost: 'accept-allのラベルのみで、結果は出ません',
    notes: { Enterprise: 'Enterprise' },
  },
  apollo: {
    freeTier: '月間クレジットに上限のある無料プラン',
    creditsExpire: 'プランのクレジットは毎月リセットされ、繰り越しはありません',
    catchAllCreditCost: 'キャッチオールドメインで有効と無効を区別できると主張（91%）',
    claimedAccuracy: '91%と主張',
    notes: { 'Per seat': 'ユーザー単位' },
  },
}
