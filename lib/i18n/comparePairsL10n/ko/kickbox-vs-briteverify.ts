// ko kickbox-vs-briteverify. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Kickbox vs BriteVerify: API, 요금, 캐치올 비교 | Giggal.ai',
  metaDescription:
    'Kickbox vs BriteVerify: 개발자용 API 검증 도구와 Validity의 엔터프라이즈 도구를 비교합니다. 요금, 캐치올 표시, 무료 크레딧, 유효기간과 Giggal.ai도 함께 봅니다.',
  ogTitle: 'Kickbox vs BriteVerify: 개발자용 API와 엔터프라이즈 도구 모음',
  intro:
    'Kickbox는 실시간 API와 주소별 Sendex 점수를 갖춘 개발자 중심 이메일 검증 도구입니다. BriteVerify는 Validity의 검증 도구이며, 엔터프라이즈 이메일 도달률 도구 모음 안에서 높은 처리량을 내도록 만들어졌습니다. 두 도구 모두 발송 전에 주소가 메일을 받을 수 있는지 확인합니다. 이 Kickbox vs BriteVerify 비교에서는 요금, 캐치올(catch-all) 처리, 무료 크레딧, 크레딧 규칙을 다룹니다.',
  giggalTop:
    'Kickbox는 accept-all(모든 주소 수신) 주소를 표시하고, BriteVerify는 위험으로 분류합니다. 그래서 두 도구 모두 이런 메일함을 확인하지 않습니다. Giggal.ai는 캐치올 주소에 전송 가능 또는 전송 불가 결과를 돌려주며, 주소 1개에 크레딧 1개, 이메일 10,000개에 US$9.90입니다.',
  sections: [
    {
      heading: 'Kickbox는 개발자용, BriteVerify는 Validity 고객용',
      paragraphs: [
        'Kickbox의 중심은 API입니다. 문서가 잘 갖춰진 실시간 검증 엔드포인트를 제공합니다. 각 주소에는 Sendex 점수도 붙습니다. 주소가 메일을 받을 가능성을 나타내는 등급입니다.',
        'Kickbox의 기본 연동은 SendGrid, Mailchimp, ActiveCampaign 같은 이메일 플랫폼을 다룹니다.',
        'BriteVerify는 Validity의 이메일 도달률 도구 모음 안에 있습니다. Validity는 메일 서비스 제공 업체와 긴밀한 관계를 맺고 있으며, 큰 데이터 네트워크를 갖추고 있습니다. BriteVerify는 실시간, 배치, API 검증으로 1분에 약 4,000개 주소를 검사합니다.',
        'Kickbox는 가입 양식에 검사를 넣는 제품팀에 맞습니다. BriteVerify는 이미 Validity를 쓰는 대규모 발신자에게 맞습니다.',
      ],
    },
    {
      heading: 'Kickbox vs BriteVerify: 캐치올 주소와 게이트웨이 주소',
      paragraphs: [
        '어떤 도메인은 실제 주소든 아니든 모든 주소로 오는 메일을 받습니다. 이런 캐치올 도메인에서는 특정 메일함이 존재하는지 알 수 없습니다.',
        'Kickbox는 결과와 함께 accept_all 필드를 돌려줍니다. 이런 도메인에서는 이 플래그를 설정하고, 메일함은 확인하지 않은 채로 둡니다.',
        'BriteVerify는 이런 주소를 “Accept-All” 그룹에 넣고 위험으로 취급합니다. 이 도구도 메일함을 확인하지 않습니다.',
        '두 업체 모두 보안 이메일 게이트웨이(SEG) 뒤의 주소를 검증한다고 밝히지 않습니다.',
      ],
      giggalEdgeLabel: 'Giggal.ai가 다른 점:',
      giggalEdge:
        'Giggal.ai는 캐치올 주소에 전송 가능 또는 전송 불가 결과를 돌려줍니다. Proofpoint, Barracuda 같은 이름을 밝힌 게이트웨이 15종 뒤의 주소도 검사합니다.',
    },
    {
      heading: 'Kickbox vs BriteVerify 요금',
      paragraphs: [
        'Kickbox는 1회 결제 고정 가격표를 공개합니다. 이메일 10,000개에 US$70, 100,000개에 US$500, 100만 개에 US$2,999입니다. 가장 작은 팩은 이메일 500개에 US$5입니다.',
        'BriteVerify의 현재 요금 페이지는 견적을 요청하도록 안내합니다. Validity가 마지막으로 공개한 묶음 가격은 이메일 5,000개에 US$40부터였습니다. 10,000개에 US$80, 100,000개에 US$600이었고, 100만 개 구간은 견적 문의만 가능했습니다.',
        'Kickbox는 “알 수 없음” 결과에 과금하지 않습니다. BriteVerify는 이에 대한 규칙을 공개하지 않습니다.',
      ],
      giggalEdgeLabel: '같은 수량의 Giggal.ai 요금:',
      giggalEdge:
        'Giggal.ai는 10,000개에 US$9.90, 100,000개에 US$76, 1,000,000개에 US$680입니다. “알 수 없음” 결과는 크레딧이 환불됩니다.',
    },
    {
      heading: 'Kickbox와 BriteVerify의 무료 검증과 크레딧 유효기간',
      paragraphs: [
        'Kickbox는 처음에 무료 검증 100회를 줍니다. BriteVerify는 무료 제공량을 공개하지 않습니다.',
        'BriteVerify 크레딧은 구매 후 12개월이 지나면 만료됩니다. Kickbox는 크레딧 유효기간 정책을 공개하지 않으므로, 큰 팩을 사기 전에 문의하십시오.',
      ],
      giggalEdgeLabel: 'Giggal.ai의 무료 크레딧:',
      giggalEdge:
        'Giggal.ai는 신용카드 없이 무료 크레딧 1,000개를 드리며, 대량 업로드에도 쓸 수 있습니다. 구매한 크레딧에는 유효기간이 없습니다.',
    },
    {
      heading: 'Kickbox와 BriteVerify 중 무엇을 고를까',
      paragraphs: [
        '자사 제품에 API로 검증을 넣는다면 Kickbox를 고르십시오. Sendex 점수와 문서가 주요 강점입니다.',
        '회사가 Validity를 표준으로 쓰고 엔터프라이즈 지원이 필요하다면 BriteVerify를 고르십시오. 현재 가격은 영업팀과 상담해야 받을 수 있습니다.',
        '캠페인 전에 리스트만 정리하면 된다면, 일반 검증 도구로 그 작업을 할 수 있습니다. [BriteVerify 대안](/briteverify-alternative)이 같은 accept-all 행을 어떻게 처리하는지 확인해 보십시오.',
      ],
    },
  ],
  faqs: [
    {
      q: '개발자에게는 Kickbox가 BriteVerify보다 낫습니까?',
      a: 'Kickbox는 개발자 중심으로 만들어졌으며, 실시간 엔드포인트, 잘 갖춰진 문서, Sendex 점수를 제공합니다. BriteVerify도 API 검증을 제공하며, Validity의 엔터프라이즈 도구 모음 안에서 판매됩니다.',
    },
    {
      q: '이메일 100,000개에 Kickbox와 BriteVerify는 얼마입니까?',
      a: 'Kickbox는 이메일 100,000개에 US$500입니다. BriteVerify가 마지막으로 공개한 가격은 US$600이었고, 현재 페이지는 견적 문의만 받습니다. Giggal.ai는 US$76입니다.',
    },
    {
      q: '이메일 1,000,000개에 Kickbox는 BriteVerify와 비교해 얼마입니까?',
      a: 'Kickbox가 공개한 100만 개 가격은 US$2,999입니다. BriteVerify는 100만 개를 견적으로만 판매했습니다. Giggal.ai는 US$680입니다.',
    },
    {
      q: 'Kickbox나 BriteVerify 크레딧은 만료됩니까?',
      a: 'BriteVerify 크레딧은 구매 후 12개월 동안 유효합니다. Kickbox는 유효기간 정책을 공개하지 않습니다. Giggal.ai 크레딧에는 유효기간이 없습니다.',
    },
    {
      q: 'Kickbox와 BriteVerify는 캐치올 이메일을 어떻게 표시합니까?',
      a: 'Kickbox는 주소에 accept_all 플래그를 설정합니다. BriteVerify는 주소를 “Accept-All”로 분류하고 위험으로 표시합니다. 두 도구 모두 메일함을 확인하지 않습니다.',
    },
    {
      q: '고르기 전에 Giggal.ai를 시험해 볼 수 있습니까?',
      a: '네. 신용카드 없이 무료 크레딧 1,000개를 받으며, 대량 업로드에도 쓸 수 있습니다. Kickbox나 BriteVerify로 보낼 리스트를 넣고 캐치올 결과의 수를 세어 보십시오.',
    },
  ],
}

export default content
