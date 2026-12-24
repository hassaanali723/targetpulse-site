import { localizeHref, type Locale } from '@/lib/i18n/clusters'

// The "Recent articles" list in the footer of every page, in every language
// (components/Footer.tsx and components/l10n/Footer.tsx). These are sitewide
// links, so keep the list to three and put the post we want to push first.
// A post with no translation links to the English page, and its label says so.

const ARTICLES = ['/blog/zoominfo-login', '/blog/best-email-verification-api', '/blog/how-to-check-if-email-domain-is-blacklisted'] as const

// heading, then one label per article, in the order above.
const TEXT: Record<Locale, { heading: string; labels: [string, string, string] }> = {
  en: { heading: 'Recent articles', labels: ['ZoomInfo login', 'Best email verification APIs', 'Is your domain blacklisted?'] },
  it: { heading: 'Articoli recenti', labels: ['ZoomInfo login (in inglese)', 'Migliori API di verifica email', 'Il tuo dominio è in blacklist?'] },
  de: { heading: 'Neue Artikel', labels: ['ZoomInfo Login (Englisch)', 'Beste E-Mail-Verifizierungs-APIs', 'Steht Ihre Domain auf einer Blacklist?'] },
  es: { heading: 'Artículos recientes', labels: ['ZoomInfo login (en inglés)', 'Mejores API de verificación de correo', '¿Está tu dominio en una lista negra?'] },
  'pt-br': { heading: 'Artigos recentes', labels: ['ZoomInfo login (em inglês)', 'Melhores APIs de verificação de e-mail', 'Seu domínio está em uma blacklist?'] },
  fr: { heading: 'Articles récents', labels: ['ZoomInfo login (en anglais)', 'Meilleures API de vérification d’email', 'Votre domaine est-il sur liste noire ?'] },
  nl: { heading: 'Recente artikelen', labels: ['ZoomInfo login (in het Engels)', 'Beste API’s voor e-mailverificatie', 'Staat uw domein op een blacklist?'] },
  pl: { heading: 'Najnowsze artykuły', labels: ['ZoomInfo login (po angielsku)', 'Najlepsze API do weryfikacji e-mail', 'Czy Twoja domena jest na czarnej liście?'] },
  id: { heading: 'Artikel terbaru', labels: ['ZoomInfo login (dalam bahasa Inggris)', 'API verifikasi email terbaik', 'Apakah domain Anda masuk blacklist?'] },
  ja: { heading: '最近の記事', labels: ['ZoomInfo login（英語）', 'おすすめのメール検証API', 'ドメインのブラックリスト確認方法'] },
  ko: { heading: '최근 글', labels: ['ZoomInfo login(영어)', '이메일 검증 API 추천', '도메인 블랙리스트 확인 방법'] },
  tr: { heading: 'Son yazılar', labels: ['ZoomInfo login (İngilizce)', 'En iyi e-posta doğrulama API’leri', 'Alan adınız kara listede mi?'] },
}

export function recentArticles(locale: Locale) {
  const { heading, labels } = TEXT[locale]
  return {
    heading,
    links: ARTICLES.map((en, i) => ({ name: labels[i], ...localizeHref(en, locale) })),
  }
}
