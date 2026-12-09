import type { EnterpriseStrings } from './types'

// Dutch. Translated from en.ts, which is the binding source.
// Keyword: "e-mailverificatie voor bedrijven" (matches the slug), with "enterprise"
// kept where Dutch B2B readers use it. GDPR is "AVG", as on the other nl pages.
export const nl: EnterpriseStrings = {
  metaTitle: 'E-mailverificatie voor bedrijven met grote lijsten | Giggal.ai',
  description:
    'E-mailverificatie voor bedrijven, zoals bureaus, dataleveranciers en salesteams. Geldig of ongeldig voor catch-all- en SEG-adressen, met volumeprijzen.',
  ogTitle: 'E-mailverificatie voor bedrijven met grote lijsten | Giggal.ai',
  ogAlt: 'Giggal.ai e-mailverificatie voor bedrijven',
  crumb: 'Enterprise',

  h1Lead: 'E-mailverificatie voor bedrijven met',
  h1Highlight: 'grote e-maillijsten',
  heroIntro:
    'Giggal.ai verifieert grote B2B-lijsten voor bureaus, dataleveranciers, SaaS-platforms en salesteams. De meeste verificatietools markeren catch-all-adressen als riskant en adressen achter een secure email gateway als onbekend. Giggal geeft voor beide geldig of ongeldig terug, voor 1 credit per adres.',
  ctaQuote: 'Offerte voor je volume aanvragen',
  ctaFree: 'Test 1.000 e-mails gratis',
  heroChecks: [
    '98,5% nauwkeurigheid op zakelijke lijsten',
    '15 secure email gateways herkend',
    '1 credit per adres, catch-all inbegrepen',
    'Credits verlopen nooit',
  ],

  teamsTitle: 'Wie e-mailverificatie voor grote volumes gebruikt',
  teamsIntro: 'De volumeabonnementen van Giggal.ai zijn gemaakt voor vier soorten teams. Elk van die teams verifieert regelmatig grote lijsten.',
  teams: [
    {
      title: 'Bureaus voor leadgeneratie en cold e-mail',
      body: 'Je schoont elke week lijsten op voor veel klanten. Verifieer de lijst van elke klant voordat die bij een verzenddomein komt. Zo beschadigt één slechte lijst dat domein niet. Credits verlopen nooit, dus een rustige maand kost niets.',
    },
    {
      title: 'B2B-dataleveranciers en leaddatabases',
      body: 'Je klanten beoordelen je data op het bouncepercentage. Verifieer records voordat je ze verkoopt of bijwerkt. De API accepteert batchtaken van maximaal 50.000 adressen per taak.',
    },
    {
      title: 'SaaS-platforms',
      body: 'Controleer adressen bij aanmelding of in je eigen product met de REST API. Elke call geeft een status, een score van 0 tot 100 en kenmerken van de mailbox terug in één JSON-antwoord.',
    },
    {
      title: "Sales- en marketingteams met grote CRM's",
      body: 'Houd een grote contactdatabase juist. Verifieer HubSpot-contacten direct, of koppel Salesforce en andere tools via Zapier of n8n.',
    },
  ],

  whyTitle: 'Waarom resultaten voor catch-all en SEG belangrijk zijn bij grote volumes',
  whyParas: [
    'Een standaardverificatietool vraagt aan de mailserver van de ontvanger of een mailbox bestaat. Een catch-all-domein antwoordt ja voor elk adres, echt of verzonnen. Een secure email gateway (een beveiligingsgateway voor e-mail), zoals Proofpoint, Mimecast of Barracuda, accepteert elk adres bij binnenkomst en filtert de mail later.',
    'Daarom markeren de meeste verificatietools catch-all-adressen als riskant of accept-all, en adressen achter een gateway als onbekend. Op een B2B-lijst zijn dit vaak bedrijfsadressen, de contacten die salesteams het liefst willen bereiken.',
    'Bij een kleine lijst kun je deze contacten met de hand controleren. Bij een miljoen contacten heb je twee slechte keuzes. Je mailt ze en riskeert hard bounces, of je verwijdert ze en verliest echte kopers.',
    'Giggal.ai controleert ook deze adressen en geeft geldig of ongeldig terug. Lees hoe het werkt voor [catch-all-verificatie](/catch-all-verification) en voor [adressen achter secure email gateways](/seg-email-verification).',
  ],

  pricingTitle: 'E-mailverificatie voor bedrijven: prijzen per volume',
  pricingIntro:
    'Deze prijzen komen uit onze openbare prijslijst. Maandabonnementen zijn {monthlyPct}% goedkoper dan de prijs van het pakket. Jaarabonnementen zijn {yearlyPct}% goedkoper, en je krijgt de credits van alle 12 maanden in één keer.',
  pricingCols: ['Credits per maand', 'Eenmalig pakket', 'Maandabonnement', 'Jaarabonnement, per maand', 'Kosten per 1.000 e-mails bij jaarabonnement'],
  customRowLabel: 'Meer dan 1.000.000',
  customRowText: 'Abonnement op maat.',
  customRowLink: 'Offerte voor je volume aanvragen',
  pricingNote: 'Prijzen in Amerikaanse dollars. Elk abonnement bevat catch-all- en SEG-verificatie. Bekijk alle pakketten op de [prijspagina](/pricing).',

  includedTitle: 'Wat accounts met grote volumes krijgen',
  includedIntro: 'Elke functie werkt bij elk abonnement. Grote accounts krijgen daarnaast een volume op maat, hogere limieten en een eigen IP-pool.',
  included: [
    {
      title: 'Creditvolume op maat',
      body: 'Abonnementen boven de openbare prijslijst, afgestemd op je volume per maand. Geef ons je volume door, dan sturen we je een prijsopgave.',
    },
    {
      title: 'Eigen IP-pool voor verificatie',
      body: 'Accounts met grote volumes kunnen een aparte pool van IP-adressen voor verificatie krijgen. We richten die op aanvraag in.',
    },
    {
      title: 'Hogere rate limits voor de API',
      body: 'Een standaard API-sleutel staat 300 verzoeken per 15 minuten toe. Voor accounts met grote volumes verhogen we deze limiet op je account, zodat die past bij je verkeer.',
    },
    {
      title: 'Integraties',
      body: 'Een directe HubSpot-integratie, Zapier, n8n en een MCP-server voor Claude, ChatGPT, Cursor en VS Code.',
    },
    {
      title: 'Credits verlopen nooit',
      body: 'Credits blijven op je account staan tot je ze gebruikt, bij elk abonnement. Koop één keer en gebruik ze over maanden of jaren.',
    },
    {
      title: 'Meer bulkbestanden tegelijk',
      body: 'Een standaardaccount kan in de app 2 bulkbestanden tegelijk in de wachtrij zetten. Accounts met grote volumes kunnen meer bestanden naast elkaar laten verwerken. Elk bestand bevat maximaal 50.000 adressen.',
    },
  ],
  apiNote: 'Wil je verificatie in je eigen product bouwen? Lees de pagina over de [e-mailverificatie-API](/email-verification-api).',

  stepsTitle: 'Zo verifieer je een grote e-maillijst met Giggal.ai',
  steps: [
    {
      title: 'Test met je eigen data',
      body: 'Maak een account aan en krijg 1.000 gratis credits, zonder creditcard. Controleer een steekproef uit je echte lijst, met catch-all-contacten erbij.',
    },
    {
      title: 'Uploaden of koppelen',
      body: 'Upload CSV- of Excel-bestanden, stuur batchtaken via de API of verifieer contacten in HubSpot.',
    },
    {
      title: 'Lees de resultaten',
      body: 'Elke regel krijgt het resultaat geldig of ongeldig, plus kenmerken voor catch-all-adressen, wegwerpadressen, rol-adressen en adressen van gratis webmail.',
    },
    {
      title: 'Exporteren of synchroniseren',
      body: 'Download CSV, Excel of JSON, of lees de resultaten in HubSpot af in de contacteigenschappen van Giggal.',
    },
  ],

  dataTitle: 'Zo gaan we om met je data',
  dataIntro: 'Grote klanten vragen vaak hoe we hun lijsten behandelen, voordat ze tekenen. Dit geldt op dit moment voor elk account.',
  dataItems: [
    'Giggal.ai wordt beheerd door TargetPulse Ltd. Ons privacybeleid beschrijft de rechtsgrond voor de verwerking volgens de AVG.',
    'Data wordt versleuteld tijdens het verzenden en bij opslag.',
    'Betalingen met een kaart lopen via Stripe. We slaan geen kaartgegevens op.',
    'We bewaren persoonsgegevens alleen zo lang als nodig is voor de doelen in het privacybeleid. Daarna verwijderen of anonimiseren we ze.',
    'Heeft je securityteam een vragenlijst? Stuur die mee met het offerteformulier hieronder.',
  ],
  dataNote: 'Alle details staan in het [privacybeleid](/privacy-policy).',

  quoteTitle: 'Vraag een offerte aan voor je e-mailvolume',
  quoteIntro: 'Vertel ons hoeveel e-mails je per maand verifieert en hoe je werkt. We antwoorden per e-mail met een abonnement en een prijs.',
  quoteItems: [
    'Prijzen op maat boven 1 miljoen credits per maand',
    'Hogere rate limits voor de API en meer bulkbestanden tegelijk',
    'Eigen IP-pool voor verificatie, op aanvraag',
    'Een opzet voor bulkbestanden, de API of HubSpot',
    'Antwoorden voor je securityteam',
  ],

  faqTitle: 'Vragen over e-mailverificatie voor bedrijven',
  faqs: [
    {
      q: 'Wat is enterprise e-mailverificatie?',
      a: 'Het is e-mailverificatie voor grote en regelmatige volumes, vaak honderdduizenden of miljoenen adressen per maand. Meestal horen daar een prijs op maat, toegang tot de API op grote schaal en een vast aanspreekpunt bij de leverancier bij.',
    },
    {
      q: 'Wat kost e-mailverificatie voor grote volumes bij Giggal.ai?',
      a: 'Een pakket van 1.000.000 credits kost {pay} als eenmalige aankoop. Met het jaarabonnement kost hetzelfde maandvolume {yearMonthly} per maand. Dat is {perThousand} per 1.000 e-mails. Boven 1 miljoen credits per maand maken we een prijs op maat.',
    },
    {
      q: 'Kosten catch-all-adressen en adressen achter een SEG extra?',
      a: 'Nee. In de app en bij losse controles via de API kost elk adres 1 credit, ook catch-all-adressen, accept-all-adressen en adressen achter een SEG. Bij batchtaken via de API worden catch-all-adressen in een tweede taak gecontroleerd, voor 1 credit per catch-all-adres.',
    },
    {
      q: 'Kunnen we grote lijsten verifiëren via de API?',
      a: 'Ja. De REST API accepteert batchtaken van maximaal 50.000 adressen per taak. Je dient een taak in met één call en vraagt de status op tot de taak klaar is. Losse controles in realtime zijn ook beschikbaar.',
    },
    {
      q: 'Wat zijn de rate limits van de API?',
      a: 'Een standaard API-sleutel staat 300 verzoeken per 15 minuten toe. Daarnaast kan de sleutel elke 15 minuten 30 batchtaken aanmaken en 600 keer de status van een taak opvragen. Elke batchtaak bevat maximaal 50.000 adressen. Voor accounts met grote volumes verhogen we de limiet voor verzoeken op het account, zodat die past bij je verkeer.',
    },
    {
      q: 'Hoeveel bulkbestanden kunnen we tegelijk uploaden?',
      a: 'Een standaardaccount kan in de app 2 bulkbestanden tegelijk in de wachtrij zetten, met maximaal 50.000 adressen per bestand. Accounts met grote volumes kunnen meer bestanden tegelijk laten verwerken. Batchtaken via de API hebben een eigen limiet van 30 taken per 15 minuten.',
    },
    {
      q: 'Verlopen credits?',
      a: 'Nee. Credits blijven op je account staan tot je ze gebruikt, bij eenmalige pakketten, maandabonnementen en jaarabonnementen.',
    },
    {
      q: 'Kunnen we Giggal.ai testen voordat we een volumeabonnement kopen?',
      a: 'Ja. Elk nieuw account krijgt 1.000 gratis credits, zonder creditcard, en ze werken ook voor bulkbestanden. Gebruik ze voor een steekproef uit je eigen lijst.',
    },
    {
      q: 'Bieden jullie een eigen IP-pool voor verificatie?',
      a: 'Ja, voor accounts met grote volumes, op aanvraag. Vermeld het in het offerteformulier, dan nemen we het op in je abonnement.',
    },
  ],

  ctaHeadline: 'Test Giggal.ai eerst op je eigen lijst',
  ctaSupporting: '1.000 gratis credits, geen creditcard nodig. Ze werken ook voor bulkbestanden.',
  ctaButton: 'Begin met 1.000 gratis credits',

  form: {
    name: 'Naam *',
    email: 'Zakelijk e-mailadres *',
    company: 'Bedrijf *',
    volume: 'Volume per maand *',
    volumeChoose: 'Kies een bereik',
    volumes: [
      'Minder dan 100.000 e-mails per maand',
      '100.000 tot 500.000 e-mails per maand',
      '500.000 tot 1 miljoen e-mails per maand',
      '1 miljoen tot 5 miljoen e-mails per maand',
      'Meer dan 5 miljoen e-mails per maand',
    ],
    team: 'Je team *',
    teamChoose: 'Kies er één',
    teams: [
      'Bureau voor leadgeneratie of cold e-mail',
      'B2B-dataleverancier of leaddatabase',
      'SaaS-platform (controles bij aanmelding of ingebouwde verificatie)',
      'Sales- of marketingteam',
      'Anders',
    ],
    verifier: 'Huidige tool voor e-mailverificatie',
    verifierPlaceholder: 'Bijvoorbeeld geen, of een andere tool',
    tools: 'CRM of verzendtool',
    toolsPlaceholder: 'Bijvoorbeeld HubSpot of Salesforce',
    notes: 'Wat heb je nodig?',
    notesPlaceholder: 'Hogere API-limieten, meer bulkbestanden tegelijk, een eigen IP-pool, jaarlijkse facturering',
    submit: 'Offerte aanvragen',
    sending: 'Bezig met verzenden',
    error: 'Het formulier is niet verzonden. Probeer het opnieuw, of gebruik de contactpagina.',
    sentTitle: 'Bedankt, we hebben je aanvraag ontvangen',
    sentBody: 'We antwoorden per e-mail met een abonnement voor je volume. Je kunt nu al testen met 1.000 gratis credits.',
  },
}
