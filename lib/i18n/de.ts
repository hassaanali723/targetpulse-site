// German strings for the shared chrome and the two interactive components.
// Page copy lives in each page file under app/(de)/de; this file holds only
// what is reused across pages. Register: "Sie", as the German tool pages that
// rank use (experte.de, EmailListVerify). Technical terms stay as German
// deliverability practice keeps them: Catch-all, SMTP, MX, DNS, Bounce.

export const SIGNUP_URL = 'https://emailverifier.giggal.ai/sign-up'
export const SIGNIN_URL = 'https://emailverifier.giggal.ai/sign-in'

export const nav = {
  // Same links, in the same order, as the English navbar (components/Navbar.tsx).
  links: [
    { name: 'Catch-all-Verifizierung', href: '/de/catch-all-verifizierung' },
    { name: 'Integrationen', href: '/de/integrationen' },
    { name: 'MCP', href: '/de/mcp' },
    { name: 'Preise', href: '/de/preise' },
    { name: 'Mit uns verdienen', href: '/de/partnerprogramm' },
  ],
  login: 'Anmelden',
  signup: 'Kostenlos registrieren',
  menu: 'Menü öffnen',
  homeAria: 'Giggal.ai, Startseite',
}

export const footer = {
  blurb:
    'E-Mail-Verifizierung, die prüft, ob jedes Postfach existiert, damit Ihre Kampagnen echte Posteingänge erreichen, auch auf Catch-all- und Accept-all-Domains, die andere Tools überspringen.',
  solutions: {
    heading: 'Lösungen',
    links: [
      { name: 'Catch-all-Verifizierung', href: '/de/catch-all-verifizierung' },
      { name: 'Secure Email Gateway', href: '/de/secure-email-gateway' },
      { name: 'MCP-Server', href: '/de/mcp' },
    ],
  },
  resources: {
    heading: 'Ressourcen',
    links: [
      { name: 'Blog', href: '/de/blog' },
      { name: 'Gibt es diese E-Mail-Adresse?', href: '/de/email-adresse-pruefen/gibt-es-diese-email-adresse' },
      { name: 'Glossar', href: '/de/glossar' },
      { name: 'Verifizierer im Vergleich (Englisch)', href: '/alternatives' },
      { name: 'ZeroBounce Alternative', href: '/de/zerobounce-alternative' },
      { name: 'NeverBounce Alternative', href: '/de/neverbounce-alternative' },
      { name: 'Hunter Alternative', href: '/de/hunter-alternative' },
      { name: 'Snov.io Alternative', href: '/de/snovio-alternative' },
      { name: 'Instantly Alternative', href: '/de/instantly-alternative' },
      { name: 'API-Dokumentation', href: '/de/api-dokumentation' },
    ],
  },
  freeTools: {
    heading: 'Kostenlose Tools',
    links: [
      { name: 'E-Mail-Adresse prüfen', href: '/de/email-adresse-pruefen' },
      { name: 'Wegwerf-E-Mail prüfen', href: '/de/wegwerf-e-mail-pruefen' },
      { name: 'Wegwerf-E-Mail-Anbieter', href: '/de/wegwerf-e-mail-anbieter' },
      { name: 'Kostenlose E-Mail-Anbieter', href: '/de/kostenlose-e-mail-anbieter' },
      { name: 'Email Extractor', href: '/de/email-extractor' },
      { name: 'DKIM-Generator', href: '/de/dkim-generator' },
      { name: 'DMARC-Generator', href: '/de/dmarc-generator' },
      { name: 'MX-Lookup', href: '/de/mx-lookup' },
      { name: 'SPF-Generator', href: '/de/spf-generator' },
      { name: 'Gmail-Plus-Adressen', href: '/de/gmail-plus-adressen' },
      { name: 'Bounce-Rate-Rechner', href: '/de/bounce-rate-berechnen' },
      { name: 'E-Mail-Permutator', href: '/de/e-mail-permutator' },
      { name: 'BIMI-Record', href: '/de/bimi-record' },
      { name: 'Spam-Wörter-Prüfer', href: '/de/spam-woerter-pruefen' },
      { name: 'E-Mail-Signatur erstellen', href: '/de/e-mail-signatur-erstellen' },
    ],
  },
  product: {
    heading: 'Produkt',
    // Same order as the English footer: the paid product only.
    links: [
      { name: 'E-Mail-Verifizierungsdienst', href: '/de' },
      { name: 'E-Mail-Massenprüfung', href: '/de/e-mail-massenpruefung' },
      { name: 'E-Mail-Listen bereinigen', href: '/de/e-mail-liste-bereinigen' },
      { name: 'Integrationen', href: '/de/integrationen' },
      { name: 'E-Mail-Verifizierungs-API', href: '/de/e-mail-verifizierung-api' },
      { name: 'Preise', href: '/de/preise' },
      { name: 'Enterprise', href: '/de/e-mail-verifizierung-enterprise' },
    ],
  },
  company: {
    heading: 'Unternehmen',
    links: [
      { name: 'Kontakt', href: '/de/kontakt' },
      { name: 'Partnerprogramm', href: '/de/partnerprogramm' },
    ],
  },
  legal: [
    { name: 'AGB', href: '/de/agb' },
    { name: 'Datenschutz', href: '/de/datenschutz' },
    { name: 'Rückerstattung', href: '/de/rueckerstattung' },
  ],
  legalHeading: 'Rechtliches',
  rights: 'Alle Rechte vorbehalten.',
  operatedBy: 'Giggal.ai wird von TargetPulse Ltd, London, Vereinigtes Königreich, betrieben.',
  abuseReports: 'Missbrauchsmeldungen:',
  language: 'Sprache',
}

export const announcement = {
  text: 'Dedizierte Google- und Outlook-Postfächer von',
  brand: 'PureMail',
  tail: ', 2,90 $ pro Postfach und Monat.',
  dismiss: 'Hinweis schließen',
}

export const cta = {
  headline: 'Prüfen Sie eine ganze Liste und vergleichen Sie die Ergebnisse',
  offer: '1.000 Credits gratis, keine Kreditkarte nötig.',
  button: 'Jetzt kostenlos prüfen',
  trust: ['Kostenlos testen', 'Credits verfallen nicht', 'Erstattung für Unbekannt'],
}

export const consoleStrings = {
  header: 'Live-Test',
  live: 'Prüfung aktiv',
  actionLabel: 'Aktion',
  actionTitle: 'Postfachprüfung',
  placeholder: 'E-Mail-Adresse zum Prüfen...',
  ariaInput: 'E-Mail-Adresse zum Prüfen',
  button: 'Jetzt prüfen',
  buttonRunning: 'Prüfung läuft',
  diagnostics: 'Status der Prüfungen',
  checks: {
    basic: 'Basisprüfungen',
    dns: 'Mailserver ermitteln',
    catchall: 'Catch-all-Prüfung',
    mailbox: 'Postfachprüfung',
  },
  idleTitle: 'Bereit zur Prüfung',
  idleText: 'Geben Sie eine geschäftliche oder private Adresse ein, um zu prüfen, ob das Postfach existiert.',
  spawning: 'PRÜFUNGEN WERDEN GESTARTET...',
  initLog: '[INIT] Sicheren Prüf-Socket öffnen...',
  limitTitle: 'Gastlimit erreicht',
  limitText: 'Die 5 kostenlosen Prüfungen für diese Stunde sind aufgebraucht. Registrieren Sie sich für 1.000 Gratis-Credits, ohne Karte, und prüfen Sie die ganze Liste.',
  limitButton: '1.000 Gratis-Credits sichern',
  errorTitle: 'Fehler bei der Prüfung',
  errorFailed: 'Die Prüfung ist fehlgeschlagen. Bitte versuchen Sie es gleich noch einmal.',
  errorUnreachable: 'Der Prüfdienst antwortet nicht.',
  invalidSyntax: 'Das ist keine gültige E-Mail-Adresse.',
  isCatchAll: 'ist eine Catch-all-Domain',
  notCatchAll: 'ist keine Catch-all-Domain',
  catchAllText: 'Sie nimmt Post an jede Adresse an, daher kann eine einfache Prüfung nicht sagen, ob dieses Postfach existiert.',
  notCatchAllText: 'Hier ist eine normale Prüfung zuverlässig.',
  resultLabel: 'Ergebnis',
  verdictTitle: {
    deliverable: 'Gültig',
    undeliverable: 'Ungültig',
    risky: 'Riskant',
    unknown: 'Unbekannt',
    catchall: 'Catch-all',
    error: 'Fehler',
  },
  verdictLine: {
    deliverable: 'Dieses Postfach existiert.',
    undeliverable: 'Dieses Postfach existiert nicht.',
    risky: 'Der Server nimmt Post an, aber wir können dieses Postfach nicht sicher bestätigen.',
    unknown: 'Wir konnten dieses Postfach nicht bestätigen.',
    catchall: 'Wir konnten dieses Postfach nicht bestätigen.',
    error: '',
  },
}

export const pricing = {
  payg: 'Einmalig (Pay as you go)',
  subscription: 'Monatsabo',
  save: '25 % sparen',
  yearly: 'Jahresabo',
  saveYearly: '40 % sparen',
  billedYearly: '{total} jährlich abgerechnet',
  colVolume: 'Credits',
  colRate: 'Preis pro Credit',
  colSave: 'Ersparnis',
  colTotal: 'Gesamtpreis',
  credits: 'Credits',
  popular: 'Am beliebtesten',
  perCredit: '/ Credit',
  oneTime: 'einmalig',
  perMonth: '/Monat',
  saveBadge: '{pct} % gespart',
  buy: 'Kaufen',
  subscribe: 'Abonnieren',
  noDiscount: 'Kein Rabatt',
  mobVolume: 'Credits',
  mobRate: 'Preis',
  mobSave: 'Ersparnis',
  mobPrice: 'Gesamt',
  numberLocale: 'de-DE',
  currencySuffix: true,
  formula: '1 E-Mail-Prüfung',
  formulaNote: '(Catch-all-/Accept-all-Prüfung inklusive)',
  formulaCredit: '1 Credit',
  customTitle: 'Brauchen Sie ein individuelles Volumen?',
  customText: 'Für große Volumen bieten wir individuelle Pläne und dedizierte IP-Pools.',
  customButton: 'Sprechen Sie mit uns',
}

export const notFound = {
  kicker: '404',
  title: 'Diese Seite gibt es nicht',
  text: 'Die Adresse ist vielleicht falsch geschrieben oder die Seite wurde verschoben. Die kostenlose E-Mail-Prüfung und die Preise sind einen Klick entfernt.',
  primary: 'E-Mail-Adresse kostenlos prüfen',
  secondary: 'Zur Startseite',
}

export const legal = {
  updated: 'Zuletzt aktualisiert',
  notice: 'Dies ist eine unverbindliche Übersetzung. Bei Abweichungen gilt die',
  noticeLink: 'englische Fassung',
  noticeTail: ', die allein rechtlich bindend ist.',
  breadcrumbHome: 'Startseite',
}

/** German number formatting: 10.000 and 9,90 $ (currency stays USD). */
export function deNumber(n: number, decimals = 0): string {
  return n.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}
export function deUsd(n: number, decimals = 2): string {
  return `${deNumber(n, decimals)} $`
}

/** 2026-09-13 -> "13. September 2026" */
export function formatDateDe(iso: string): string {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
  if (!y || !m || !d) return iso
  return `${d}. ${months[m - 1]} ${y}`
}
