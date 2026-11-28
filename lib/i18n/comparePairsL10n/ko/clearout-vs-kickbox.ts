// ko clearout-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Clearout vs Kickbox: 요금과 캐치올 비교 | Giggal.ai',
  metaDescription:
    'Clearout vs Kickbox: 이메일 10,000개, 100,000개, 1,000,000개 검증 요금, 캐치올 상태, 무료 크레딧, 유효기간, 추가 도구를 비교합니다. Giggal.ai도 함께 봅니다.',
  ogTitle: 'Clearout vs Kickbox: 검증 도구 모음과 개발자용 API',
  intro:
    'Clearout은 이메일 찾기와 전화번호 검증을 함께 제공하는 이메일 검증 도구입니다. Kickbox는 개발자용 API와 Sendex 점수를 중심으로 만든 검증 전용 도구입니다. 두 도구 모두 월 요금제가 아니라 한 번 구매하는 크레딧을 판매합니다. 이 Clearout vs Kickbox 페이지에서는 요금, 캐치올(catch-all) 결과, 무료 크레딧, 각 도구가 제공하는 추가 도구를 비교합니다.',
  giggalTop:
    'Clearout은 “Catch-All” 상태를 돌려주고 Kickbox는 accept_all 플래그를 설정하며, 두 도구 모두 게이트웨이 검증을 밝히지 않습니다. Giggal.ai는 이런 주소에 전송 가능 또는 전송 불가 결과를 돌려주고, 이름을 밝힌 게이트웨이 15종 뒤의 주소도 검사합니다. 가격은 10,000개에 US$9.90부터입니다.',
  sections: [
    {
      heading: 'Clearout은 찾기와 전화번호 검사를 더하고, Kickbox는 검증에 집중',
      paragraphs: [
        'Clearout은 이메일 검사보다 많은 기능을 다룹니다. 이메일 찾기와 전화번호 검증도 포함합니다. 연동 서비스가 많고, 문서가 잘 갖춰진 API가 있습니다.',
        'Kickbox는 검증 전용 도구입니다. 문서가 잘 갖춰진 실시간 API로 주소를 검사하며, Sendex 이메일 도달률 점수도 제공합니다.',
        'Clearout은 정확도 99%를 주장하며, 무료 재검증을 제공합니다. 이 주장은 판매 업체가 직접 밝힌 것입니다. Kickbox는 정확도 수치를 공개하지 않습니다.',
      ],
    },
    {
      heading: 'Clearout과 Kickbox의 캐치올 주소 보고 방식',
      paragraphs: [
        '캐치올 도메인에서는 서버가 모든 주소를 받습니다. 일반 검사로는 해당 메일함이 존재하는지 알 수 없습니다.',
        'Clearout은 “Valid”, “Invalid”, “Catch-All”, “Unknown”의 네 가지 상태를 돌려줍니다. “Catch-All” 결과는 위험으로 표시되며, 메일함은 확인되지 않습니다.',
        'Kickbox는 전송 가능 여부 결과와 함께 accept_all 필드를 돌려줍니다. 이 플래그가 설정되면 메일함은 확인되지 않습니다.',
        '두 도구 모두 보안 이메일 게이트웨이(SEG) 뒤의 주소를 검사한다고 밝히지 않습니다.',
      ],
      giggalEdgeLabel: 'Giggal.ai의 캐치올 처리:',
      giggalEdge:
        'Giggal.ai는 캐치올 주소에 전송 가능 또는 전송 불가 결과를 돌려주며, 주소 1개에 크레딧 1개입니다. Mimecast, Proofpoint 같은 이름을 밝힌 게이트웨이 15종 뒤의 주소도 검증합니다.',
    },
    {
      heading: 'Clearout vs Kickbox 요금',
      paragraphs: [
        'Clearout은 종량제이며, 수량이 늘수록 단가가 낮아집니다. 이메일 10,000개에 US$65, 100,000개에 US$400, 100만 개에 US$1,400입니다. 첫 팩은 이메일 5,000개에 US$40입니다.',
        'Kickbox는 1회 결제 고정 팩을 판매합니다. 이메일 10,000개에 US$70, 100,000개에 US$500, 1,000,000개에 US$2,999입니다. 이메일 500개 팩은 US$5입니다.',
        'Clearout과 Kickbox 모두 “알 수 없음” 결과에는 과금하지 않습니다.',
      ],
      giggalEdgeLabel: 'Giggal.ai 가격표:',
      giggalEdge:
        'Giggal.ai는 이메일 10,000개에 US$9.90, 100,000개에 US$76, 1,000,000개에 US$680입니다. 구독도 월 요금도 없습니다.',
    },
    {
      heading: 'Clearout vs Kickbox 무료 크레딧과 유효기간',
      paragraphs: [
        'Clearout은 무료 크레딧 100개를 줍니다. Kickbox는 무료 검증 100회를 주므로, 시작 제공량은 같습니다.',
        'Clearout 크레딧에는 유효기간이 없고 이월됩니다. Kickbox는 크레딧이 만료되는지 공개하지 않습니다.',
      ],
      giggalEdgeLabel: 'Giggal.ai를 무료로 시험하기:',
      giggalEdge:
        '신용카드 없이 무료 크레딧 1,000개를 받으며, 대량 파일에도 쓸 수 있습니다. 유료 크레딧에도 유효기간이 없습니다.',
    },
    {
      heading: 'Clearout과 Kickbox 중 팀에 맞는 도구',
      paragraphs: [
        '찾기, 전화번호 검증, 이메일 검증을 한 계정에서 쓰려면 Clearout을 고르십시오.',
        '개발자가 앱이나 가입 양식에서 검증을 호출한다면 Kickbox를 고르십시오.',
        '이미 리스트가 있고 검사만 하면 된다면, 일반 검증 도구로 충분합니다. [Kickbox 대안](/kickbox-alternative) 페이지에서 Giggal.ai가 accept-all 행을 어떻게 처리하는지 볼 수 있습니다.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Clearout이 Kickbox보다 낫습니까?',
      a: 'Clearout은 이메일 찾기와 전화번호 검증을 검증과 함께 묶어 제공합니다. Kickbox는 개발자용 API와 Sendex 점수에 집중합니다. 이메일 10,000개 기준으로 Clearout은 US$65, Kickbox는 US$70입니다.',
    },
    {
      q: '이메일 1,000,000개에 Clearout과 Kickbox는 얼마입니까?',
      a: '이메일 100만 개에 Clearout은 US$1,400, Kickbox는 US$2,999입니다. Giggal.ai는 US$680입니다.',
    },
    {
      q: 'Clearout이나 Kickbox는 캐치올 이메일에 결과를 냅니까?',
      a: '두 도구 모두 메일함을 확인하지 않습니다. Clearout은 위험으로 표시된 “Catch-All” 상태를 돌려줍니다. Kickbox는 accept_all 플래그를 설정합니다.',
    },
    {
      q: 'Clearout과 Kickbox 크레딧은 만료됩니까?',
      a: 'Clearout 크레딧은 만료되지 않으며, 쓰지 않은 크레딧은 이월됩니다. Kickbox는 유효기간 정책을 공개하지 않았습니다. Giggal.ai 크레딧에는 유효기간이 없습니다.',
    },
    {
      q: 'Clearout과 Kickbox는 무료 크레딧을 몇 개 줍니까?',
      a: 'Clearout은 무료 크레딧 100개, Kickbox는 무료 검증 100회를 줍니다. Giggal.ai는 1,000개를 드립니다.',
    },
    {
      q: 'Giggal.ai에서 리스트를 무료로 검사할 수 있습니까?',
      a: '네. Giggal.ai는 신용카드 없이 무료 크레딧 1,000개를 드리며, 대량 업로드에도 쓸 수 있습니다. Clearout이나 Kickbox가 돌려준 결과와 캐치올 결과를 비교해 보십시오.',
    },
  ],
}

export default content
