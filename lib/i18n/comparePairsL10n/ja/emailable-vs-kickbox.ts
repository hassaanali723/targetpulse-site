// ja emailable-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Emailable vs Kickbox：メールアドレス検証ツールの比較 | Giggal.ai',
  metaDescription:
    'Emailable vs Kickbox：10,000件から100万件までの料金、アクセプトオールのアドレスへの対応、ゲートウェイの検出、無料クレジット、有効期限を比べます。3つ目の選択肢としてGiggal.aiも紹介します。',
  ogTitle: 'Emailable vs Kickbox：一括検証ツールか開発者向けAPIか',
  intro:
    'Emailableは高速な一括のメールアドレス検証ツールで、無料クレジット250件と、およそ90の連携があります。Kickboxは開発者向けの検証ツールで、リアルタイムAPIと、アドレスごとのSendexスコアがあります。どちらもメールアドレス検証専用のツールで、1回払いのクレジットを販売しています。このEmailable vs Kickboxのページでは、料金、アクセプトオール（accept-all）のアドレスへの対応、無料クレジット、有効期限を比べます。',
  giggalTop:
    'EmailableはアクセプトオールのアドレスをRisky（リスクあり）と表示し、Kickboxはフラグを付けます。そのため、どちらもキャッチオールドメインでは実際の結果を返しません。Giggal.aiは結果を返し、料金は1件1クレジット、10,000件でUS$9.90です。',
  sections: [
    {
      heading: 'Emailableは一括のリスト、KickboxはAPIが中心',
      paragraphs: [
        'Emailableは、高速な一括検証のために作られています。ネイティブ連携はおよそ90あります。正確性は99%と主張しており、これはベンダー自身の数値です。',
        'Kickboxは開発者向けに作られています。リアルタイムのエンドポイントとドキュメントは、アプリや登録フォームの中でのチェックを想定しています。各結果にはSendexスコアが付きます。これは、アドレスごとの到達率の評価です。',
        'Kickboxのネイティブ連携は、SendGrid、Mailchimp、ActiveCampaignなどのメール配信プラットフォームが中心です。Kickboxは正確性の主張を公開していません。',
      ],
    },
    {
      heading: 'Emailable vs Kickbox：アクセプトオールのアドレスとゲートウェイの背後のアドレス',
      paragraphs: [
        'アクセプトオールのドメインは、どのアドレス宛てのメールも受け付けます。そのため、メールボックスそのものは確認されないままです。',
        'Emailableは、こうしたアドレスをRiskyと表示し、確認はしません。Kickboxはaccept_allフィールドを返し、こちらもメールボックスは確認しないままにします。',
        'Emailableは、Proofpoint、Mimecast、Barracudaなどのセキュアメールゲートウェイの検出を公表しています。こうしたアドレスにはフラグを付けるだけで、結果は出しません。Kickboxは、ゲートウェイへの対応を公表していません。',
      ],
      giggalEdgeLabel: 'Giggal.aiでのこうしたアドレスの扱い：',
      giggalEdge:
        'Giggal.aiは、キャッチオールドメインのアドレスに配信可能か配信不可かの結果を返し、料金は1件1クレジットです。名称を公開している15のセキュアメールゲートウェイについては、フラグを付けるだけでなく、その背後で検証します。',
    },
    {
      heading: 'Emailable vs Kickboxの料金：10,000件から100万件まで',
      paragraphs: [
        'Emailableは10,000件でUS$60、100,000件でUS$420、100万件でUS$2,100です。最小のパックは5,000件でUS$38です。',
        'Kickboxは10,000件でUS$70、100,000件でUS$500、100万件でUS$2,999です。最初のパックは500件でUS$5です。',
        'どちらのベンダーも、不明の結果には課金しません。Emailableは、重複したアドレスにも課金しません。',
      ],
      giggalEdgeLabel: '件数ごとのGiggal.aiの料金：',
      giggalEdge:
        'Giggal.aiは、10,000件でUS$9.90、100,000件でUS$76、100万件でUS$680と掲載しています。従量課金で、サブスクリプションはありません。',
    },
    {
      heading: 'EmailableとKickboxの無料クレジットと有効期限',
      paragraphs: [
        'Emailableは無料クレジット250件を付け、有料のクレジットに有効期限はありません。Kickboxは無料の検証100件を付けます。',
        'Kickboxは、クレジットの有効期限のポリシーを公開していません。大きなパックを買う前に、Kickboxに確認してください。',
      ],
      giggalEdgeLabel: 'Giggal.aiでの無料テスト：',
      giggalEdge:
        'Giggal.aiでは、クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードにも使えます。購入したクレジットに有効期限はありません。',
    },
    {
      heading: 'EmailableとKickboxのどちらの検証ツールを選ぶか',
      paragraphs: [
        '大きなリストを一括でクリーニングし、最初に大きめの無料枠が欲しいなら、Emailableを選んでください。',
        '自社のコードの中でAPIを通じて検証を行うなら、Kickboxを選んでください。',
        'B2Bのリストなら、キャッチオールドメインにある連絡先がどれだけあるかを確認してください。そのうえで、選ぶ前に、[キャッチオールドメインの検証](/catch-all-verification)に対応したツールでサンプルをチェックしてください。',
      ],
    },
  ],
  faqs: [
    {
      q: 'EmailableはKickboxより優れていますか？',
      a: 'それぞれ合う用途が違います。Emailableには、無料クレジット250件と、およそ90の連携があります。Kickboxには、Sendexスコア付きの開発者向けAPIと、無料の検証100件があります。',
    },
    {
      q: 'EmailableとKickboxの10,000件の料金はいくらですか？',
      a: 'Emailableは10,000件でUS$60、KickboxはUS$70です。Giggal.aiは同じ件数でUS$9.90です。',
    },
    {
      q: 'EmailableとKickboxの100万件の料金はいくらですか？',
      a: '100万件では、EmailableはUS$2,100、KickboxはUS$2,999と掲載しています。Giggal.aiはUS$680と掲載しています。',
    },
    {
      q: 'EmailableやKickboxは、不明の結果に課金しますか？',
      a: 'どちらも課金しません。Emailableは重複にも課金しません。Giggal.aiも、不明の結果にはクレジットを返却します。',
    },
    {
      q: 'EmailableやKickboxのクレジットには有効期限がありますか？',
      a: 'Emailableのクレジットに有効期限はありません。Kickboxは、料金ページにクレジットの有効期限のルールを記載していません。',
    },
    {
      q: 'Giggal.aiをEmailableやKickboxと比べるには、どうすればよいですか？',
      a: '無料登録すると、クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードに使えます。同じリストをアップロードし、Riskyの行とアクセプトオールの行を比べてください。',
    },
  ],
}

export default content
