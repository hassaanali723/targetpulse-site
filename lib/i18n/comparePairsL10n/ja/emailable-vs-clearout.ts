// ja emailable-vs-clearout. Translated from lib/comparePairs/batch3D.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Emailable vs Clearout：料金とキャッチオールメール | Giggal.ai',
  metaDescription:
    'Emailable vs Clearoutを、10,000件から100万件までの料金、キャッチオールメールのステータス、無料クレジット、追加のツールで比べます。3つ目の選択肢としてGiggal.aiも紹介します。',
  ogTitle: 'Emailable vs Clearout：料金、キャッチオールメール、無料クレジット',
  intro:
    'Emailableは、高速な一括チェックと、およそ90のネイティブ連携で知られるメールアドレス検証ツールです。Clearoutは、メールアドレス検索と電話番号のバリデーションも備えたメールアドレス検証ツールです。どちらも、有効期限のない従量課金のクレジットを販売しています。このEmailable vs Clearoutのページでは、各ベンダーが公開している数値をもとに、料金、キャッチオールドメインへの対応、無料クレジット、追加の機能を比べます。',
  giggalTop:
    'EmailableもClearoutも、キャッチオールドメインのアドレスをリスクありと表示し、メールボックスは確認しません。Giggal.aiは、こうしたアドレスに配信可能か配信不可かの結果を返します。料金は1件1クレジット、10,000件でUS$9.90です。',
  sections: [
    {
      heading: 'EmailableとClearoutはそれぞれ何のためのツールか',
      paragraphs: [
        'Emailableは、メールアドレス検証専用のツールです。一括検証の速さでは、最も速いツールの1つと評価されています。ネイティブ連携で、およそ90のアプリとつながります。',
        'Clearoutは、検証以外にも対応しています。ツール群には、メールアドレス検索と電話番号のバリデーションが含まれます。連携先も多く、ドキュメントの整ったAPIがあります。',
        '違いは対応範囲です。Emailableは、リストを速くチェックすることに絞っています。Clearoutは、同じアカウントに検索と電話番号のチェックを加えています。どちらのベンダーも正確性99%を主張しており、これは各社自身の数値です。',
      ],
    },
    {
      heading: 'Emailable vs Clearout：キャッチオールドメインのアドレスへの対応',
      paragraphs: [
        'キャッチオールドメインは、どの名前宛てのメールも受け付けます。通常のチェックでは、そのメールボックスを実在の人が使っているかを判断できません。',
        'Emailableは、アクセプトオール（accept-all）のアドレスをRisky（リスクあり）と表示し、メールボックスは確認しません。Clearoutは、Valid、Invalid、Unknownと並ぶ4つのステータスの1つとして、Catch-Allを返します。こうしたアドレスをリスクありと表示し、こちらも確認はしません。',
        'Emailableは、Proofpoint、Mimecast、Barracudaのゲートウェイの検出も公表しています。こうしたアドレスにはフラグを付けるだけで、検証はしません。Clearoutは、ゲートウェイの背後での検証を公表していません。リストの大半が企業のドメインなら、[キャッチオールドメインの検証](/catch-all-verification)の仕組みを確認してください。',
      ],
      giggalEdgeLabel: 'Giggal.aiのキャッチオールドメインとゲートウェイへの対応：',
      giggalEdge:
        'Giggal.aiは、キャッチオールドメインのアドレスに配信可能か配信不可かの結果を返し、料金は1件1クレジットです。名称を公開している15のセキュアメールゲートウェイの背後でも検証します。',
    },
    {
      heading: 'Emailable vs Clearoutの料金：10,000件、100,000件、100万件',
      paragraphs: [
        'Emailableは10,000件でUS$60、100,000件でUS$420、100万件でUS$2,100と掲載しています。最小のパックは5,000件でUS$38です。',
        'Clearoutは10,000件でUS$65、100,000件でUS$400、100万件でUS$1,400と掲載しています。最小のパックは5,000件でUS$40です。件数が増えるほど、クレジット1件あたりの単価が下がります。',
        'どちらのツールも、不明の結果には課金しません。Emailableは重複にも課金しません。',
      ],
      giggalEdgeLabel: '同じ件数でのGiggal.aiの料金：',
      giggalEdge:
        'Giggal.aiは10,000件でUS$9.90、100,000件でUS$76、100万件でUS$680と掲載しています。サブスクリプションはなく、不明の結果にはクレジットを返却します。',
    },
    {
      heading: 'EmailableとClearoutの無料クレジットとクレジットの有効期限',
      paragraphs: [
        'Emailableは、最初に無料クレジット250件を付けます。Clearoutは無料クレジット100件を付けます。どちらの量でも、支払う前に小さなサンプルを試せます。',
        '有料のクレジットは、どちらのツールでも有効期限がありません。Clearoutのクレジットは繰り越しもでき、Clearoutは無料の再検証も提供しています。',
      ],
      giggalEdgeLabel: 'Giggal.aiの無料クレジット：',
      giggalEdge:
        'Giggal.aiでは、クレジットカード不要で無料クレジット1,000件を受け取れます。一括アップロードに使え、有料のクレジットに有効期限はありません。',
    },
    {
      heading: 'EmailableとClearoutのどちらのメールアドレス検証ツールを選ぶか',
      paragraphs: [
        '一括処理の速さと、250クレジットの無料枠を最も重視するなら、Emailableを選んでください。リストがほかのアプリにある場合は、およそ90のネイティブ連携も役立ちます。',
        'メールアドレス検索や電話番号のバリデーションも必要なら、Clearoutを選んでください。100万件では、単価はクレジット1件あたりUS$0.0014です。',
        'すでにあるリストをチェックするだけなら、シンプルな検証ツールで足ります。その場合は、各ツールがリスクありとして残す行の数を比べてください。',
      ],
    },
  ],
  faqs: [
    {
      q: 'EmailableはClearoutより優れていますか？',
      a: '合う用途が違います。Emailableは高速な一括チェックに注力し、無料クレジット250件を付けます。Clearoutはメールアドレス検索と電話番号のバリデーションを備え、無料クレジット100件を付けます。',
    },
    {
      q: 'EmailableとClearoutの10,000件の料金はいくらですか？',
      a: 'Emailableは10,000件でUS$60、ClearoutはUS$65と掲載しています。Giggal.aiは、同じ件数でUS$9.90と掲載しています。',
    },
    {
      q: 'EmailableとClearoutの100万件の料金はいくらですか？',
      a: 'Emailableは100万件でUS$2,100と掲載しています。ClearoutはUS$1,400です。Giggal.aiはUS$680です。',
    },
    {
      q: 'EmailableやClearoutは、キャッチオールドメインのアドレスを確認しますか？',
      a: 'いいえ。EmailableはRiskyと表示し、ClearoutはCatch-Allのステータスで返します。どちらも、メールボックスが存在するかは確認しません。',
    },
    {
      q: 'EmailableとClearoutのクレジットには有効期限がありますか？',
      a: 'いいえ。どちらのツールでもクレジットに有効期限はなく、Clearoutのクレジットは繰り越されます。Giggal.aiのクレジットにも有効期限はありません。',
    },
    {
      q: '無料クレジット1,000件でGiggal.aiを試せますか？',
      a: 'はい。クレジットカードなしで登録し、無料クレジット1,000件で、リストを一括でチェックできます。そのあと、キャッチオールドメインの行を、EmailableやClearoutの結果と比べてください。',
    },
  ],
}

export default content
