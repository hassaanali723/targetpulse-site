// ja hunter-vs-findymail. Translated from lib/comparePairs/batch3A.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Hunter vs Findymail：メールアドレス検索ツールの料金比較 | Giggal.ai',
  metaDescription:
    'Hunter vs Findymail：2つのメールアドレス検索ツールのプラン、検証用クレジット、キャッチオールドメインへの対応、無料クレジット、繰り越しのルールを比べ、Giggal.aiの位置づけも示します。',
  ogTitle: 'Hunter vs Findymail：プラン、クレジット、キャッチオールドメインの結果',
  intro:
    'HunterとFindymailは、どちらも見つけたアドレスを検証するB2Bのメールアドレス検索ツールです。Hunterはドメイン検索を中心に作られ、営業メールのキャンペーンも送れます。Findymailは、氏名、LinkedInのURL、Sales Navigatorの検索からメールアドレスを見つけ、それぞれを先に検証します。このHunter vs Findymailのページでは、プラン、検証用クレジット、キャッチオールドメインのアドレスの扱い、無料クレジットを比べます。',
  giggalTop:
    'Giggal.aiはアドレスを見つけません。お持ちのリストを10,000件US$9.90で検証します。サブスクリプションはありません。',
  sections: [
    {
      heading: 'Hunter vs Findymail：それぞれのメールアドレス検索ツールの機能',
      paragraphs: [
        'Hunterの中心は、メールアドレス検索とドメイン検索です。営業メールのキャンペーンも送れます。公開APIがあり、連携先も非常に多くあります。',
        'Findymailは、仕事用のメールアドレスを見つけ、ユーザーに渡す前にそれぞれを検証します。LinkedInとSales Navigator用のChrome拡張機能、Googleスプレッドシートのアドオン、電話番号の検索機能があります。Clay、HubSpot、Salesforce、Instantly、Lemlistなどと連携します。',
        'Hunterならではの機能は、同じアカウントからの営業メールの送信です。Findymailならではの点は、SOC 2 Type 2への対応とEU内でのホスティングです。',
      ],
    },
    {
      heading: 'HunterとFindymailのキャッチオールドメインのアドレスの扱い',
      paragraphs: [
        'キャッチオールドメインでは、サーバーがどの名前宛てのメールも受け付けます。そのため、基本的なチェックでは、その人が実在するかを判断できません。',
        'Hunterは、これらのアドレスにアクセプトオール（accept-all）のラベルを付けます。確認を試みるのは、一部の大手プロバイダーだけです。',
        'Findymailは、キャッチオールドメインのアドレスにラベルを付けるのではなく、検証します。この方法で有効なメールアドレスが約23%多く見つかると報告しており、これは自社の数値です。キャッチオールドメインのチェックは、ほかのチェックと同じく1クレジットです。Findymailは、セキュアメールゲートウェイへの対応を公表していません。',
      ],
      giggalEdgeLabel: 'キャッチオールドメインとゲートウェイ：',
      giggalEdge:
        'Giggal.aiも、キャッチオールドメインのアドレスに1件1クレジットで結果を返します。さらに、Proofpoint、Mimecast、Barracudaなど、名称を公開している15のセキュアメールゲートウェイの背後のアドレスもチェックします。',
    },
    {
      heading: 'Hunter vs Findymailの料金',
      paragraphs: [
        'HunterのGrowthプランは、月払いで月額US$149で、月10,000件の検証に対応します。検証1回に0.5クレジットを使います。それより多い件数は、Enterpriseプランとして見積もりになります。',
        'Findymailのクレジット制のStarterプランは、月額US$99です。検索用5,000クレジットと検証用5,000クレジットが付きます。それを超える件数は、Enterpriseの見積もりです。',
        'Findymailは、月額US$99〜US$999の利用量ベースのプランも販売しています。これらのプランに記載されているのはシート数とファイルサイズで、クレジット数ではありません。そのため、どちらのベンダーも、100,000件や100万件のチェックの料金を公開していません。',
      ],
      giggalEdgeLabel: 'Giggal.aiの料金：',
      giggalEdge:
        'Giggal.aiの料金は、どの件数でも決まっています。10,000件でUS$9.90、100,000件でUS$76、100万件でUS$680です。クレジットは1回払いで購入します。',
    },
    {
      heading: 'HunterとFindymailの無料クレジット、繰り越し、返却',
      paragraphs: [
        'Hunterには、毎月50クレジット分の無料プランがあります。Findymailは、登録時に10クレジットを提供し、クレジットカードは不要です。',
        'Hunterでは、プランのクレジットは毎月リセットされます。Findymailは、使わなかったクレジットを月間付与量の2倍まで繰り越します。',
        'Findymailは、検証済みの結果にだけ支払えばよいとしています。バウンス率5%未満も保証しており、それを超えた場合はクレジットを返却します。',
      ],
      giggalEdgeLabel: 'Giggal.aiの無料クレジット：',
      giggalEdge:
        'Giggal.aiは、クレジットカード不要で無料クレジット1,000件を提供し、一括アップロードにも使えます。不明の結果では、クレジットが返却されます。',
    },
    {
      heading: 'HunterとFindymailのどちらを選ぶか',
      paragraphs: [
        'ドメイン検索と営業メールのキャンペーンを1つのアカウントで使うことがチームにとってもっとも重要なら、Hunterを選んでください。',
        'LinkedInとSales Navigatorで見込み客を探し、バウンス率の保証がほしいなら、Findymailを選んでください。Starterプランは、月5,000件までの検証に合います。',
        'リストがすでにあり、チェックだけが必要なら、単体の[メールアドレスチェッカー](/email-checker)で十分です。',
      ],
    },
  ],
  faqs: [
    {
      q: 'メールアドレスの検索では、FindymailはHunterより優れていますか？',
      a: '使う入力が違います。Hunterは、ドメインと氏名で検索します。Findymailは、氏名、LinkedInのURL、Sales Navigatorの検索から探します。同じ連絡先で両方を試してください。',
    },
    {
      q: 'HunterとFindymailの月額料金はいくらですか？',
      a: 'Hunterのプランは月額US$49からで、US$149のGrowthは月10,000件の検証に対応します。Findymailは月額US$99からで、Starterには検証用5,000クレジットが付きます。',
    },
    {
      q: 'Findymailはキャッチオールメールを検証しますか？',
      a: 'はい。Findymailは、キャッチオールドメインのアドレスにラベルを付けるのではなく、1件1クレジットで検証します。Hunterはaccept-allのラベルを付け、確認を試みるのは一部の大手プロバイダーだけです。',
    },
    {
      q: 'HunterやFindymailのクレジットは繰り越されますか？',
      a: 'Hunterのクレジットは月ごとで、毎月リセットされます。Findymailのクレジットは、月間付与量の2倍まで繰り越されます。Giggal.aiのクレジットに有効期限はありません。',
    },
    {
      q: 'Findymailのバウンス保証の内容は？',
      a: 'Findymailは、バウンス率5%未満を保証しています。バウンス率がそれを超えた場合、クレジットを返却します。これはFindymail自身が示している方針です。',
    },
    {
      q: 'HunterやFindymailのリストでGiggal.aiを試せますか？',
      a: 'はい。Giggal.aiは、一括アップロードにも使える無料クレジット1,000件を、クレジットカードなしで提供します。どちらかのツールのキャッチオールドメインの行を、並べてチェックしてください。',
    },
  ],
}

export default content
