// Localized alternative and comparison pages (plans/15): the interface text,
// the translated competitor facts, and the price helpers. Every number still
// comes from lib/competitorPricing.ts; only the words around it change here.
// Prices stay in USD as the vendors publish them; only the number format
// follows the locale (lib/i18n/<locale>.ts).
import {
  getCompetitor,
  GIGGAL,
  LEADMAGIC_BENCHMARK,
  type Competitor,
  type PricingTier,
} from '@/lib/competitorPricing'
import { getStrings, type L10nLocale } from '@/lib/i18n/strings'
import type { AltFacts, AltWideUi } from '@/lib/i18n/altBrands/types'
import { CMP_FACTS } from '@/lib/i18n/comparePairsL10n/facts'
import * as brands_it from '@/lib/i18n/altBrands/it/facts'
import * as brands_es from '@/lib/i18n/altBrands/es/facts'
import * as brands_ptbr from '@/lib/i18n/altBrands/pt-br/facts'
import * as brands_fr from '@/lib/i18n/altBrands/fr/facts'
import * as brands_nl from '@/lib/i18n/altBrands/nl/facts'
import * as brands_pl from '@/lib/i18n/altBrands/pl/facts'
import * as brands_id from '@/lib/i18n/altBrands/id/facts'
import * as brands_ja from '@/lib/i18n/altBrands/ja/facts'
import * as brands_ko from '@/lib/i18n/altBrands/ko/facts'
import * as brands_tr from '@/lib/i18n/altBrands/tr/facts'

const NB = ' '

// ── Numbers ──────────────────────────────────────────────────────────────────
/** A USD figure in the locale's format: "129 $", "9,90 $", "US$ 129". */
export function usdL(locale: L10nLocale, n: number): string {
  return getStrings(locale).usd(n, n % 1 === 0 ? 0 : 2)
}
/** A credit count in the locale's format: "10.000", "10 000". */
export function numL(locale: L10nLocale, n: number): string {
  return getStrings(locale).number(n)
}
/** "97.8%" -> "97,8%" (it, es, pt-br), "97,8 %" (de, fr) or "%97,8" (tr). */
export function pctL(locale: L10nLocale, s: string): string {
  if (!/^[\d.]+%$/.test(s)) return s
  if (locale === 'ja' || locale === 'ko') return s // ja and ko keep the decimal point: 97.8%
  const v = s.slice(0, -1).replace('.', ',')
  if (locale === 'tr') return `%${v}` // Turkish puts the sign first: %97,8
  return locale === 'de' || locale === 'fr' ? `${v}${NB}%` : `${v}%`
}

// ── Interface text ───────────────────────────────────────────────────────────
export interface AltUi {
  enSuffix: string
  bottomLine: string
  volume: string
  perMonth: string
  est: string
  estimateNote: (name: string) => string
  checked: (name: string, date: string) => [string, string, string] // before link, link text, after
  yes: string
  no: string
  partial: string
  rows: {
    price10k: string
    catchAll: string
    catchAllPricing: string
    seg: string
    expiry: string
    free: string
    chargesUnknown: string
    accuracy: string
  }
  gateways: (n: number) => string
  verdictHead: [string, string]
  verdicts: [string, string][]
  bench: { resolved: string; accuracy: string; source: (name: string) => string; caveat: string }
  heroCta: string
  compareAll: string
  tryHeading: string
  faqHeading: string
  keepReading: string
  related: { href: string; anchor: string }[]
  h2hHeading: (name: string) => string
  h2hProse: (name: string) => [string, string, string] // before link, link text, after
  breadcrumbAlternatives: string
  featureHeading: (name: string) => string
  toolLead: string // sentence start before the tool-page link (related[0])
}

/** French "de" with elision before a vowel or h: "d'Allegrow", "de LeadMagic". */
const deFr = (n: string) => (/^[aeiouyàâéèêh]/i.test(n) ? `d'${n}` : `de ${n}`)

const LM_DATE: Record<L10nLocale, string> = {
  it: '25 febbraio 2026',
  de: '25. Februar 2026',
  es: '25 de febrero de 2026',
  'pt-br': '25 de fevereiro de 2026',
  fr: '25 février 2026',
  nl: '25 februari 2026',
  pl: '25 lutego 2026',
  id: '25 Februari 2026',
  ja: '2026年2月25日',
  ko: '2026년 2월 25일',
  tr: '25 Şubat 2026',
}

export const ALT_UI: Record<L10nLocale, AltUi> = {
  it: {
    enSuffix: ' (in inglese)',
    bottomLine: 'In breve',
    volume: 'Volume',
    perMonth: '/mese',
    est: 'stima',
    estimateNote: (n) => `Stima da fonti di terze parti, non confermata sulla pagina prezzi di ${n}.`,
    checked: (n, d) => [`Prezzi di ${n} verificati il ${d}. I prezzi possono essere cambiati, vedi la `, `pagina prezzi di ${n}`, '.'],
    yes: 'Sì',
    no: 'No',
    partial: 'Parziale',
    rows: {
      price10k: 'Prezzo per 10.000 crediti',
      catchAll: 'Verifica catch-all',
      catchAllPricing: 'Costo del catch-all',
      seg: 'Verifica dietro SEG',
      expiry: 'Scadenza dei crediti',
      free: 'Piano gratuito',
      chargesUnknown: 'Addebita i risultati sconosciuti',
      accuracy: 'Dato di precisione',
    },
    gateways: (n) => `${n} gateway`,
    verdictHead: ['Risultato', 'Significato'],
    verdicts: [
      ['Consegnabile', 'La casella esiste e accetterà la posta'],
      ['Non consegnabile', 'La casella non esiste'],
      ['Rischiosa', "L'indirizzo esiste ma comporta un rischio di consegna"],
      ['Sconosciuta', "Non siamo riusciti a verificare l'indirizzo, e il credito viene rimborsato"],
    ],
    bench: {
      resolved: 'degli indirizzi catch-all risolti',
      accuracy: 'precisione complessiva misurata',
      source: (n) => `I dati di ${n} vengono da un test condotto da ${LEADMAGIC_BENCHMARK.publisher}, pubblicato il ${LM_DATE.it}, su 10.000 email B2B reali, il 28% delle quali su domini catch-all.`,
      caveat: 'Questo test è stato pubblicato da LeadMagic, che vende un verificatore email concorrente e si è classificato primo nei propri risultati. Leggilo come un test di un fornitore, non come uno studio neutrale. Giggal.ai non era tra gli strumenti misurati.',
    },
    heroCta: 'Inizia gratis con 1.000 crediti',
    compareAll: 'Confronta tutti i verificatori (in inglese)',
    tryHeading: 'Provalo sulla tua lista',
    faqHeading: 'Domande frequenti',
    keepReading: 'Continua a leggere',
    related: [
      { href: '/email-checker', anchor: 'verifica email gratis' },
      { href: '/alternatives', anchor: 'confronta tutti i verificatori' },
      { href: '/catch-all-verification', anchor: 'verifica catch-all ed email rischiose' },
      { href: '/seg-email-verification', anchor: 'email protette da gateway SEG' },
      { href: '/pricing', anchor: 'prezzi e crediti' },
    ],
    h2hHeading: (n) => `${n}: i confronti diretti`,
    h2hProse: (n) => [`Guarda come si colloca ${n} rispetto ai verificatori che seguiamo di più, con Giggal.ai in ogni pagina come terza opzione. La griglia completa è nella `, 'pagina dei confronti', ' (in inglese).'],
    breadcrumbAlternatives: 'Alternative',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    toolLead: 'Per controllare un singolo indirizzo, usa la ',
  },
  de: {
    enSuffix: ' (Englisch)',
    bottomLine: 'Kurz gesagt',
    volume: 'Volumen',
    perMonth: '/Monat',
    est: 'geschätzt',
    estimateNote: (n) => `Schätzung aus Drittquellen, nicht auf der Preisseite von ${n} bestätigt.`,
    checked: (n, d) => [`Preise von ${n} am ${d} geprüft. Preise können sich geändert haben, siehe die `, `Preisseite von ${n}`, '.'],
    yes: 'Ja',
    no: 'Nein',
    partial: 'Teilweise',
    rows: {
      price10k: 'Preis für 10.000 Credits',
      catchAll: 'Catch-all-Verifizierung',
      catchAllPricing: 'Kosten für Catch-all',
      seg: 'Prüfung hinter SEGs',
      expiry: 'Verfall der Credits',
      free: 'Gratis-Kontingent',
      chargesUnknown: 'Berechnet unbekannte Ergebnisse',
      accuracy: 'Genauigkeitsangabe',
    },
    gateways: (n) => `${n} Gateways`,
    verdictHead: ['Ergebnis', 'Bedeutung'],
    verdicts: [
      ['Zustellbar', 'Das Postfach existiert und nimmt Post an'],
      ['Unzustellbar', 'Das Postfach existiert nicht'],
      ['Riskant', 'Die Adresse existiert, birgt aber ein Zustellrisiko'],
      ['Unbekannt', 'Die Adresse ließ sich nicht prüfen. Der Credit wird erstattet'],
    ],
    bench: {
      resolved: 'der Catch-all-Adressen aufgelöst',
      accuracy: 'gemessene Gesamtgenauigkeit',
      source: (n) => `Die Zahlen für ${n} stammen aus einem Test von ${LEADMAGIC_BENCHMARK.publisher}, veröffentlicht am ${LM_DATE.de}, mit 10.000 echten B2B-E-Mails, davon 28${NB}% auf Catch-all-Domains.`,
      caveat: 'Dieser Test wurde von LeadMagic veröffentlicht, das selbst einen konkurrierenden E-Mail-Verifizierer verkauft und sich in den eigenen Ergebnissen auf Platz eins gesetzt hat. Lesen Sie ihn als Anbietertest, nicht als neutrale Studie. Giggal.ai gehörte nicht zu den getesteten Tools.',
    },
    heroCta: 'Kostenlos starten mit 1.000 Credits',
    compareAll: 'Alle Verifizierer vergleichen (Englisch)',
    tryHeading: 'Testen Sie es mit Ihrer eigenen Liste',
    faqHeading: 'Häufige Fragen',
    keepReading: 'Weiterlesen',
    related: [
      { href: '/email-checker', anchor: 'E-Mail-Adresse prüfen' },
      { href: '/alternatives', anchor: 'Alle Verifizierer vergleichen' },
      { href: '/catch-all-verification', anchor: 'Catch-all- und riskante E-Mails prüfen' },
      { href: '/seg-email-verification', anchor: 'E-Mails hinter Secure Email Gateways' },
      { href: '/pricing', anchor: 'Preise und Credits' },
    ],
    h2hHeading: (n) => `${n} im direkten Vergleich`,
    h2hProse: (n) => [`So schneidet ${n} im Vergleich mit den Verifizierern ab, die wir am genauesten verfolgen. Giggal.ai ist auf jeder Seite die dritte Option. Die vollständige Tabelle finden Sie in der `, 'Vergleichsübersicht', ' (Englisch).'],
    breadcrumbAlternatives: 'Alternativen',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    toolLead: 'Eine einzelne Adresse testen Sie hier: ',
  },
  es: {
    enSuffix: ' (en inglés)',
    bottomLine: 'En resumen',
    volume: 'Volumen',
    perMonth: '/mes',
    est: 'est.',
    estimateNote: (n) => `Estimación de fuentes externas, no confirmada en la página de precios de ${n}.`,
    checked: (n, d) => [`Precios de ${n} comprobados el ${d}. Los precios pueden haber cambiado, consulta la `, `página de precios de ${n}`, '.'],
    yes: 'Sí',
    no: 'No',
    partial: 'Parcial',
    rows: {
      price10k: 'Precio por 10.000 créditos',
      catchAll: 'Verificación catch-all',
      catchAllPricing: 'Coste del catch-all',
      seg: 'Verificación tras SEG',
      expiry: 'Caducidad de los créditos',
      free: 'Plan gratuito',
      chargesUnknown: 'Cobra los resultados desconocidos',
      accuracy: 'Dato de precisión',
    },
    gateways: (n) => `${n} gateways`,
    verdictHead: ['Resultado', 'Significado'],
    verdicts: [
      ['Entregable', 'El buzón existe y aceptará el correo'],
      ['No entregable', 'El buzón no existe'],
      ['Arriesgado', 'La dirección existe pero conlleva un riesgo de entrega'],
      ['Desconocido', 'No pudimos verificar la dirección, y el crédito se reembolsa'],
    ],
    bench: {
      resolved: 'de las direcciones catch-all resueltas',
      accuracy: 'precisión global medida',
      source: (n) => `Los datos de ${n} vienen de una prueba realizada por ${LEADMAGIC_BENCHMARK.publisher}, publicada el ${LM_DATE.es}, con 10.000 correos B2B reales, el 28% de ellos en dominios catch-all.`,
      caveat: 'Esta prueba la publicó LeadMagic, que vende un verificador de correo competidor y se situó en primer lugar en sus propios resultados. Léela como una prueba de un proveedor, no como un estudio neutral. Giggal.ai no estaba entre las herramientas medidas.',
    },
    heroCta: 'Empieza gratis con 1.000 créditos',
    compareAll: 'Compara todos los verificadores (en inglés)',
    tryHeading: 'Pruébalo con tu propia lista',
    faqHeading: 'Preguntas frecuentes',
    keepReading: 'Sigue leyendo',
    related: [
      { href: '/email-checker', anchor: 'validar el correo gratis' },
      { href: '/alternatives', anchor: 'compara todos los verificadores' },
      { href: '/catch-all-verification', anchor: 'verificar correos catch-all y arriesgados' },
      { href: '/seg-email-verification', anchor: 'correos protegidos por gateways SEG' },
      { href: '/pricing', anchor: 'precios y créditos' },
    ],
    h2hHeading: (n) => `${n}: comparativas directas`,
    h2hProse: (n) => [`Mira cómo se sitúa ${n} frente a los verificadores que más seguimos, con Giggal.ai en cada página como tercera opción. La tabla completa está en la `, 'página de comparativas', ' (en inglés).'],
    breadcrumbAlternatives: 'Alternativas',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    toolLead: 'Para una sola dirección puedes ',
  },
  'pt-br': {
    enSuffix: ' (em inglês)',
    bottomLine: 'Em resumo',
    volume: 'Volume',
    perMonth: '/mês',
    est: 'est.',
    estimateNote: (n) => `Estimativa de fontes externas, não confirmada na página de preços do ${n}.`,
    checked: (n, d) => [`Preços do ${n} conferidos em ${d}. Os preços podem ter mudado, veja a `, `página de preços do ${n}`, '.'],
    yes: 'Sim',
    no: 'Não',
    partial: 'Parcial',
    rows: {
      price10k: 'Preço por 10.000 créditos',
      catchAll: 'Verificação catch-all',
      catchAllPricing: 'Custo do catch-all',
      seg: 'Verificação atrás de SEG',
      expiry: 'Validade dos créditos',
      free: 'Plano grátis',
      chargesUnknown: 'Cobra resultados desconhecidos',
      accuracy: 'Dado de precisão',
    },
    gateways: (n) => `${n} gateways`,
    verdictHead: ['Resultado', 'Significado'],
    verdicts: [
      ['Entregável', 'A caixa existe e vai aceitar o e-mail'],
      ['Não entregável', 'A caixa não existe'],
      ['Arriscado', 'O endereço existe, mas tem risco de entrega'],
      ['Desconhecido', 'Não conseguimos verificar o endereço, e o crédito é devolvido'],
    ],
    bench: {
      resolved: 'dos endereços catch-all resolvidos',
      accuracy: 'precisão geral medida',
      source: (n) => `Os dados do ${n} vêm de um teste feito pela ${LEADMAGIC_BENCHMARK.publisher}, publicado em ${LM_DATE['pt-br']}, com 10.000 e-mails B2B reais, 28% deles em domínios catch-all.`,
      caveat: 'Este teste foi publicado pela LeadMagic, que vende um verificador de e-mail concorrente e se colocou em primeiro lugar nos próprios resultados. Leia como um teste de fornecedor, não como um estudo neutro. A Giggal.ai não estava entre as ferramentas medidas.',
    },
    heroCta: 'Comece grátis com 1.000 créditos',
    compareAll: 'Compare todos os verificadores (em inglês)',
    tryHeading: 'Teste na sua própria lista',
    faqHeading: 'Perguntas frequentes',
    keepReading: 'Continue lendo',
    related: [
      { href: '/email-checker', anchor: 'verificação de e-mail grátis' },
      { href: '/alternatives', anchor: 'compare todos os verificadores' },
      { href: '/catch-all-verification', anchor: 'verificar e-mails catch-all e arriscados' },
      { href: '/seg-email-verification', anchor: 'e-mails protegidos por gateways SEG' },
      { href: '/pricing', anchor: 'preços e créditos' },
    ],
    h2hHeading: (n) => `${n}: comparativos diretos`,
    h2hProse: (n) => [`Veja como o ${n} se sai contra os verificadores que mais acompanhamos, com a Giggal.ai em cada página como terceira opção. A grade completa está na `, 'página de comparativos', ' (em inglês).'],
    breadcrumbAlternatives: 'Alternativas',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    toolLead: 'Para um único endereço, use a ',
  },
  fr: {
    enSuffix: ' (en anglais)',
    bottomLine: 'En bref',
    volume: 'Volume',
    perMonth: '/mois',
    est: 'est.',
    estimateNote: (n) => `Estimation issue de sources tierces, non confirmée sur la page de tarifs ${deFr(n)}.`,
    checked: (n, d) => [`Tarifs ${deFr(n)} vérifiés le ${d}. Les prix ont pu changer, voir la `, `page de tarifs ${deFr(n)}`, '.'],
    yes: 'Oui',
    no: 'Non',
    partial: 'Partiel',
    rows: {
      price10k: 'Prix pour 10 000 crédits',
      catchAll: 'Vérification catch-all',
      catchAllPricing: 'Coût du catch-all',
      seg: 'Vérification derrière un SEG',
      expiry: 'Expiration des crédits',
      free: 'Offre gratuite',
      chargesUnknown: 'Facture les résultats inconnus',
      accuracy: 'Chiffre de précision',
    },
    gateways: (n) => `${n} passerelles`,
    verdictHead: ['Résultat', 'Signification'],
    verdicts: [
      ['Distribuable', 'La boîte existe et acceptera le courrier'],
      ['Non distribuable', "La boîte n'existe pas"],
      ['Risqué', "L'adresse existe mais présente un risque de délivrabilité"],
      ['Inconnu', "Nous n'avons pas pu vérifier l'adresse, et le crédit est remboursé"],
    ],
    bench: {
      resolved: 'des adresses catch-all résolues',
      accuracy: 'précision globale mesurée',
      source: (n) => `Les chiffres de ${n} viennent d'un test réalisé par ${LEADMAGIC_BENCHMARK.publisher}, publié le ${LM_DATE.fr}, sur 10 000 vrais emails B2B, dont 28${NB}% sur des domaines catch-all.`,
      caveat: "Ce test a été publié par LeadMagic, qui vend un vérificateur d'email concurrent et s'est classé premier dans ses propres résultats. Lisez-le comme un test d'éditeur, pas comme une étude neutre. Giggal.ai ne faisait pas partie des outils mesurés.",
    },
    heroCta: 'Commencer gratuitement avec 1 000 crédits',
    compareAll: 'Comparer tous les vérificateurs (en anglais)',
    tryHeading: 'Essayez-le sur votre propre liste',
    faqHeading: 'Questions fréquentes',
    keepReading: 'À lire aussi',
    related: [
      { href: '/email-checker', anchor: 'vérifier une adresse mail' },
      { href: '/alternatives', anchor: 'comparer tous les vérificateurs' },
      { href: '/catch-all-verification', anchor: 'vérifier les emails catch-all et risqués' },
      { href: '/seg-email-verification', anchor: 'emails protégés par une passerelle SEG' },
      { href: '/pricing', anchor: 'tarifs et crédits' },
    ],
    h2hHeading: (n) => `${n} : les comparatifs directs`,
    h2hProse: (n) => [`Voyez comment ${n} se situe face aux vérificateurs que nous suivons le plus, avec Giggal.ai sur chaque page comme troisième option. La grille complète est sur la `, 'page des comparatifs', ' (en anglais).'],
    breadcrumbAlternatives: 'Alternatives',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    toolLead: 'Pour une seule adresse, vous pouvez ',
  },
  nl: {
    enSuffix: ' (in het Engels)',
    bottomLine: 'In het kort',
    volume: 'Volume',
    perMonth: '/maand',
    est: 'schatting',
    estimateNote: (n) => `Schatting op basis van bronnen van derden, niet bevestigd op de prijspagina van ${n}.`,
    checked: (n, d) => [`Prijzen van ${n} gecontroleerd op ${d}. De prijzen kunnen zijn veranderd, zie de `, `prijspagina van ${n}`, '.'],
    yes: 'Ja',
    no: 'Nee',
    partial: 'Gedeeltelijk',
    rows: {
      price10k: 'Prijs voor 10.000 credits',
      catchAll: 'Catch-all-verificatie',
      catchAllPricing: 'Kosten van catch-all',
      seg: 'Verificatie achter een SEG',
      expiry: 'Geldigheid van credits',
      free: 'Gratis plan',
      chargesUnknown: 'Rekent onbekende resultaten af',
      accuracy: 'Cijfer voor nauwkeurigheid',
    },
    gateways: (n) => `${n} gateways`,
    verdictHead: ['Resultaat', 'Betekenis'],
    verdicts: [
      ['Bezorgbaar', 'De mailbox bestaat en accepteert mail'],
      ['Niet bezorgbaar', 'De mailbox bestaat niet'],
      ['Riskant', 'Het adres bestaat, maar er is een risico bij de bezorging'],
      ['Onbekend', 'We konden het adres niet controleren, en de credit wordt terugbetaald'],
    ],
    bench: {
      resolved: 'van de catch-all-adressen opgelost',
      accuracy: 'gemeten totale nauwkeurigheid',
      source: (n) => `De cijfers van ${n} komen uit een test van ${LEADMAGIC_BENCHMARK.publisher}, gepubliceerd op ${LM_DATE.nl}, met 10.000 echte B2B-e-mailadressen, waarvan 28% op catch-all-domeinen.`,
      caveat: 'Deze test is gepubliceerd door LeadMagic, dat zelf een concurrerende tool voor e-mailverificatie verkoopt en in de eigen resultaten als eerste eindigde. Lees het als een test van een leverancier, niet als een neutraal onderzoek. Giggal.ai zat niet bij de gemeten tools.',
    },
    heroCta: 'Gratis beginnen met 1.000 credits',
    compareAll: 'Alle verificatietools vergelijken (in het Engels)',
    tryHeading: 'Probeer het op je eigen lijst',
    faqHeading: 'Veelgestelde vragen',
    keepReading: 'Lees ook',
    related: [
      { href: '/email-checker', anchor: 'mailadres controleren' },
      { href: '/alternatives', anchor: 'alle verificatietools vergelijken' },
      { href: '/catch-all-verification', anchor: 'catch-all- en riskante e-mailadressen controleren' },
      { href: '/seg-email-verification', anchor: 'e-mailadressen achter een SEG-gateway' },
      { href: '/pricing', anchor: 'prijzen en credits' },
    ],
    h2hHeading: (n) => `${n}: de directe vergelijkingen`,
    h2hProse: (n) => [`Bekijk hoe ${n} het doet tegenover de verificatietools die we het meest volgen, met Giggal.ai op elke pagina als derde optie. Het volledige overzicht staat op de `, 'pagina met vergelijkingen', ' (in het Engels).'],
    breadcrumbAlternatives: 'Alternatieven',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    toolLead: 'Voor één adres kun je gratis een ',
  },
  pl: {
    enSuffix: ' (po angielsku)',
    bottomLine: 'W skrócie',
    volume: 'Wolumen',
    perMonth: '/mies.',
    est: 'szac.',
    estimateNote: (n) => `Szacunek z zewnętrznych źródeł, niepotwierdzony w cenniku ${n}.`,
    checked: (n, d) => [`Ceny ${n} sprawdzone ${d}. Ceny mogły się zmienić, zobacz `, `cennik ${n}`, '.'],
    yes: 'Tak',
    no: 'Nie',
    partial: 'Częściowo',
    rows: {
      price10k: 'Cena za 10 000 kredytów',
      catchAll: 'Weryfikacja catch-all',
      catchAllPricing: 'Koszt catch-all',
      seg: 'Weryfikacja adresów za SEG',
      expiry: 'Ważność kredytów',
      free: 'Darmowy pakiet',
      chargesUnknown: 'Opłata za wyniki nieznane',
      accuracy: 'Deklarowana dokładność',
    },
    // 1 bramka, 2-4 bramki (not 12-14), 5+ bramek. Giggal's count is 15.
    gateways: (n) => `${n} ${n === 1 ? 'bramka' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'bramki' : 'bramek'}`,
    verdictHead: ['Wynik', 'Znaczenie'],
    verdicts: [
      ['Dostarczalny', 'Skrzynka istnieje i przyjmie pocztę'],
      ['Niedostarczalny', 'Skrzynka nie istnieje'],
      ['Ryzykowny', 'Adres istnieje, ale wiąże się z ryzykiem niedostarczenia'],
      ['Nieznany', 'Nie udało się sprawdzić adresu, a kredyt wraca na konto'],
    ],
    bench: {
      resolved: 'rozstrzygniętych adresów catch-all',
      accuracy: 'zmierzona dokładność ogólna',
      source: (n) => `Dane ${n} pochodzą z testu przeprowadzonego przez ${LEADMAGIC_BENCHMARK.publisher}, opublikowanego ${LM_DATE.pl}, na próbie 10 000 prawdziwych adresów e-mail B2B, z których 28% było w domenach catch-all.`,
      caveat: 'Ten test opublikował LeadMagic, który sprzedaje konkurencyjny weryfikator e-mail i zajął pierwsze miejsce we własnych wynikach. Traktuj go jako test dostawcy, a nie neutralne badanie. Giggal.ai nie był wśród testowanych narzędzi.',
    },
    heroCta: 'Zacznij za darmo z 1000 kredytów',
    compareAll: 'Porównaj wszystkie weryfikatory (po angielsku)',
    tryHeading: 'Sprawdź na własnej liście',
    faqHeading: 'Najczęstsze pytania',
    keepReading: 'Czytaj dalej',
    related: [
      { href: '/email-checker', anchor: 'darmowy weryfikator email' },
      { href: '/alternatives', anchor: 'porównaj wszystkie weryfikatory' },
      { href: '/catch-all-verification', anchor: 'weryfikacja adresów catch-all i ryzykownych' },
      { href: '/seg-email-verification', anchor: 'adresy chronione przez bramki SEG' },
      { href: '/pricing', anchor: 'cennik i kredyty' },
    ],
    h2hHeading: (n) => `${n}: porównania bezpośrednie`,
    h2hProse: (n) => [`Zobacz, jak ${n} wypada na tle weryfikatorów, które śledzimy najdokładniej. Giggal.ai jest na każdej stronie trzecią opcją. Pełna tabela jest na `, 'stronie porównań', ' (po angielsku).'],
    breadcrumbAlternatives: 'Alternatywy',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    // Rendered as: toolLead + <link>related[0].anchor</link> + "."
    toolLead: 'Pojedynczy adres sprawdzisz tutaj: ',
  },
  id: {
    enSuffix: ' (dalam bahasa Inggris)',
    bottomLine: 'Ringkasnya',
    volume: 'Volume',
    perMonth: '/bulan',
    est: 'perkiraan',
    estimateNote: (n) => `Perkiraan dari sumber pihak ketiga, tidak dikonfirmasi di halaman harga ${n}.`,
    checked: (n, d) => [`Harga ${n} dicek pada ${d}. Harga bisa saja sudah berubah, lihat `, `halaman harga ${n}`, '.'],
    yes: 'Ya',
    no: 'Tidak',
    partial: 'Sebagian',
    rows: {
      price10k: 'Harga untuk 10.000 kredit',
      catchAll: 'Verifikasi catch-all',
      catchAllPricing: 'Biaya catch-all',
      seg: 'Verifikasi di balik SEG',
      expiry: 'Masa berlaku kredit',
      free: 'Paket gratis',
      chargesUnknown: 'Menagih hasil tidak diketahui',
      accuracy: 'Klaim akurasi',
    },
    gateways: (n) => `${n} gateway`,
    verdictHead: ['Hasil', 'Arti'],
    verdicts: [
      ['Dapat dikirim', 'Kotak masuknya ada dan menerima email'],
      ['Tidak dapat dikirim', 'Kotak masuknya tidak ada'],
      ['Berisiko', 'Alamatnya ada, tetapi ada risiko saat pengiriman'],
      ['Tidak diketahui', 'Kami tidak bisa mengecek alamatnya, dan kreditnya dikembalikan'],
    ],
    bench: {
      resolved: 'alamat catch-all terselesaikan',
      accuracy: 'akurasi keseluruhan yang diukur',
      source: (n) => `Angka ${n} berasal dari uji oleh ${LEADMAGIC_BENCHMARK.publisher}, yang dipublikasikan pada ${LM_DATE.id}, dengan 10.000 alamat email B2B asli, 28% di antaranya berada di domain catch-all.`,
      caveat: 'Uji ini dipublikasikan oleh LeadMagic, yang juga menjual alat verifikasi email pesaing dan menempati posisi pertama dalam hasilnya sendiri. Baca uji ini sebagai uji dari vendor, bukan sebagai studi yang netral. Giggal.ai tidak termasuk alat yang diuji.',
    },
    heroCta: 'Mulai gratis dengan 1.000 kredit',
    compareAll: 'Bandingkan semua alat verifikasi (dalam bahasa Inggris)',
    tryHeading: 'Coba pada daftar Anda sendiri',
    faqHeading: 'Pertanyaan umum',
    keepReading: 'Baca juga',
    related: [
      { href: '/email-checker', anchor: 'cek email valid secara gratis' },
      { href: '/alternatives', anchor: 'bandingkan semua alat verifikasi' },
      { href: '/catch-all-verification', anchor: 'cek alamat email catch-all dan berisiko' },
      { href: '/seg-email-verification', anchor: 'alamat email di balik gateway SEG' },
      { href: '/pricing', anchor: 'harga dan kredit' },
    ],
    h2hHeading: (n) => `${n}: perbandingan langsung`,
    h2hProse: (n) => [`Lihat bagaimana ${n} dibandingkan dengan alat verifikasi yang paling sering kami pantau, dengan Giggal.ai sebagai pilihan ketiga di setiap halaman. Ringkasan lengkapnya ada di `, 'halaman perbandingan', ' (dalam bahasa Inggris).'],
    breadcrumbAlternatives: 'Alternatif',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    // Rendered as: toolLead + <link>related[0].anchor</link> + "."
    toolLead: 'Untuk satu alamat, Anda bisa ',
  },
  ja: {
    enSuffix: '（英語）',
    bottomLine: '要点',
    volume: '件数',
    perMonth: '/月',
    est: '推定',
    estimateNote: (n) => `第三者の情報源による推定値です。${n}の料金ページでは確認できていません。`,
    checked: (n, d) => [`${n}の料金は${d}に確認しました。料金は変わっている可能性があります。最新の料金は`, `${n}の料金ページ`, 'でご確認ください。'],
    yes: 'あり',
    no: 'なし',
    partial: '一部',
    rows: {
      price10k: '10,000クレジットの料金',
      catchAll: 'キャッチオールドメインの検証',
      catchAllPricing: 'キャッチオールドメインの料金',
      seg: 'SEGの背後の検証',
      expiry: 'クレジットの有効期限',
      free: '無料枠',
      chargesUnknown: '不明の結果への課金',
      accuracy: '正確性の主張',
    },
    gateways: (n) => `${n}のゲートウェイ`,
    verdictHead: ['結果', '意味'],
    verdicts: [
      ['配信可能', 'メールボックスが存在し、メールを受け付けます'],
      ['配信不可', 'メールボックスが存在しません'],
      ['リスクあり', 'アドレスは存在しますが、配信にリスクがあります'],
      ['不明', 'アドレスを確認できませんでした。クレジットは返却されます'],
    ],
    bench: {
      resolved: 'キャッチオールドメインのアドレスで結果を出せた割合',
      accuracy: '測定された全体の正確性',
      source: (n) => `${n}の数値は、${LEADMAGIC_BENCHMARK.publisher}が${LM_DATE.ja}に公開したテストによるものです。実在するB2Bのメールアドレス10,000件を使い、そのうち28%がキャッチオールドメインのアドレスでした。`,
      caveat: 'このテストを公開したLeadMagicは、競合するメールアドレス検証ツールを販売しており、自社の結果で1位になっています。中立的な調査ではなく、ベンダーによるテストとしてお読みください。Giggal.aiはテストの対象に含まれていません。',
    },
    heroCta: '無料クレジット1,000件で始める',
    compareAll: 'すべての検証ツールを比較（英語）',
    tryHeading: 'ご自身のリストで試してください',
    faqHeading: 'よくある質問',
    keepReading: 'あわせて読みたい',
    related: [
      { href: '/email-checker', anchor: 'メールアドレスの存在確認（無料）' },
      { href: '/alternatives', anchor: 'すべての検証ツールを比較' },
      { href: '/catch-all-verification', anchor: 'キャッチオールドメインとリスクありのアドレスの検証' },
      { href: '/seg-email-verification', anchor: 'セキュアメールゲートウェイ（SEG）の背後のアドレス' },
      { href: '/pricing', anchor: '料金とクレジット' },
    ],
    h2hHeading: (n) => `${n}とほかの検証ツールの直接比較`,
    h2hProse: (n) => [`よく比較される検証ツールと${n}を比べたページです。どのページにも、3つ目の選択肢としてGiggal.aiを載せています。全体の表は`, '比較ページ', '（英語）にあります。'],
    breadcrumbAlternatives: '代替ツール',
    featureHeading: (n) => `${n}とGiggal.aiの比較`,
    // Rendered as: toolLead + <link>related[0].anchor</link> + "."
    toolLead: '1件のアドレスを確認するには：',
  },
  ko: {
    enSuffix: '(영어)',
    bottomLine: '핵심 요약',
    volume: '수량',
    perMonth: '/월',
    est: '추정',
    estimateNote: (n) => `제3자 출처를 바탕으로 한 추정치이며, ${n} 요금 페이지에서는 확인되지 않았습니다.`,
    checked: (n, d) => [`${n} 가격은 ${d}에 확인했습니다. 가격은 바뀌었을 수 있으므로 `, `${n} 요금 페이지`, '를 확인하십시오.'],
    yes: '있음',
    no: '없음',
    partial: '일부',
    rows: {
      price10k: '크레딧 10,000개 가격',
      catchAll: '캐치올 검증',
      catchAllPricing: '캐치올 검증 가격',
      seg: 'SEG 뒤의 주소 검증',
      expiry: '크레딧 유효기간',
      free: '무료 제공량',
      chargesUnknown: '“알 수 없음” 결과 과금',
      accuracy: '정확도 수치',
    },
    gateways: (n) => `게이트웨이 ${n}종`,
    verdictHead: ['결과', '의미'],
    verdicts: [
      ['전송 가능', '메일함이 존재하며 메일을 받습니다'],
      ['전송 불가', '메일함이 존재하지 않습니다'],
      ['위험', '주소는 존재하지만 전송에 위험이 있습니다'],
      ['알 수 없음', '주소를 검증할 수 없었으며, 크레딧은 환불됩니다'],
    ],
    bench: {
      resolved: '결과를 낸 캐치올 도메인 주소 비율',
      accuracy: '측정된 전체 정확도',
      // LEADMAGIC_BENCHMARK.publisher is "LeadMagic" (ends in a consonant
      // sound), so the subject particle is 이.
      source: (n) => `${n}의 수치는 ${LEADMAGIC_BENCHMARK.publisher}이 ${LM_DATE.ko}에 공개한 테스트에서 나온 것입니다. 실제 B2B 이메일 10,000개를 사용했으며, 그중 28%는 캐치올 도메인 주소였습니다.`,
      caveat: '이 테스트를 공개한 LeadMagic은 경쟁 이메일 검증 도구를 판매하며, 자체 결과에서 1위를 차지했습니다. 중립적인 연구가 아니라 판매 업체가 진행한 테스트로 보아야 합니다. Giggal.ai는 테스트 대상에 포함되지 않았습니다.',
    },
    heroCta: '무료 크레딧 1,000개로 시작하기',
    compareAll: '모든 검증 도구 비교(영어)',
    tryHeading: '보유한 리스트로 직접 시험해 보기',
    faqHeading: '자주 묻는 질문',
    keepReading: '함께 읽을 글',
    related: [
      { href: '/email-checker', anchor: '무료 이메일 유효성 검사 도구' },
      { href: '/alternatives', anchor: '모든 검증 도구 비교' },
      { href: '/catch-all-verification', anchor: '캐치올 도메인 주소와 위험 주소 검증' },
      { href: '/seg-email-verification', anchor: '보안 이메일 게이트웨이(SEG) 뒤의 주소' },
      { href: '/pricing', anchor: '요금과 크레딧' },
    ],
    h2hHeading: (n) => `${n} 및 다른 검증 도구 직접 비교`,
    h2hProse: (n) => [`자주 비교되는 검증 도구들과 ${n} 서비스를 비교한 페이지입니다. 모든 페이지에 세 번째 선택지로 Giggal.ai를 함께 실었습니다. 전체 표는 `, '비교 페이지', '(영어)에 있습니다.'],
    breadcrumbAlternatives: '대안',
    featureHeading: (n) => `${n} vs Giggal.ai`,
    // Rendered as: toolLead + <link>related[0].anchor</link> + "."
    toolLead: '주소 1개만 확인하려면 다음을 쓰십시오: ',
  },
  tr: {
    enSuffix: ' (İngilizce)',
    bottomLine: 'Kısaca',
    volume: 'Miktar',
    perMonth: '/ay',
    est: 'tahmin',
    estimateNote: (n) => `Üçüncü taraf kaynaklardan alınan tahmin. ${n} fiyat sayfasında doğrulanmadı.`,
    checked: (n, d) => [`${n} fiyatları ${d} tarihinde kontrol edildi. Fiyatlar değişmiş olabilir. Güncel fiyatlar için `, `${n} fiyat sayfasına`, ' bakın.'],
    yes: 'Evet',
    no: 'Hayır',
    partial: 'Kısmen',
    rows: {
      price10k: '10.000 kredinin fiyatı',
      catchAll: 'Catch-all doğrulama',
      catchAllPricing: 'Catch-all doğrulama ücreti',
      seg: 'SEG arkasındaki adresleri doğrulama',
      expiry: 'Kredilerin geçerlilik süresi',
      free: 'Ücretsiz paket',
      chargesUnknown: 'Bilinmiyor sonuçlarını ücretlendirir',
      accuracy: 'Doğruluk rakamı',
    },
    gateways: (n) => `${n} ağ geçidi`,
    verdictHead: ['Sonuç', 'Anlamı'],
    verdicts: [
      ['Teslim edilebilir', 'Posta kutusu var ve e-posta kabul eder'],
      ['Teslim edilemez', 'Posta kutusu yok'],
      ['Riskli', 'Adres var, ancak teslim edilebilirlik açısından risk taşır'],
      ['Bilinmiyor', 'Adresi doğrulayamadık ve kredi iade edilir'],
    ],
    bench: {
      resolved: 'sonuç verilen catch-all adres oranı',
      accuracy: 'ölçülen genel doğruluk',
      source: (n) => `${n} rakamları, ${LEADMAGIC_BENCHMARK.publisher} tarafından ${LM_DATE.tr} tarihinde yayınlanan bir testten alınmıştır. Testte 10.000 gerçek B2B e-posta adresi kullanıldı ve bunların %28'i catch-all alan adlarındaydı.`,
      caveat: 'Bu testi, rakip bir e-posta doğrulama aracı satan LeadMagic yayınladı. LeadMagic kendi sonuçlarında kendini birinci sıraya koydu. Bu testi tarafsız bir çalışma olarak değil, bir sağlayıcının yaptığı test olarak okuyun. Giggal.ai bu testte ölçülen araçlar arasında değildi.',
    },
    heroCta: '1.000 krediyle ücretsiz başlayın',
    compareAll: 'Tüm doğrulama araçlarını karşılaştırın (İngilizce)',
    tryHeading: 'Kendi listenizde deneyin',
    faqHeading: 'Sık sorulan sorular',
    keepReading: 'Okumaya devam edin',
    related: [
      { href: '/email-checker', anchor: 'ücretsiz mail adresi doğrulama aracı' },
      { href: '/alternatives', anchor: 'tüm doğrulama araçlarını karşılaştırın' },
      { href: '/catch-all-verification', anchor: 'catch-all ve riskli e-posta adreslerini doğrulayın' },
      { href: '/seg-email-verification', anchor: 'SEG ağ geçitleri arkasındaki e-posta adresleri' },
      { href: '/pricing', anchor: 'fiyatlar ve krediler' },
    ],
    h2hHeading: (n) => `${n} için birebir karşılaştırmalar`,
    h2hProse: (n) => [`${n} aracını en sık takip ettiğimiz doğrulama araçlarıyla karşılaştırın. Her sayfada üçüncü seçenek olarak Giggal.ai da yer alır. Tablonun tamamını `, 'karşılaştırma sayfasında', ' görebilirsiniz (İngilizce).'],
    breadcrumbAlternatives: 'Alternatifler',
    featureHeading: (n) => `${n} ve Giggal.ai karşılaştırması`,
    // Rendered as: toolLead + <link>related[0].anchor</link> + "."
    toolLead: 'Tek bir adres için şu aracı kullanabilirsiniz: ',
  },
}

// ── Translated competitor facts ──────────────────────────────────────────────
type Facts = AltFacts

const GIGGAL_FACTS: Record<L10nLocale, { freeTier: string; creditsExpire: string; catchAllCreditCost: string; claimedAccuracy: string; category: string }> = {
  it: { freeTier: '1.000 crediti, senza carta, validi sul caricamento in blocco', creditsExpire: 'I crediti non scadono mai, senza condizioni', catchAllCreditCost: '1 credito, come qualsiasi altra verifica', claimedAccuracy: 'Dichiara 98,5%', category: 'Verificatore catch-all e SEG' },
  de: { freeTier: '1.000 Credits, ohne Karte, auch für einen Massen-Upload', creditsExpire: 'Credits verfallen nie, ohne Bedingungen', catchAllCreditCost: '1 Credit, wie jede andere Prüfung', claimedAccuracy: `Gibt 98,5${NB}% an`, category: 'Catch-all- und SEG-Verifizierer' },
  es: { freeTier: '1.000 créditos, sin tarjeta, válidos en carga masiva', creditsExpire: 'Los créditos no caducan nunca, sin condiciones', catchAllCreditCost: '1 crédito, igual que cualquier otra verificación', claimedAccuracy: 'Declara 98,5%', category: 'Verificador catch-all y SEG' },
  'pt-br': { freeTier: '1.000 créditos, sem cartão, válidos em envio em massa', creditsExpire: 'Os créditos nunca expiram, sem condições', catchAllCreditCost: '1 crédito, como qualquer outra verificação', claimedAccuracy: 'Declara 98,5%', category: 'Verificador catch-all e SEG' },
  fr: { freeTier: '1 000 crédits, sans carte, utilisables en masse', creditsExpire: "Les crédits n'expirent jamais, sans condition.", catchAllCreditCost: '1 crédit, comme toute autre vérification', claimedAccuracy: `Annonce 98,5${NB}%`, category: 'Vérificateur catch-all et SEG' },
  nl: { freeTier: '1.000 credits, zonder creditcard, ook voor bulkcontroles', creditsExpire: 'Credits verlopen nooit, zonder voorwaarden', catchAllCreditCost: '1 credit, net als elke andere controle', claimedAccuracy: 'Claimt 98,5%', category: 'Verificatietool voor catch-all en SEG' },
  pl: { freeTier: '1000 kredytów, bez karty, także do masowego importu', creditsExpire: 'Kredyty nigdy nie wygasają, bez żadnych warunków', catchAllCreditCost: '1 kredyt, tak jak każde inne sprawdzenie', claimedAccuracy: 'Deklaruje 98,5%', category: 'Weryfikator catch-all i SEG' },
  id: { freeTier: '1.000 kredit, tanpa kartu kredit, juga untuk pemeriksaan massal', creditsExpire: 'Kredit tidak pernah kedaluwarsa, tanpa syarat', catchAllCreditCost: '1 kredit, sama seperti pemeriksaan lain', claimedAccuracy: 'Mengklaim 98,5%', category: 'Alat verifikasi untuk catch-all dan SEG' },
  ja: { freeTier: '1,000クレジット（クレジットカード不要、一括チェックにも利用可）', creditsExpire: 'クレジットに有効期限はなく、利用条件もありません', catchAllCreditCost: '1クレジット（ほかのチェックと同じ）', claimedAccuracy: '98.5%と主張', category: 'キャッチオールドメインとSEGに対応した検証ツール' },
  ko: { freeTier: '크레딧 1,000개(신용카드 불필요, 대량 검사에도 사용 가능)', creditsExpire: '크레딧에 유효기간이 없고 조건도 없습니다', catchAllCreditCost: '크레딧 1개(다른 검사와 같음)', claimedAccuracy: '98.5% 주장', category: '캐치올 도메인과 SEG를 지원하는 검증 도구' },
  tr: { freeTier: '1.000 kredi, kredi kartı gerekmez, toplu kontrolde de kullanılabilir', creditsExpire: 'Kredilerin süresi hiç dolmaz, hiçbir koşul yoktur', catchAllCreditCost: '1 kredi, diğer tüm doğrulamalarla aynı', claimedAccuracy: '%98,5 iddia eder', category: 'Catch-all ve SEG doğrulama aracı' },
}
export function giggalFacts(locale: L10nLocale) {
  return { ...GIGGAL, ...GIGGAL_FACTS[locale] }
}

// Labels for the wide brand-page layout (components/l10n/AltPageWide.tsx).
// Partial: a language gets an entry when its brand pages ship.
export type { AltWideUi }
export const ALT_WIDE_UI: Partial<Record<L10nLocale, AltWideUi>> = {
  de: {
    keyFacts: (n) => `${n}: die wichtigsten Fakten`,
    factRows: { price10k: '10.000 Prüfungen', free: 'Gratis-Credits', expiry: 'Verfall der Credits', catchAll: 'Catch-all' },
    perMonth: ' im Monat',
    notPublished: 'Nicht veröffentlicht',
  },
}

const FACTS: Record<string, Partial<Record<L10nLocale, Facts>>> = {
  zerobounce: {
    it: { freeTier: '100 crediti al mese', creditsExpire: 'I crediti non scadono', catchAllCreditCost: 'Punteggio AI da 1 a 10, non un esito valido o non valido', claimedAccuracy: 'Dichiara 99,6%' },
    de: { freeTier: '100 Credits pro Monat', creditsExpire: 'Credits verfallen nicht', catchAllCreditCost: 'KI-Score von 1 bis 10, kein gültig oder ungültig', claimedAccuracy: `Gibt 99,6${NB}% an` },
    es: { freeTier: '100 créditos al mes', creditsExpire: 'Los créditos no caducan', catchAllCreditCost: 'Puntuación IA de 1 a 10, sin resultado válido o no válido', claimedAccuracy: 'Declara 99,6%' },
    'pt-br': { freeTier: '100 créditos por mês', creditsExpire: 'Os créditos não expiram', catchAllCreditCost: 'Pontuação de IA de 1 a 10, sem resultado válido ou inválido', claimedAccuracy: 'Declara 99,6%' },
    fr: { freeTier: '100 crédits par mois', creditsExpire: "Les crédits n'expirent pas", catchAllCreditCost: 'Score IA de 1 à 10, pas de résultat valide ou invalide', claimedAccuracy: `Annonce 99,6${NB}%` },
    nl: { freeTier: '100 credits per maand', creditsExpire: 'Credits verlopen niet', catchAllCreditCost: 'AI-score van 1 tot 10, geen geldig of ongeldig', claimedAccuracy: 'Claimt 99,6%' },
    pl: { freeTier: '100 kredytów miesięcznie', creditsExpire: 'Kredyty nie wygasają', catchAllCreditCost: 'Ocena AI od 1 do 10, bez wyniku prawidłowy lub nieprawidłowy', claimedAccuracy: 'Deklaruje 99,6%' },
    id: { freeTier: '100 kredit per bulan', creditsExpire: 'Kredit tidak kedaluwarsa', catchAllCreditCost: 'Skor AI 1 sampai 10, bukan valid atau tidak valid', claimedAccuracy: 'Mengklaim 99,6%' },
    ja: { freeTier: '毎月100クレジット', creditsExpire: 'クレジットに有効期限はありません', catchAllCreditCost: 'AIによる1〜10のスコア。有効・無効の結果は出ません', claimedAccuracy: '99.6%と主張' },
    ko: { freeTier: '매월 크레딧 100개', creditsExpire: '크레딧에 유효기간이 없습니다', catchAllCreditCost: 'AI 점수 1~10, 유효 또는 무효 결과 없음', claimedAccuracy: '99.6% 주장' },
    tr: { freeTier: 'Ayda 100 kredi', creditsExpire: 'Kredilerin süresi dolmaz', catchAllCreditCost: '1 ila 10 arası yapay zekâ puanı, geçerli ya da geçersiz sonucu yok', claimedAccuracy: '%99,6 iddia eder' },
  },
  neverbounce: {
    it: { freeTier: '10 crediti alla registrazione', creditsExpire: "I crediti scadono 12 mesi dopo l'acquisto", catchAllCreditCost: 'Segnati Accept-All, ne risolve pochi' },
    de: { freeTier: '10 Credits bei der Anmeldung', creditsExpire: 'Credits verfallen 12 Monate nach dem Kauf', catchAllCreditCost: 'Als Accept-All markiert, löst wenige auf' },
    es: { freeTier: '10 créditos al registrarse', creditsExpire: 'Los créditos caducan 12 meses después de la compra', catchAllCreditCost: 'Marcados Accept-All, resuelve pocos' },
    'pt-br': { freeTier: '10 créditos no cadastro', creditsExpire: 'Os créditos expiram 12 meses após a compra', catchAllCreditCost: 'Marcados como Accept-All, resolve poucos' },
    fr: { freeTier: "10 crédits à l'inscription", creditsExpire: "Les crédits expirent 12 mois après l'achat", catchAllCreditCost: 'Marqués Accept-All, en résout peu' },
    nl: { freeTier: '10 credits bij registratie', creditsExpire: 'Credits verlopen 12 maanden na aankoop', catchAllCreditCost: 'Gemarkeerd als Accept-All, lost er weinig op' },
    pl: { freeTier: '10 kredytów przy rejestracji', creditsExpire: 'Kredyty wygasają 12 miesięcy po zakupie', catchAllCreditCost: 'Oznaczane jako Accept-All, rozstrzyga niewiele' },
    id: { freeTier: '10 kredit saat mendaftar', creditsExpire: 'Kredit kedaluwarsa 12 bulan setelah pembelian', catchAllCreditCost: 'Ditandai Accept-All, hanya sedikit yang diselesaikan' },
    ja: { freeTier: '登録時に10クレジット', creditsExpire: 'クレジットは購入から12か月で失効します', catchAllCreditCost: 'Accept-Allと表示され、結果が出るのはわずか' },
    ko: { freeTier: '가입 시 크레딧 10개', creditsExpire: '크레딧은 구매 후 12개월이 지나면 만료됩니다', catchAllCreditCost: 'Accept-All로 표시, 결과를 내는 주소는 일부' },
    tr: { freeTier: 'Kayıt sırasında 10 kredi', creditsExpire: 'Kredilerin süresi satın almadan 12 ay sonra dolar', catchAllCreditCost: 'Accept-All olarak işaretlenir, az sayıda adres için sonuç verir' },
  },
  hunter: {
    de: {
      freeTier: '50 Gratis-Credits pro Monat', creditsExpire: 'Plan-Credits werden jeden Monat zurückgesetzt', catchAllCreditCost: 'Als Accept-all markiert, nicht aufgelöst',
      pricingBasisNote: 'Hunter wird als Monatsabo mit gemeinsamen Credits verkauft (eine Prüfung kostet 0,5 Credit). Der Wert für 10.000 ist der kleinste Monatsplan, der so viele Prüfungen abdeckt (Growth, monatlich abgerechnet; jährlich ist es günstiger). Höhere Volumen gibt es nur auf Enterprise-Anfrage. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.',
      notes: { Enterprise: 'Enterprise' },
    },
    es: {
      freeTier: '50 créditos gratis al mes', creditsExpire: 'Los créditos del plan se reinician cada mes', catchAllCreditCost: 'Marcado como accept-all, sin resolver',
      pricingBasisNote: 'Hunter se vende como suscripción mensual con créditos compartidos (cada verificación cuesta 0,5 crédito). La cifra de 10.000 es el plan mensual más pequeño que cubre esas verificaciones (Growth, facturado mensualmente; el pago anual es menor). Los volúmenes mayores se cotizan como Enterprise. Las cifras de Giggal.ai son precios únicos de pago por uso.',
      notes: { Enterprise: 'Enterprise' },
    },
    'pt-br': {
      freeTier: '50 créditos grátis por mês', creditsExpire: 'Os créditos do plano zeram todo mês', catchAllCreditCost: 'Marcado como accept-all, não resolvido',
      pricingBasisNote: 'O Hunter é vendido como assinatura mensal com créditos compartilhados (cada verificação custa 0,5 crédito). O valor de 10.000 é o menor plano mensal que cobre essas verificações (Growth, cobrança mensal; no anual sai mais barato). Volumes maiores são cotados como Enterprise. Os valores da Giggal.ai são preços únicos de pagamento por uso.',
      notes: { Enterprise: 'Enterprise' },
    },
    fr: {
      freeTier: '50 crédits gratuits par mois', creditsExpire: 'Les crédits du forfait sont remis à zéro chaque mois', catchAllCreditCost: 'Signalé accept-all, non résolu',
      pricingBasisNote: "Hunter est vendu en abonnement mensuel avec des crédits mutualisés (une vérification coûte 0,5 crédit). Le chiffre à 10 000 est le plus petit forfait mensuel qui couvre ces vérifications (Growth, facturé au mois ; l'annuel revient moins cher). Les volumes supérieurs sont sur devis Entreprise. Les chiffres de Giggal.ai sont des prix ponctuels, sans abonnement.",
      notes: { Enterprise: 'Entreprise' },
    },
  },
  snovio: {
    it: {
      freeTier: '50 crediti nella prova gratuita', creditsExpire: "I crediti del piano si accumulano finché l'abbonamento è attivo", catchAllCreditCost: 'Segnalato, non risolto',
      pricingBasisNote: "Snov.io è venduto come abbonamento mensile con crediti condivisi (1 credito per verifica). I valori sono il piano mensile più piccolo che copre quelle verifiche (fatturazione mensile; con quella annuale si paga circa il 25% in meno). Un milione al mese è un piano su misura. I valori di Giggal.ai sono prezzi una tantum a consumo.",
      notes: { Custom: 'Su misura' },
    },
    de: {
      freeTier: '50 Credits in der kostenlosen Testphase', creditsExpire: 'Plan-Credits werden übertragen, solange das Abo läuft', catchAllCreditCost: 'Markiert, nicht aufgelöst',
      pricingBasisNote: `Snov.io wird als Monatsabo mit gemeinsamen Credits verkauft (1 Credit pro Prüfung). Die Werte sind der kleinste Monatsplan, der so viele Prüfungen abdeckt (monatlich abgerechnet; jährlich rund 25${NB}% günstiger). Eine Million pro Monat ist ein individueller Plan. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.`,
      notes: { Custom: 'Individuell' },
    },
    es: {
      freeTier: '50 créditos en la prueba gratuita', creditsExpire: 'Los créditos del plan se acumulan mientras la suscripción esté activa', catchAllCreditCost: 'Marcado, sin resolver',
      pricingBasisNote: 'Snov.io se vende como suscripción mensual con créditos compartidos (1 crédito por verificación). Las cifras son el plan mensual más pequeño que cubre esas verificaciones (facturación mensual; la anual es cerca de un 25% menor). Un millón al mes es un plan a medida. Las cifras de Giggal.ai son precios únicos de pago por uso.',
      notes: { Custom: 'A medida' },
    },
    'pt-br': {
      freeTier: '50 créditos no teste grátis', creditsExpire: 'Os créditos do plano acumulam enquanto a assinatura estiver ativa', catchAllCreditCost: 'Marcado, não resolvido',
      pricingBasisNote: 'O Snov.io é vendido como assinatura mensal com créditos compartilhados (1 crédito por verificação). Os valores são o menor plano mensal que cobre essas verificações (cobrança mensal; no anual sai cerca de 25% mais barato). Um milhão por mês é um plano sob medida. Os valores da Giggal.ai são preços únicos de pagamento por uso.',
      notes: { Custom: 'Sob medida' },
    },
    fr: {
      freeTier: "50 crédits pendant l'essai gratuit", creditsExpire: "Les crédits du forfait sont reportés tant que l'abonnement est actif", catchAllCreditCost: 'Signalé, non résolu',
      pricingBasisNote: `Snov.io est vendu en abonnement mensuel avec des crédits mutualisés (1 crédit par vérification). Les chiffres sont le plus petit forfait mensuel qui couvre ces vérifications (facturé au mois ; environ 25${NB}% de moins en annuel). Un million par mois relève d'un forfait sur mesure. Les chiffres de Giggal.ai sont des prix ponctuels, sans abonnement.`,
      notes: { Custom: 'Sur mesure' },
    },
    nl: {
      freeTier: '50 credits in de gratis proefperiode', creditsExpire: 'Credits van het abonnement schuiven door zolang het abonnement loopt', catchAllCreditCost: 'Gemarkeerd, niet opgelost',
      pricingBasisNote: 'Snov.io wordt verkocht als maandabonnement met gedeelde credits (1 credit per controle). De cijfers zijn het kleinste maandplan dat die controles dekt (maandelijks gefactureerd; bij jaarbetaling ongeveer 25% goedkoper). Een miljoen per maand valt onder een plan op maat. De cijfers van Giggal.ai zijn eenmalige prijzen voor betalen per gebruik.',
      notes: { Custom: 'Op maat' },
    },
    pl: {
      freeTier: '50 kredytów w darmowym okresie próbnym', creditsExpire: 'Kredyty z planu przechodzą na kolejny okres, dopóki subskrypcja jest aktywna', catchAllCreditCost: 'Oznaczany, nierozstrzygnięty',
      pricingBasisNote: 'Snov.io jest sprzedawany jako subskrypcja miesięczna ze wspólną pulą kredytów (1 kredyt na weryfikację). Wartości to najmniejszy plan miesięczny, który obejmuje tyle weryfikacji (płatność miesięczna; przy płatności rocznej około 25% taniej). Milion miesięcznie to plan indywidualny. Wartości Giggal.ai to ceny jednorazowe, płatne za użycie.',
      notes: { Custom: 'Indywidualny' },
    },
    id: {
      freeTier: '50 kredit dalam uji coba gratis', creditsExpire: 'Kredit paket terbawa ke periode berikutnya selama langganan aktif', catchAllCreditCost: 'Ditandai, tidak diselesaikan',
      pricingBasisNote: 'Snov.io dijual sebagai langganan bulanan dengan kredit bersama (1 kredit per pemeriksaan). Angkanya adalah paket bulanan terkecil yang mencakup jumlah pemeriksaan itu (ditagih bulanan; dengan pembayaran tahunan sekitar 25% lebih murah). Satu juta per bulan masuk paket khusus. Angka Giggal.ai adalah harga sekali bayar sesuai pemakaian.',
      notes: { Custom: 'Khusus' },
    },
    ja: {
      freeTier: '無料トライアルで50クレジット', creditsExpire: 'サブスクリプションが有効な間は、プランのクレジットが繰り越されます', catchAllCreditCost: 'ラベルのみで、結果は出ません',
      pricingBasisNote: 'Snov.ioは、共通クレジットを使う月額サブスクリプションとして販売されています（1回のチェックに1クレジット）。数値は、その件数のチェックに対応する最小の月額プランです（月払いの場合。年払いでは約25%安くなります）。月100万件は個別プランです。Giggal.aiの数値は、従量課金の1回払いの料金です。',
      notes: { Custom: '個別プラン' },
    },
    ko: {
      freeTier: '무료 체험 시 크레딧 50개', creditsExpire: '구독이 유지되는 동안 요금제 크레딧이 이월됩니다', catchAllCreditCost: '표시만 하고 결과 없음',
      pricingBasisNote: 'Snov.io는 크레딧을 함께 쓰는 월 구독으로 판매됩니다(검증 1회에 크레딧 1개). 수치는 해당 검증 횟수를 감당하는 가장 작은 월 요금제입니다(월간 결제 기준, 연간 결제 시 약 25% 저렴). 매월 100만 회는 맞춤 요금제입니다. Giggal.ai의 수치는 종량제 1회 결제 가격입니다.',
      notes: { Custom: '맞춤 요금제' },
    },
    tr: {
      freeTier: 'Ücretsiz denemede 50 kredi', creditsExpire: 'Abonelik devam ettiği sürece paket kredileri sonraki aya aktarılır', catchAllCreditCost: 'İşaretlenir, sonuç verilmez',
      pricingBasisNote: "Snov.io ortak kredili aylık bir abonelik olarak satılır (her doğrulama için 1 kredi). Rakamlar, o sayıda doğrulamayı karşılayan en küçük aylık paketin fiyatıdır (aylık faturalama; yıllık faturalamada yaklaşık %25 daha ucuz). Ayda bir milyon doğrulama özel bir pakettir. Giggal.ai rakamları tek seferlik, kullandıkça öde fiyatlarıdır.",
      notes: { Custom: 'Özel paket' },
    },
  },
  apollo: {
    fr: {
      freeTier: 'Offre gratuite avec des crédits mensuels limités', creditsExpire: 'Les crédits du forfait sont remis à zéro chaque mois, sans report', catchAllCreditCost: `Dit distinguer valide et invalide sur les catch-all (91${NB}%)`, claimedAccuracy: `Annonce 91${NB}%`,
      pricingBasisNote: "Apollo est facturé par utilisateur (à partir de 49 $ par utilisateur et par mois en annuel), et la vérification est incluse dans des crédits email illimités sous réserve d'usage raisonnable, sans vente au volume : il n'y a donc pas de prix par vérification à comparer. Les chiffres de Giggal.ai sont des prix ponctuels, sans abonnement.",
      notes: { 'Per seat': 'Par utilisateur' },
    },
  },
  instantly: {
    de: {
      freeTier: 'Nicht veröffentlicht', creditsExpire: 'Plan-Credits werden monatlich zurückgesetzt', catchAllCreditCost: '0,25 Credit pro Lead, wie jede andere Prüfung',
      pricingBasisNote: 'Instantly verkauft Credits für seine Versand- und Lead-Plattform, und eine Prüfung kostet 0,25 Credit pro Lead. Growth kostet 47 $ im Monat für 1.500 Credits, Supersonic 197 $ für 5.000, also braucht es für 10.000 Prüfungen im Monat (2.500 Credits) Supersonic. Der Hyper-Tarif für höhere Volumen wird als Spanne ab 197 $ statt als Festpreis angegeben, deshalb bleiben diese Zeilen leer. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.',
      notes: { Quote: 'Auf Anfrage', Enterprise: 'Enterprise' },
    },
  },
  // Brand pages rewritten in English on 2026-11-27, localized one language at a time.
  leadmagic: {
    de: {
      freeTier: 'Keine Gratis-Credits',
      creditsExpire: 'Ungenutzte Monats-Credits werden übertragen, bis zum Zweifachen des Monatskontingents',
      catchAllCreditCost: '0,25 Credit pro eindeutigem Ergebnis; ein unbekanntes Ergebnis ist kostenlos',
      claimedAccuracy: `Gibt 99,5${NB}% für die Validierung an`,
      pricingBasisNote: 'LeadMagic wird als Monatsabo mit einem gemeinsamen Credit-Pool verkauft: Essential 99 $ (5.000 Credits), Growth 249 $ (20.000), Professional 499 $ (50.000), Ultimate 849 $ (100.000). Eine eindeutige Validierung kostet 0,25 Credit, ein unbekanntes Ergebnis ist kostenlos. Die Werte oben zeigen den kleinsten Monatsplan, der so viele Validierungen abdeckt. Bei jährlicher Zahlung sind zwei Monate gratis. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.',
      betterFitFor: [
        'Viele Anreicherungsdaten über die Verifizierung hinaus: Mobilnummern, Firmendaten, Jobwechsel und Werbedaten',
        'Veröffentlichte eigene Testdaten zu Catch-all-Adressen, die es bei den meisten Anbietern nicht gibt',
        'Suche, Anreicherung und Verifizierung in einem Abo',
        'Eine API für Entwickler mit Credit-Preisen pro Endpunkt',
      ],
      notes: { Enterprise: 'Enterprise' },
    },
  },
  anymailfinder: {
    de: {
      freeTier: '7-tägige Testphase mit 100 Credits; die Karte wird geprüft, aber nicht belastet',
      creditsExpire: 'Credits werden ohne Obergrenze übertragen, solange das Abo läuft, und verfallen bei Kündigung am Ende des Abrechnungszeitraums',
      catchAllCreditCost: '0,2 Credit pro Prüfung, wie jede andere Verifizierung',
      claimedAccuracy: `Gibt 98,9${NB}% Genauigkeit bei 86,4${NB}% Abdeckung an`,
      pricingBasisNote: `Anymail Finder wird als Monatsabo verkauft, mit Credit-Stufen von 400 Credits für 29 $ im Monat bis 100.000 Credits für 799 $. Die Prüfung einer E-Mail, die Sie woanders gefunden haben, kostet 0,2 Credit. Die Werte oben sind die kleinsten Monatspläne, die so viele Prüfungen abdecken. Bei jährlicher Zahlung sparen Sie 33${NB}%. Eine Million Prüfungen im Monat liegt über der höchsten Monatsstufe. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.`,
      betterFitFor: [
        'E-Mail-Adressen aus Name und Domain finden, was Giggal.ai nicht macht',
        `Eine angegebene Zustellgarantie von 97${NB}% oder mehr`,
        'Credits, die ohne Obergrenze übertragen werden, solange das Abo läuft',
        'Eine lange bestehende Marke mit vielen veröffentlichten Inhalten',
      ],
      notes: { Enterprise: 'Enterprise' },
    },
  },
  findymail: {
    de: {
      freeTier: '10 Credits bei der Anmeldung, ohne Karte',
      creditsExpire: 'Ungenutzte Credits werden übertragen, bis zum Zweifachen des Monatskontingents',
      catchAllCreditCost: '1 Credit, wie jede andere Verifizierung',
      claimedAccuracy: `Garantiert eine Bounce-Rate unter 5${NB}%, darüber werden Credits erstattet`,
      pricingBasisNote: 'Findymail verkauft nutzungsbasierte Pläne von 99 $ bis 999 $ im Monat, die keine Credit-Zahl nennen. Dazu kommt ein Plan mit Credits: Starter für 99 $ im Monat mit 5.000 Finder-Credits und 5.000 Verifier-Credits. Alles darüber läuft über Enterprise, mit Preis auf Anfrage. Deshalb gibt es keinen veröffentlichten Preis für 10.000, 100.000 oder eine Million Verifizierungen im Monat. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.',
      betterFitFor: [
        'Die Suche nach E-Mail-Adressen, die Giggal.ai gar nicht anbietet',
        'Eine Garantie auf die Bounce-Rate mit Erstattung der Credits',
        'Eine Chrome-Erweiterung, die E-Mails auf LinkedIn und im Sales Navigator findet und prüft',
        'SOC 2 Typ 2 und Hosting in der EU',
      ],
      notes: { Enterprise: 'Enterprise' },
    },
  },
  listmint: {
    de: {
      freeTier: 'Kostenloser Start, Menge nicht veröffentlicht',
      creditsExpire: 'Nicht veröffentlicht',
      catchAllCreditCost: 'Getrennte Catch-all-Credits: 5.000 im Monat im Plan für 99 $',
      pricingBasisNote: 'Listmint wird als Monatsabo verkauft, mit zwei Credit-Pools. Starter kostet 99 $ im Monat für 20.000 Standard-Credits und 5.000 Catch-all-Credits. Agency kostet 187 $ im Monat für 50.000 Standard-Credits und 10.000 Catch-all-Credits. Größere Volumen gibt es als Enterprise mit Preis auf Anfrage. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.',
      betterFitFor: [
        'Eine Catch-all-Prüfung, die Listmint nach eigener Aussage von Hand durchführt',
        'Catch-all-Verifizierung in Echtzeit',
        'Ein großes Monatskontingent an Standard-Credits im Einstiegsplan',
      ],
      notes: { Enterprise: 'Enterprise' },
    },
  },
  allegrow: {
    de: {
      freeTier: '14-tägige Testphase für bis zu 1.000 Adressen',
      creditsExpire: 'Das Kontingent gilt pro Monat. Die Testphase endet nach 14 Tagen',
      catchAllCreditCost: '1 Kontakt aus dem Kontingent des Plans',
      claimedAccuracy: `Gibt 99${NB}% an`,
      pricingBasisNote: 'Allegrow wird als Monatsabo verkauft. Starter kostet 99 $ im Monat für 5.000 Kontakte, zusätzliche Credits kosten 8 $ pro 1.000. 10.000 im Monat kommen damit auf 139 $. Das haben wir aus den veröffentlichten Preisen berechnet. Allegrow bietet diesen Plan nicht an. Die Zeilen für 100.000 und 1.000.000 sind Scale Plus Unlimited für 1.340 $ im Monat bei jährlicher Zahlung, also unbegrenzte Verifizierung. Die Werte von Giggal.ai sind einmalige Pay-as-you-go-Preise.',
      betterFitFor: [
        'Ein Plan mit unbegrenzter Verifizierung, den Giggal.ai nicht hat',
        'Bewertung der Absender-Reputation und Überwachung der Posteingangsplatzierung neben der Verifizierung',
        'Native Integrationen für HubSpot, Outreach und Salesloft mit SSO und SOC-2-Berichten',
        'Eine veröffentlichte Studie zu falsch positiven Ergebnissen bei erfundenen Adressen',
      ],
      estimateNote: 'Von uns aus den veröffentlichten Preisen von Allegrow berechnet, kein Plan, den Allegrow anbietet.',
      notes: { unlimited: 'unbegrenzt' },
    },
  },
  no2bounce: {
    de: {
      freeTier: '100 Credits ohne Karte, die nie verfallen',
      creditsExpire: 'Credits verfallen nie, ohne monatliches Nutzungslimit',
      catchAllCreditCost: '1 Credit pro E-Mail, wie bei der Standardprüfung',
      claimedAccuracy: `Gibt 99,6${NB}% an`,
      betterFitFor: [
        'Viele Preisstufen, von 10.000 Credits bis 50 Millionen',
        'Credits, die nie verfallen, wie bei Giggal.ai',
        `Monats- und Jahresabos mit 15${NB}% und 20${NB}% Rabatt gegenüber Pay-as-you-go`,
        'Ein E-Mail-Finder und eine Domain-Suche mit denselben Credits',
      ],
    },
  },
  quickemailverification: {
    de: {
      freeTier: '100 Credits pro Tag, kostenlos',
      creditsExpire: 'Dauerhafte Pay-as-you-go-Credits verfallen nie',
      catchAllCreditCost: 'Mit dem Status Catch-all gemeldet, nicht bestätigt',
      claimedAccuracy: `Gibt 99${NB}% an`,
      betterFitFor: [
        '100 Gratis-Credits jeden Tag, dazu ein monatliches Gratis-Kontingent',
        'Dauerhafte Pay-as-you-go-Credits, die nie verfallen',
        'Ein niedriger Einstiegspreis ab 4 $ für 500 Credits',
        'Eine etablierte Echtzeit-API',
      ],
    },
  },
  myemailverifier: {
    de: {
      freeTier: '100 Credits pro Tag, kostenlos',
      creditsExpire: 'Credits verfallen nie',
      catchAllCreditCost: 'Mit dem Status Catch-all gemeldet, nicht bestätigt',
      betterFitFor: [
        'Ein sehr niedriger Grundpreis von 0,0025 $ pro Verifizierung',
        '100 Gratis-Credits pro Tag, die sich erneuern, statt nach einer Testphase zu enden',
        'Credits, die nie verfallen, mit Aktionen für Bonus-Credits bei großem Volumen',
        'Viele öffentliche Bewertungen auf G2, Capterra und Trustpilot',
      ],
    },
  },
  scrubby: {
    de: {
      freeTier: '200 Credits',
      creditsExpire: 'Pay-as-you-go-Credits verfallen nie; Plan-Credits werden übertragen',
      catchAllCreditCost: '1 Credit bei Quick Verification; Deep Verification kostet 3 Credits und dauert bis zu 72 Stunden',
      claimedAccuracy: 'Auf der Preisseite nicht veröffentlicht',
      betterFitFor: [
        'Eine Deep Verification, die echte E-Mails an schwer prüfbare Adressen sendet',
        'Ein Gratis-Kontingent von 200 Credits ohne Karte',
        'Pay-as-you-go und Monatspläne, mit Plan-Credits, die übertragen werden',
        'Eine einzige, klar umrissene Aufgabe statt einer großen Suite',
      ],
      notes: { 'Quote only': 'Nur auf Anfrage' },
    },
  },
  mailfloss: {
    de: {
      freeTier: '500 Verifizierungen im Monat, dazu eine 7-tägige Testphase bei Abos',
      creditsExpire: 'Vorausbezahlte Credits verfallen nie; Abo-Credits werden monatlich zurückgesetzt',
      catchAllCreditCost: 'Markiert, nicht bestätigt',
      betterFitFor: [
        'Automatische tägliche Bereinigung direkt in Ihrer E-Mail-Plattform',
        '41 native Integrationen, darunter Mailchimp, Klaviyo und HubSpot',
        'Ein Abo, das nach der Einrichtung von selbst läuft, statt manueller Uploads',
        'Abo und vorausbezahlte Credits zur Auswahl',
      ],
    },
  },
  bounceless: {
    de: {
      freeTier: '1.000 Credits im Monat mit einer geschäftlichen E-Mail-Adresse, ohne Karte',
      creditsExpire: 'Credits aus Paketen oder Abos verfallen nie',
      catchAllCreditCost: 'Hinweise zu Catch-all sind in der Prüfung für 1 Credit enthalten',
      betterFitFor: [
        'Ein Gratis-Kontingent von 1.000 Credits jeden Monat mit einer geschäftlichen E-Mail-Adresse',
        'Einmalige Pakete und Monatsabos, mit Credits, die nie verfallen',
        'Zusätzliche Tools in einem Konto: Absender-Zustand, Posteingangsplatzierung und Prüfung von Anmeldeformularen',
        'Ein niedriger Preis bei sehr großen Volumen, 579 $ für eine Million',
      ],
    },
  },
}

// The other languages keep their brand-page words in one file each
// (lib/i18n/altBrands/<locale>/facts.ts), merged in here.
const BRAND_MODULES: Partial<Record<L10nLocale, { FACTS: Record<string, AltFacts>; WIDE_UI: AltWideUi | null }>> = { 'it': brands_it, 'es': brands_es, 'pt-br': brands_ptbr, 'fr': brands_fr, 'nl': brands_nl, 'pl': brands_pl, 'id': brands_id, 'ja': brands_ja, 'ko': brands_ko, 'tr': brands_tr }
for (const [loc, mod] of Object.entries(BRAND_MODULES) as [L10nLocale, { FACTS: Record<string, AltFacts>; WIDE_UI: AltWideUi | null }][]) {
  for (const [slug, f] of Object.entries(mod.FACTS)) FACTS[slug] = { ...FACTS[slug], [loc]: f }
  if (mod.WIDE_UI) ALT_WIDE_UI[loc] = mod.WIDE_UI
}

// The localized compare pages (lib/i18n/comparePairsL10n) add brands that have
// no translated alternative page. They never replace facts already set above.
for (const [loc, facts] of Object.entries(CMP_FACTS) as [L10nLocale, Record<string, AltFacts>][]) {
  for (const [slug, f] of Object.entries(facts)) if (!FACTS[slug]?.[loc]) FACTS[slug] = { ...FACTS[slug], [loc]: f }
}

/** The competitor with its words translated; numbers untouched. */
export function localizedCompetitor(slug: string, locale: L10nLocale): Competitor {
  const base = getCompetitor(slug)
  const f = FACTS[slug]?.[locale]
  if (!f) throw new Error(`No ${locale} facts for ${slug}`)
  const { notes, ...words } = f
  const tiers: PricingTier[] = base.tiers.map((t) => (t.note && notes?.[t.note] ? { ...t, note: notes[t.note] } : t))
  return {
    ...base,
    ...words,
    claimedAccuracy: words.claimedAccuracy ?? base.claimedAccuracy,
    benchmarkAccuracy: base.benchmarkAccuracy && pctL(locale, base.benchmarkAccuracy),
    benchmarkCatchAllResolved: base.benchmarkCatchAllResolved && pctL(locale, base.benchmarkCatchAllResolved),
    tiers,
  }
}
