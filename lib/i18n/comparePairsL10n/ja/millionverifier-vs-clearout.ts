// ja millionverifier-vs-clearout. Translated from lib/comparePairs/batch3D.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'MillionVerifier vs Clearout：一括検証の料金を比較 | Giggal.ai',
  metaDescription:
    'MillionVerifier vs Clearout：大量処理向けの検証ツールと、メールアドレス検索を備えたツールを比べます。100万件までの料金、キャッチオールメールの結果、Giggal.aiも紹介します。',
  ogTitle: 'MillionVerifier vs Clearout：大量処理の検証ツールか、多機能のツール群か',
  intro:
    'MillionVerifierは、大きなメールリストをクレジット1件あたりの低い単価で検証するという、1つの作業に絞っています。Clearoutは、メールアドレス検証ツールに、メールアドレス検索と電話番号のバリデーションを組み合わせています。どちらのツールでも、クレジットに有効期限はありません。このMillionVerifier vs Clearoutのページでは、3つの件数での料金、キャッチオールドメインの結果、無料クレジット、追加の機能を比べます。',
  giggalTop:
    'MillionVerifierとClearoutは、ゲートウェイの背後での検証を公表していません。Giggal.aiは、ProofpointやMimecastなど、名称を公開している15のゲートウェイの背後でアドレスをチェックします。料金は10,000件でUS$9.90です。',
  sections: [
    {
      heading: 'MillionVerifierとClearoutはそれぞれ何をするか',
      paragraphs: [
        'MillionVerifierは、大量処理向けのメールアドレス検証専用のツールです。100万件のチェックでUS$449です。ISO 27001の認証を取得しています。',
        'Clearoutは、より幅広いツール群です。検証のほかに、メールアドレス検索と電話番号のバリデーションが含まれます。連携先も多く、ドキュメントの整ったAPIがあります。',
        'リストのクリーニングだけが必要なら、MillionVerifierはその1つの作業に絞っています。リストの作成もするなら、Clearoutでは検索とチェックを1つのアカウントで行えます。',
      ],
    },
    {
      heading: 'MillionVerifier vs Clearout：キャッチオールドメインの結果',
      paragraphs: [
        'キャッチオールドメインのサーバーは、そのドメインのどのアドレスも受け付けます。そのため通常のチェックでは、そのアドレスを使っている人を確認できません。',
        'MillionVerifierは、こうしたアドレスをCatch-All Verifierで処理します。この処理で30〜40%に結果を出し、残りをRisky（リスクあり）として返します。LeadMagicが2026年2月に行ったテストでは、5%に結果を出しました。LeadMagicは競合する検証ツールを販売しているため、これはベンダーによるテストです。',
        'Clearoutは、キャッチオールドメインのアドレスを専用のCatch-Allのステータスで返します。リスクありと表示し、メールボックスは確認しません。[Clearoutの代替ツール](/clearout-alternative)のページでは、Giggal.aiがこうした行をどう扱うかを説明しています。',
      ],
      giggalEdgeLabel: 'Giggal.aiがキャッチオールドメインに返す結果：',
      giggalEdge:
        'Giggal.aiは、キャッチオールドメインのアドレスごとに、配信可能か配信不可かの結果を返します。このチェックは、ほかのアドレスと同じく1クレジットです。',
    },
    {
      heading: 'MillionVerifier vs Clearoutの料金',
      paragraphs: [
        'MillionVerifierは10,000件でUS$39、100,000件でUS$149、100万件でUS$449と掲載しています。最小のパッケージは10,000クレジットです。',
        'Clearoutは10,000件でUS$65、100,000件でUS$400、100万件でUS$1,400と掲載しています。最初のパックは5,000クレジットでUS$40です。',
        'どちらのツールも、不明の結果には課金しません。MillionVerifierは、リスクありやキャッチオールドメインの行にも課金しません。',
      ],
      giggalEdgeLabel: '同じ件数でのGiggal.aiの料金：',
      giggalEdge:
        'Giggal.aiは10,000件でUS$9.90、100,000件でUS$76、100万件でUS$680です。パックごとに1回支払い、サブスクリプションはありません。',
    },
    {
      heading: '無料クレジットと有効期限：MillionVerifierとClearout',
      paragraphs: [
        'どちらのツールも、新しいユーザーに無料クレジット100件を付けます。有料のクレジットはどちらでも有効期限がなく、Clearoutのクレジットは繰り越されます。',
        'MillionVerifierは正確性99%超を主張し、ハードバウンスが4%を超えた場合は返金します。Clearoutは正確性99%を主張し、無料の再検証を提供しています。これらはベンダーの主張で、第三者による結果ではありません。',
      ],
      giggalEdgeLabel: 'Giggal.aiでのテスト：',
      giggalEdge:
        'Giggal.aiでは、最初に無料クレジット1,000件を受け取れ、クレジットカードは不要です。一括アップロードに使えるので、実際のサンプルを試せます。',
    },
    {
      heading: 'MillionVerifierとClearoutのどちらのメールアドレス検証ツールがリストに合うか',
      paragraphs: [
        '非常に大きなリストを検証し、100万件での低い単価を求めるなら、MillionVerifierを選んでください。',
        'メールアドレスを見つけたり、電話番号をバリデーションしたりする必要もあるなら、Clearoutを選んでください。こうした作業を1つのツールにまとめれば、2つ目のアカウントは不要になります。',
        'リストがすでにあり、チェックだけが必要なら、シンプルな検証ツールで対応できます。そのうえで、各ツールがキャッチオールドメインの行とゲートウェイの行をどう表示するかを比べてください。',
      ],
    },
  ],
  faqs: [
    {
      q: '大きなリストには、MillionVerifierとClearoutのどちらが向いていますか？',
      a: '100万件では、MillionVerifierはUS$449、ClearoutはUS$1,400と掲載しています。Giggal.aiはUS$680と掲載しています。表示の仕方がツールごとに違うため、キャッチオールドメインの結果も比べてください。',
    },
    {
      q: 'MillionVerifierとClearoutの100,000件の料金はいくらですか？',
      a: 'MillionVerifierは100,000件でUS$149と掲載しています。ClearoutはUS$400です。Giggal.aiは、この件数でUS$76と掲載しています。',
    },
    {
      q: 'Clearoutは、メールアドレスの検証だけでなく検索もできますか？',
      a: 'はい。Clearoutには、検証ツールに加えて、メールアドレス検索と電話番号のバリデーションがあります。MillionVerifierは、メールアドレス検証専用のツールです。',
    },
    {
      q: 'MillionVerifierとClearoutは、キャッチオールメールをどう表示しますか？',
      a: 'MillionVerifierは、Catch-All Verifierで30〜40%に結果を出し、残りをRiskyと表示します。Clearoutは、Catch-Allのステータスで返し、確認はしません。',
    },
    {
      q: 'MillionVerifierやClearoutのクレジットには有効期限がありますか？',
      a: 'いいえ。有料のクレジットは、MillionVerifierでもClearoutでも有効期限がありません。Giggal.aiのクレジットにも有効期限はありません。',
    },
    {
      q: 'Giggal.aiで自分のリストを無料でチェックできますか？',
      a: 'はい。クレジットカード不要で無料クレジット1,000件を受け取れ、一括アップロードにも使えます。MillionVerifierやClearoutのリストからサンプルをアップロードし、結果を比べてください。',
    },
  ],
}

export default content
