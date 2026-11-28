// ja clearout-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Clearout vs Kickbox：料金とキャッチオールメールの比較 | Giggal.ai',
  metaDescription:
    'Clearout vs Kickbox：10,000件、100,000件、100万件での検証ツールの料金、キャッチオールメールのステータス、無料クレジット、有効期限、追加のツールを比べます。Giggal.aiも紹介します。',
  ogTitle: 'Clearout vs Kickbox：検証のツール群か開発者向けAPIか',
  intro:
    'Clearoutは、メールアドレス検索と電話番号のバリデーションが一緒になったメールアドレス検証ツールです。Kickboxは、開発者向けAPIとSendexスコアを中心にした、メールアドレス検証専用のツールです。どちらも月額プランではなく、1回払いで購入するクレジットを販売しています。このClearout vs Kickboxのページでは、料金、キャッチオールドメインの結果、無料クレジット、それぞれの追加のツールを比べます。',
  giggalTop:
    'Clearoutは「Catch-All」というステータスを返し、Kickboxはaccept_allのフラグを立てます。どちらもゲートウェイの背後での検証を公表していません。Giggal.aiは、こうしたアドレスに配信可能か配信不可かの結果を返し、名称を公開している15のゲートウェイの背後でもチェックします。料金は10,000件US$9.90からです。',
  sections: [
    {
      heading: 'Clearoutは検索と電話番号のチェックも備え、Kickboxは検証に絞る',
      paragraphs: [
        'Clearoutは、メールアドレスのチェック以外にも対応しています。メールアドレス検索と電話番号のバリデーションも含まれます。連携先が多く、ドキュメントの整ったAPIがあります。',
        'Kickboxは、メールアドレス検証専用のツールです。ドキュメントが充実したリアルタイムAPIでアドレスをチェックし、Sendexという到達率のスコアを付けます。',
        'Clearoutは正確性99%を主張し、無料の再検証を提供しています。この主張はベンダー自身のものです。Kickboxは正確性の数値を掲載していません。',
      ],
    },
    {
      heading: 'ClearoutとKickboxのキャッチオールドメインのアドレスの表示',
      paragraphs: [
        'キャッチオールドメインでは、サーバーがどのアドレスも受け付けます。通常のチェックでは、その名前のメールボックスが存在するかを判断できません。',
        'Clearoutは、Valid、Invalid、Catch-All、Unknownの4つのステータスを返します。Catch-Allの結果はリスクありと表示され、メールボックスは確認されません。',
        'Kickboxは、到達率の結果とaccept_allフィールドを一緒に返します。このフラグが立っている場合、メールボックスは確認されていません。',
        'どちらのツールも、セキュアメールゲートウェイの背後でのチェックを公表していません。',
      ],
      giggalEdgeLabel: 'Giggal.aiのキャッチオールドメインへの対応：',
      giggalEdge:
        'Giggal.aiは、キャッチオールドメインのアドレスに配信可能か配信不可かの結果を返し、料金は1件1クレジットです。MimecastやProofpointなど、名称を公開している15のゲートウェイにも対応しています。',
    },
    {
      heading: 'Clearout vs Kickboxの料金',
      paragraphs: [
        'Clearoutは従量課金で、件数が増えると単価が下がります。10,000件でUS$65、100,000件でUS$400、100万件でUS$1,400です。最初のパックは5,000件でUS$40です。',
        'Kickboxは、1回払いの固定のパックを販売しています。10,000件でUS$70、100,000件でUS$500、100万件でUS$2,999です。500件のパックはUS$5です。',
        'ClearoutもKickboxも、Unknownの結果には課金しません。',
      ],
      giggalEdgeLabel: 'Giggal.aiの料金表：',
      giggalEdge:
        'Giggal.aiは10,000件でUS$9.90、100,000件でUS$76、100万件でUS$680です。サブスクリプションも月額料金もありません。',
    },
    {
      heading: 'Clearout vs Kickboxの無料クレジットと有効期限',
      paragraphs: [
        'Clearoutは無料クレジット100件を付けます。Kickboxは無料の検証100件を付けるので、最初の量は同じです。',
        'Clearoutのクレジットに有効期限はなく、繰り越されます。Kickboxは、クレジットに有効期限があるかを公開していません。',
      ],
      giggalEdgeLabel: 'Giggal.aiを無料で試す：',
      giggalEdge:
        'クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードのファイルにも使えます。有料のクレジットにも有効期限はありません。',
    },
    {
      heading: 'ClearoutとKickboxのどちらがチームに合うか',
      paragraphs: [
        '検索、電話番号のバリデーション、検証を1つのアカウントで使いたいなら、Clearoutを選んでください。',
        '開発者が自社のアプリや登録フォームから検証を呼び出すなら、Kickboxを選んでください。',
        'すでにリストがあり、チェックだけが必要なら、シンプルな検証ツールで足ります。[Kickboxの代替ツール](/kickbox-alternative)のページでは、Giggal.aiがアクセプトオールの行をどう扱うかを説明しています。',
      ],
    },
  ],
  faqs: [
    {
      q: 'ClearoutはKickboxより優れていますか？',
      a: 'Clearoutは、メールアドレス検索と電話番号のバリデーションを検証と一緒に提供しています。Kickboxは、開発者向けAPIとSendexスコアが中心です。10,000件では、ClearoutはUS$65、KickboxはUS$70です。',
    },
    {
      q: 'ClearoutとKickboxの100万件の料金はいくらですか？',
      a: '100万件では、ClearoutはUS$1,400、KickboxはUS$2,999です。Giggal.aiはUS$680です。',
    },
    {
      q: 'ClearoutやKickboxは、キャッチオールメールに結果を出しますか？',
      a: 'どちらもメールボックスは確認しません。Clearoutは、リスクありと表示したCatch-Allのステータスを返します。Kickboxは、accept_allのフラグを立てます。',
    },
    {
      q: 'ClearoutとKickboxのクレジットには有効期限がありますか？',
      a: 'Clearoutのクレジットに有効期限はなく、使わなかった分は繰り越されます。Kickboxは有効期限のポリシーを公開していません。Giggal.aiのクレジットに有効期限はありません。',
    },
    {
      q: 'ClearoutとKickboxの無料クレジットは何件ですか？',
      a: 'Clearoutは無料クレジット100件、Kickboxは無料の検証100件を付けます。Giggal.aiは1,000件です。',
    },
    {
      q: 'Giggal.aiで自分のリストを無料でチェックできますか？',
      a: 'はい。Giggal.aiでは、クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードにも使えます。キャッチオールドメインの結果を、ClearoutやKickboxの結果と比べてください。',
    },
  ],
}

export default content
