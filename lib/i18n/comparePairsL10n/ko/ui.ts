// ko labels for the compare page (writer A).
// Terms follow SEO-Plan/i18n-batch4-ko-terminology.md: 캐치올, 보안 이메일
// 게이트웨이, 전송 가능 / 전송 불가, 크레딧, 종량제, 합니다체.
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

export const UI: CompareL10nUi | null = {
  topLabel: '비교할 세 번째 선택지',
  topHeading: 'Giggal.ai: 캐치올 주소와 게이트웨이 뒤의 주소를 위한 이메일 검증 도구',
  topFallback:
    '리스트가 이미 있고 검사만 필요하다면, Giggal.ai가 이메일 10,000개당 US$9.90에 검증합니다. 구독은 없습니다.',
  topBullets: [
    '캐치올 주소에 전송 가능 또는 전송 불가 결과, 주소 1개에 크레딧 1개',
    'Proofpoint, Mimecast 같은 보안 이메일 게이트웨이 15종 뒤의 주소 검사',
    '이메일 10,000개에 US$9.90, 종량제. 크레딧 유효기간 없음',
    '신용카드 없이 무료 크레딧 1,000개, 대량 업로드에 사용 가능',
  ],
  topCta: '이메일 1,000개 무료로 검증하기',
  promoHeading: 'Giggal.ai로 리스트 검증하기',
  promo:
    'Giggal.ai는 캐치올 주소에 전송 가능 또는 전송 불가 결과를 돌려주며, 주소 1개에 크레딧 1개입니다. 보안 이메일 게이트웨이 15종 뒤의 주소도 검증합니다. 가격은 이메일 10,000개에 US$9.90이며, 크레딧에 유효기간이 없습니다.',
  categories: {
    'Pure verifier': '검증 전용 도구',
    'Catch-all specialist': '캐치올 검증 전문 도구',
    'Enterprise suite': '엔터프라이즈 도구 모음',
    'ESP auto-cleaner': 'ESP 자동 리스트 정리 도구',
    'Finder & outreach platform': '이메일 찾기 및 아웃리치 플랫폼',
    'Sales intelligence platform': '세일즈 인텔리전스 플랫폼',
  },
}
