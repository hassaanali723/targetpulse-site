// ko emailable-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Emailable vs Kickbox: 이메일 검증 도구 비교 | Giggal.ai',
  metaDescription:
    'Emailable vs Kickbox: 이메일 10,000개~1,000,000개 요금, accept-all 처리, 게이트웨이 감지, 무료 크레딧, 유효기간을 비교합니다. Giggal.ai도 세 번째 선택지로 봅니다.',
  ogTitle: 'Emailable vs Kickbox: 대량 검증 도구와 개발자용 API',
  intro:
    'Emailable은 무료 크레딧 250개와 약 90개의 연동을 갖춘 빠른 대량 이메일 검증 도구입니다. Kickbox는 실시간 API와 주소별 Sendex 점수를 갖춘 개발자 중심 검증 도구입니다. 두 도구 모두 1회 결제 크레딧을 판매하는 검증 전용 도구입니다. 이 Emailable vs Kickbox 페이지에서는 요금, accept-all(모든 주소 수신) 처리, 무료 크레딧, 유효기간을 비교합니다.',
  giggalTop:
    'Emailable은 accept-all 주소를 “Risky”로 표시하고, Kickbox는 플래그만 붙입니다. 그래서 두 도구 모두 캐치올(catch-all) 도메인에서 실제 결과를 돌려주지 않습니다. Giggal.ai는 실제 결과를 돌려주며, 주소 1개에 크레딧 1개, 이메일 10,000개에 US$9.90입니다.',
  sections: [
    {
      heading: 'Emailable은 대량 리스트, Kickbox는 API에 중점',
      paragraphs: [
        'Emailable은 빠른 대량 검증을 위해 만들어졌습니다. 기본 연동을 약 90개 제공합니다. 정확도 99%를 주장하며, 이는 판매 업체가 직접 밝힌 수치입니다.',
        'Kickbox는 개발자를 위해 만들어졌습니다. 실시간 엔드포인트와 문서는 앱이나 가입 양식 안의 검사를 대상으로 합니다. 각 결과에는 주소별 이메일 도달률 등급인 Sendex 점수가 붙습니다.',
        'Kickbox의 기본 연동은 SendGrid, Mailchimp, ActiveCampaign 같은 이메일 플랫폼에 집중합니다. Kickbox는 정확도 수치를 공개하지 않습니다.',
      ],
    },
    {
      heading: 'Emailable vs Kickbox: accept-all 주소와 게이트웨이 주소',
      paragraphs: [
        'accept-all 도메인은 어떤 주소로 오는 메일이든 받으므로, 메일함 자체는 확인되지 않은 채로 남습니다.',
        'Emailable은 이런 주소를 “Risky”로 표시하며 확인하지 않습니다. Kickbox는 accept_all 필드를 돌려주며, 이 도구도 메일함을 확인하지 않은 채로 둡니다.',
        'Emailable은 Proofpoint, Mimecast, Barracuda 같은 보안 이메일 게이트웨이(SEG)를 감지한다고 밝힙니다. 이런 주소에 결과를 내지 않고 표시만 합니다. Kickbox는 게이트웨이 지원을 밝히지 않습니다.',
      ],
      giggalEdgeLabel: 'Giggal.ai의 처리 방식:',
      giggalEdge:
        'Giggal.ai는 캐치올 주소에 전송 가능 또는 전송 불가 결과를 돌려주며, 주소 1개에 크레딧 1개입니다. 이름을 밝힌 보안 이메일 게이트웨이 15종을 표시만 하지 않고, 그 뒤의 주소를 검증합니다.',
    },
    {
      heading: 'Emailable vs Kickbox 요금: 이메일 10,000개~1,000,000개',
      paragraphs: [
        'Emailable은 이메일 10,000개에 US$60, 100,000개에 US$420, 100만 개에 US$2,100입니다. 가장 작은 팩은 이메일 5,000개에 US$38입니다.',
        'Kickbox는 이메일 10,000개에 US$70, 100,000개에 US$500, 100만 개에 US$2,999입니다. 시작 팩은 이메일 500개에 US$5입니다.',
        '두 업체 모두 “알 수 없음” 결과에 과금하지 않습니다. Emailable은 중복 주소에도 과금하지 않습니다.',
      ],
      giggalEdgeLabel: 'Giggal.ai의 수량별 요금:',
      giggalEdge:
        'Giggal.ai는 이메일 10,000개에 US$9.90, 100,000개에 US$76, 1,000,000개에 US$680입니다. 구독 없는 종량제입니다.',
    },
    {
      heading: 'Emailable과 Kickbox의 무료 크레딧과 유효기간',
      paragraphs: [
        'Emailable은 무료 크레딧 250개를 주며, 유료 크레딧에는 유효기간이 없습니다. Kickbox는 무료 검증 100회를 줍니다.',
        'Kickbox는 크레딧 유효기간 정책을 공개하지 않습니다. 큰 팩을 사기 전에 Kickbox에 확인하십시오.',
      ],
      giggalEdgeLabel: 'Giggal.ai 무료 체험:',
      giggalEdge:
        'Giggal.ai는 신용카드 없이 무료 크레딧 1,000개를 드리며, 대량 업로드에도 쓸 수 있습니다. 구매한 크레딧에는 유효기간이 없습니다.',
    },
    {
      heading: 'Emailable과 Kickbox 중 어떤 검증 도구를 고를까',
      paragraphs: [
        '큰 리스트를 대량으로 정리하고, 처음에 더 많은 무료 제공량을 원한다면 Emailable을 고르십시오.',
        '자체 코드 안에서 API로 검증을 실행한다면 Kickbox를 고르십시오.',
        'B2B 리스트라면 캐치올 도메인에 있는 연락처가 몇 개인지 확인하십시오. 그다음 고르기 전에 [캐치올 검증](/catch-all-verification)에 맞게 만든 도구로 샘플을 검사해 보십시오.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Emailable이 Kickbox보다 낫습니까?',
      a: '용도가 다릅니다. Emailable은 무료 크레딧 250개와 약 90개의 연동을 제공합니다. Kickbox는 Sendex 점수가 있는 개발자용 API와 무료 검증 100회를 제공합니다.',
    },
    {
      q: '이메일 10,000개에 Emailable과 Kickbox는 얼마입니까?',
      a: 'Emailable은 이메일 10,000개에 US$60, Kickbox는 US$70입니다. Giggal.ai는 같은 수량에 US$9.90입니다.',
    },
    {
      q: '이메일 1,000,000개에 Emailable과 Kickbox는 얼마입니까?',
      a: '100만 개 가격은 Emailable이 US$2,100, Kickbox가 US$2,999입니다. Giggal.ai는 US$680입니다.',
    },
    {
      q: 'Emailable이나 Kickbox는 “알 수 없음” 결과에 과금합니까?',
      a: '두 도구 모두 과금하지 않습니다. Emailable은 중복 주소에도 과금하지 않습니다. Giggal.ai도 “알 수 없음” 결과에 크레딧을 환불합니다.',
    },
    {
      q: 'Emailable이나 Kickbox 크레딧은 만료됩니까?',
      a: 'Emailable 크레딧에는 유효기간이 없습니다. Kickbox는 요금 페이지에 크레딧 유효기간 규칙을 밝히지 않습니다.',
    },
    {
      q: 'Giggal.ai를 Emailable이나 Kickbox와 어떻게 비교해 볼 수 있습니까?',
      a: '신용카드 없이 가입해 무료 크레딧 1,000개를 받고, 대량 업로드에 쓰십시오. 같은 리스트를 올리고 “Risky” 행과 accept-all 행을 비교해 보십시오.',
    },
  ],
}

export default content
