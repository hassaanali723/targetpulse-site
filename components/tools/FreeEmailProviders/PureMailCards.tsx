import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n/clusters'

// Two cards under the tool on /free-email-providers, in every language the page ships in.
// Each pairs a free account the visitor knows with its business version, sold
// by our sister product PureMail. Price from the two PureMail pages, checked
// 12 November 2026: from $2.90 per inbox a month.

const UTM = 'utm_source=giggal&utm_medium=free-email-providers&utm_campaign=top-cards'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-6 h-6" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

function MicrosoftIcon() {
  return (
    <svg viewBox="0 0 23 23" className="w-6 h-6" aria-hidden="true">
      <path fill="#F25022" d="M1 1h10v10H1z" />
      <path fill="#7FBA00" d="M12 1h10v10H12z" />
      <path fill="#00A4EF" d="M1 12h10v10H1z" />
      <path fill="#FFB900" d="M12 12h10v10H12z" />
    </svg>
  )
}

type CardText = { eyebrow: string; title: string; text: string; cta: string }
type CardsText = {
  heading: string
  // The price line is split so the price itself can be bold: before, price, after.
  price: [string, string, string]
  google: CardText
  microsoft: CardText
}

const TEXT: Record<Locale, CardsText> = {
  en: {
    heading: 'Need Gmail or Outlook on your own domain?',
    price: ['From ', '$2.90 per inbox a month', '.'],
    google: { eyebrow: 'Business version of Gmail', title: 'Google Workspace inboxes', text: 'Gmail on your own domain, set up with SPF, DKIM and DMARC.', cta: 'Get Google Workspace inboxes' },
    microsoft: { eyebrow: 'Business version of Outlook.com', title: 'Microsoft 365 inboxes', text: 'Outlook on your own domain, set up with SPF, DKIM and DMARC.', cta: 'Get Microsoft 365 inboxes' },
  },
  es: {
    heading: '¿Necesitas Gmail u Outlook con tu propio dominio?',
    price: ['Desde ', '2,90 $ por buzón al mes', '.'],
    google: { eyebrow: 'Versión empresarial de Gmail', title: 'Buzones de Google Workspace', text: 'Gmail con tu propio dominio, configurado con SPF, DKIM y DMARC.', cta: 'Obtener buzones de Google Workspace' },
    microsoft: { eyebrow: 'Versión empresarial de Outlook.com', title: 'Buzones de Microsoft 365', text: 'Outlook con tu propio dominio, configurado con SPF, DKIM y DMARC.', cta: 'Obtener buzones de Microsoft 365' },
  },
  de: {
    heading: 'Brauchen Sie Gmail oder Outlook mit Ihrer eigenen Domain?',
    price: ['Ab ', '2,90 $ pro Postfach und Monat', '.'],
    google: { eyebrow: 'Business-Version von Gmail', title: 'Google Workspace Postfächer', text: 'Gmail mit Ihrer eigenen Domain, eingerichtet mit SPF, DKIM und DMARC.', cta: 'Google Workspace Postfächer erhalten' },
    microsoft: { eyebrow: 'Business-Version von Outlook.com', title: 'Microsoft 365 Postfächer', text: 'Outlook mit Ihrer eigenen Domain, eingerichtet mit SPF, DKIM und DMARC.', cta: 'Microsoft 365 Postfächer erhalten' },
  },
  fr: {
    heading: 'Besoin de Gmail ou d’Outlook sur votre propre domaine ?',
    price: ['À partir de ', '2,90 $ par boîte mail et par mois', '.'],
    google: { eyebrow: 'Version professionnelle de Gmail', title: 'Boîtes mail Google Workspace', text: 'Gmail sur votre propre domaine, configuré avec SPF, DKIM et DMARC.', cta: 'Obtenir des boîtes mail Google Workspace' },
    microsoft: { eyebrow: 'Version professionnelle d’Outlook.com', title: 'Boîtes mail Microsoft 365', text: 'Outlook sur votre propre domaine, configuré avec SPF, DKIM et DMARC.', cta: 'Obtenir des boîtes mail Microsoft 365' },
  },
  it: {
    heading: 'Ti serve Gmail o Outlook con il tuo dominio?',
    price: ['Da ', '2,90 $ per casella al mese', '.'],
    google: { eyebrow: 'Versione business di Gmail', title: 'Caselle Google Workspace', text: 'Gmail con il tuo dominio, configurato con SPF, DKIM e DMARC.', cta: 'Ottieni caselle Google Workspace' },
    microsoft: { eyebrow: 'Versione business di Outlook.com', title: 'Caselle Microsoft 365', text: 'Outlook con il tuo dominio, configurato con SPF, DKIM e DMARC.', cta: 'Ottieni caselle Microsoft 365' },
  },
  'pt-br': {
    heading: 'Precisa do Gmail ou do Outlook com seu próprio domínio?',
    price: ['A partir de ', 'US$ 2,90 por caixa de entrada ao mês', '.'],
    google: { eyebrow: 'Versão empresarial do Gmail', title: 'Caixas de entrada Google Workspace', text: 'Gmail com seu próprio domínio, configurado com SPF, DKIM e DMARC.', cta: 'Obter caixas de entrada Google Workspace' },
    microsoft: { eyebrow: 'Versão empresarial do Outlook.com', title: 'Caixas de entrada Microsoft 365', text: 'Outlook com seu próprio domínio, configurado com SPF, DKIM e DMARC.', cta: 'Obter caixas de entrada Microsoft 365' },
  },
  nl: {
    heading: 'Heeft u Gmail of Outlook op uw eigen domein nodig?',
    price: ['Vanaf ', '$ 2,90 per mailbox per maand', '.'],
    google: { eyebrow: 'Zakelijke versie van Gmail', title: 'Google Workspace mailboxen', text: 'Gmail op uw eigen domein, ingesteld met SPF, DKIM en DMARC.', cta: 'Google Workspace mailboxen aanvragen' },
    microsoft: { eyebrow: 'Zakelijke versie van Outlook.com', title: 'Microsoft 365 mailboxen', text: 'Outlook op uw eigen domein, ingesteld met SPF, DKIM en DMARC.', cta: 'Microsoft 365 mailboxen aanvragen' },
  },
  pl: {
    heading: 'Potrzebujesz Gmaila lub Outlooka we własnej domenie?',
    price: ['Od ', '2,90 USD za skrzynkę miesięcznie', '.'],
    google: { eyebrow: 'Firmowa wersja Gmaila', title: 'Skrzynki Google Workspace', text: 'Gmail we własnej domenie, skonfigurowany z SPF, DKIM i DMARC.', cta: 'Zamów skrzynki Google Workspace' },
    microsoft: { eyebrow: 'Firmowa wersja Outlook.com', title: 'Skrzynki Microsoft 365', text: 'Outlook we własnej domenie, skonfigurowany z SPF, DKIM i DMARC.', cta: 'Zamów skrzynki Microsoft 365' },
  },
  id: {
    heading: 'Butuh Gmail atau Outlook dengan domain Anda sendiri?',
    price: ['Mulai ', 'US$2,90 per kotak masuk per bulan', '.'],
    google: { eyebrow: 'Versi bisnis Gmail', title: 'Kotak masuk Google Workspace', text: 'Gmail dengan domain Anda sendiri, sudah diatur dengan SPF, DKIM, dan DMARC.', cta: 'Dapatkan kotak masuk Google Workspace' },
    microsoft: { eyebrow: 'Versi bisnis Outlook.com', title: 'Kotak masuk Microsoft 365', text: 'Outlook dengan domain Anda sendiri, sudah diatur dengan SPF, DKIM, dan DMARC.', cta: 'Dapatkan kotak masuk Microsoft 365' },
  },
  ja: {
    heading: '独自ドメインで Gmail や Outlook を使いたいですか？',
    price: ['', '1 受信箱あたり月額 2.90 ドル', 'から。'],
    google: { eyebrow: 'Gmail のビジネス版', title: 'Google Workspace の受信箱', text: '独自ドメインで使える Gmail です。SPF、DKIM、DMARC は設定済みです。', cta: 'Google Workspace の受信箱を入手' },
    microsoft: { eyebrow: 'Outlook.com のビジネス版', title: 'Microsoft 365 の受信箱', text: '独自ドメインで使える Outlook です。SPF、DKIM、DMARC は設定済みです。', cta: 'Microsoft 365 の受信箱を入手' },
  },
  ko: {
    heading: '자체 도메인으로 Gmail이나 Outlook이 필요하십니까?',
    price: ['', '받은편지함 1개당 월 2.90달러', '부터 시작합니다.'],
    google: { eyebrow: 'Gmail의 비즈니스 버전', title: 'Google Workspace 받은편지함', text: '자체 도메인을 쓰는 Gmail이며 SPF, DKIM, DMARC가 설정되어 있습니다.', cta: 'Google Workspace 받은편지함 받기' },
    microsoft: { eyebrow: 'Outlook.com의 비즈니스 버전', title: 'Microsoft 365 받은편지함', text: '자체 도메인을 쓰는 Outlook이며 SPF, DKIM, DMARC가 설정되어 있습니다.', cta: 'Microsoft 365 받은편지함 받기' },
  },
  tr: {
    heading: 'Kendi alan adınızda Gmail veya Outlook mu gerekiyor?',
    price: ['', 'Gelen kutusu başına aylık 2,90 $', ' fiyatla başlar.'],
    google: { eyebrow: 'Gmail’in iş sürümü', title: 'Google Workspace gelen kutuları', text: 'Kendi alan adınızda Gmail, SPF, DKIM ve DMARC ayarları yapılmış olarak gelir.', cta: 'Google Workspace gelen kutuları alın' },
    microsoft: { eyebrow: 'Outlook.com’un iş sürümü', title: 'Microsoft 365 gelen kutuları', text: 'Kendi alan adınızda Outlook, SPF, DKIM ve DMARC ayarları yapılmış olarak gelir.', cta: 'Microsoft 365 gelen kutuları alın' },
  },
}

// Links are followed on purpose: PureMail is the one domain giggal.ai links without nofollow.
const CARDS = [
  { key: 'google', href: `https://puremail.ai/google-workspace-inboxes/?${UTM}&utm_content=google-workspace`, Icon: GoogleIcon },
  { key: 'microsoft', href: `https://puremail.ai/microsoft-365-inboxes/?${UTM}&utm_content=microsoft-365`, Icon: MicrosoftIcon },
] as const

export default function PureMailCards({ locale = 'en' }: { locale?: Locale }) {
  const t = TEXT[locale] ?? TEXT.en
  return (
    <section className="max-w-6xl mx-auto px-6 pb-16">
      <p className="text-center text-sm md:text-base font-bold text-slate-900 mb-3">
        {t.heading}
      </p>
      <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
        {CARDS.map((c) => {
          const card = t[c.key]
          return (
          <a
            key={c.key}
            href={c.href}
            target="_blank"
            rel="noopener"
            className="group flex items-start gap-3 md:gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 md:p-5 shadow-sm hover:border-indigo-300 hover:shadow-md transition"
          >
            <span className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
              <c.Icon />
            </span>
            <span className="min-w-0 space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {card.eyebrow}
              </span>
              <span className="block text-base md:text-lg font-extrabold text-slate-900 tracking-tight">{card.title}</span>
              <span className="block text-sm text-slate-600 font-medium leading-relaxed">
                {card.text} {t.price[0]}<strong className="text-slate-900">{t.price[1]}</strong>{t.price[2]}
              </span>
              <span className="inline-flex items-center gap-1 pt-1 text-sm font-bold text-indigo-600 group-hover:text-indigo-700">
                {card.cta}
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </span>
          </a>
          )
        })}
      </div>
    </section>
  )
}
