// ja millionverifier-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'MillionVerifier vs Kickbox：料金とキャッチオールメール | Giggal.ai',
  metaDescription:
    'MillionVerifier vs Kickbox：100万件までの一括の料金、キャッチオールメールへの対応、バウンスの保証、無料クレジット、APIへの注力を比べます。3つ目の選択肢としてGiggal.aiも紹介します。',
  ogTitle: 'MillionVerifier vs Kickbox：大量処理の料金か開発者向けAPIか',
  intro:
    'MillionVerifierは大量処理向けのメールアドレス検証ツールで、表示料金が低く、バウンスの保証があります。Kickboxは開発者向けの検証ツールで、リアルタイムAPIとSendexスコアがあります。どちらも1回払いのクレジットを販売し、不明の結果には課金しません。このMillionVerifier vs Kickboxのページでは、料金、キャッチオールドメインへの対応、無料クレジット、クレジットのルールを比べます。',
  giggalTop:
    'MillionVerifierもKickboxも、セキュアメールゲートウェイの背後での検証を公表していません。Giggal.aiは、名称を公開している15のゲートウェイの背後でチェックし、キャッチオールドメインのアドレスに配信可能か配信不可かの結果を返します。料金は1件1クレジットです。',
  sections: [
    {
      heading: 'MillionVerifierは大量処理向け、Kickboxは開発者向け',
      paragraphs: [
        'MillionVerifierは、低い公開料金で検証を販売しており、100万件でUS$449です。ISO 27001の認証を取得しています。正確性は99%以上と主張しており、これは自社の数値です。',
        'Kickboxは重点が違います。リアルタイムのエンドポイントとドキュメントは、開発者向けに作られています。各アドレスにはSendexスコアが付き、連携はSendGrid、Mailchimp、ActiveCampaignに対応しています。',
        'Kickboxは正確性の主張を公開していません。そのため、MillionVerifierの数値と比べられるベンダーの数値はありません。',
      ],
    },
    {
      heading: 'MillionVerifier vs Kickbox：キャッチオールドメインのアドレスへの対応',
      paragraphs: [
        'キャッチオールドメインのサーバーは、そのドメインのすべてのアドレス宛てのメールを受け付けます。そのため、実際のメールボックスが存在するかがわかりません。',
        'MillionVerifierには、別のCatch-All Verifierがあります。こうしたアドレスのおよそ30〜40%に結果を出し、残りをRisky（リスクあり）と表示するとされています。リスクありやキャッチオールドメインの結果には課金しません。',
        'LeadMagicが2026年2月に行ったテストでは、MillionVerifierはキャッチオールドメインのアドレスの5%に結果を出しました。これは測定された中で最も低い数値です。LeadMagicは競合する検証ツールを販売しているため、これはベンダーによるテストです。',
        'Kickboxは、こうしたアドレスにaccept_allフィールドでフラグを付け、結果は出しません。どちらのベンダーも、ゲートウェイの背後での検証を公表していません。',
      ],
      giggalEdgeLabel: 'Giggal.aiのキャッチオールドメインとゲートウェイへの対応：',
      giggalEdge:
        'Giggal.aiは、キャッチオールドメインのアドレスに配信可能か配信不可かの結果を返し、料金は1件1クレジットです。BarracudaやMimecastなど、名称を公開している15のゲートウェイの背後でも検証します。',
    },
    {
      heading: 'MillionVerifier vs Kickboxの料金',
      paragraphs: [
        'MillionVerifierは10,000件でUS$39、100,000件でUS$149、100万件でUS$449です。最小のパッケージは10,000件のパックです。',
        'Kickboxは10,000件でUS$70、100,000件でUS$500、100万件でUS$2,999と掲載しています。500件US$5から始められます。',
        '不明の結果は、どちらのツールでも無料です。MillionVerifierは、リスクありやキャッチオールドメインの結果にも課金しません。',
      ],
      giggalEdgeLabel: 'Giggal.aiの料金：',
      giggalEdge:
        'Giggal.aiは10,000件でUS$9.90、100,000件でUS$76、100万件でUS$680です。キャッチオールドメインのアドレスにも、同じ1クレジットで実際の結果を返します。',
    },
    {
      heading: '無料クレジット、有効期限、MillionVerifierのバウンスの保証',
      paragraphs: [
        'MillionVerifierは無料クレジット100件を付け、クレジットに有効期限はありません。Kickboxは、新しいユーザーに無料の検証100件を付けます。',
        'Kickboxは、クレジットの有効期限のルールを公開していません。MillionVerifierは、ハードバウンス率が4%を超えた場合の返金保証を提供しています。',
      ],
      giggalEdgeLabel: 'Giggal.aiの無料クレジット：',
      giggalEdge:
        'Giggal.aiでは、クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードにも使えます。クレジットに有効期限はありません。',
    },
    {
      heading: 'MillionVerifierとKickboxのどちらを選ぶか',
      paragraphs: [
        '大きなリストを検証し、メールアドレス1件あたりの単価を最も重視するなら、MillionVerifierを選んでください。',
        '開発者が、ドキュメントの整ったリアルタイムAPIと、アドレスごとのスコアを必要としているなら、Kickboxを選んでください。',
        'B2Bのリストでは、各ツールがRiskyやアクセプトオールとして返すアドレスの割合を確認してください。[MillionVerifierの代替ツール](/millionverifier-alternative)のページでは、その割合が、使える連絡先1件あたりのコストをどう変えるかを説明しています。',
      ],
    },
  ],
  faqs: [
    {
      q: 'MillionVerifierはKickboxより優れていますか？',
      a: '対象とする購入者が違います。MillionVerifierは100万件でUS$449と掲載し、バウンスの保証を提供しています。Kickboxは100万件でUS$2,999と掲載し、開発者向けAPIに注力しています。',
    },
    {
      q: 'MillionVerifierとKickboxの10,000件の料金はいくらですか？',
      a: '10,000件では、MillionVerifierはUS$39、KickboxはUS$70です。Giggal.aiはUS$9.90です。',
    },
    {
      q: 'MillionVerifierとKickboxは、キャッチオールメールをどう扱いますか？',
      a: 'MillionVerifierはCatch-All Verifierを使い、Kickboxはこうしたアドレスにaccept_allフィールドでフラグを付けます。競合ベンダーのLeadMagicによるテストでは、MillionVerifierはキャッチオールドメインのアドレスの5%に結果を出しました。',
    },
    {
      q: 'MillionVerifierやKickboxは、不明の結果に課金しますか？',
      a: 'どちらも不明の結果には課金しません。MillionVerifierは、リスクありやキャッチオールドメインの結果にも課金しません。',
    },
    {
      q: 'MillionVerifierとKickboxのクレジットには有効期限がありますか？',
      a: 'MillionVerifierのクレジットに有効期限はありません。Kickboxは、有効期限のポリシーを公開していません。Giggal.aiのクレジットに有効期限はありません。',
    },
    {
      q: '1,000件のメールアドレスでGiggal.aiを無料で試せますか？',
      a: 'はい。Giggal.aiでは、クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードにも使えます。B2Bのサンプルをアップロードし、キャッチオールドメインの結果をMillionVerifierやKickboxと比べてください。',
    },
  ],
}

export default content
