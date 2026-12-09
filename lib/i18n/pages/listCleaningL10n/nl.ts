import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Dutch additions to the email list cleaning page (December 2026 update).
// Merged over the nl block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the nl block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Dienst voor het verifiëren van grote e-maillijsten',
  largeParas: [
    'Elk bestand dat je uploadt kan maximaal 50.000 adressen bevatten. Een standaardaccount kan 2 bestanden tegelijk in de wachtrij zetten, dus een lijst van 500.000 contacten upload je als 10 bestanden. De resultaten komen per bestand terug, en je kunt elk bestand downloaden als CSV, Excel of JSON.',
    'Verandert je lijst elke dag? Gebruik dan de API in plaats van bestanden. Eén batchtaak bevat maximaal 50.000 adressen, en een standaard API-sleutel kan elke 15 minuten 30 batchtaken starten.',
    'Bij grote volumes daalt de prijs per adres. Een pakket van 1.000.000 credits kost US$ 680. Met het jaarabonnement kost hetzelfde maandvolume US$ 408 per maand. Dat is ongeveer US$ 0,41 per 1.000 e-mails.',
    'Schoon je meer dan 1 miljoen e-mails per maand op, of heb je een bureau of databedrijf? Onze abonnementen voor [e-mailverificatie voor bedrijven](/enterprise) bieden volumeprijzen op maat, hogere API-limieten, meer bestanden tegelijk en een eigen IP-pool voor verificatie.',
  ],

  chooseTitle: 'Zo kies je de beste dienst voor het opschonen van een e-maillijst',
  chooseIntro:
    'Elke dienst voor het opschonen van e-maillijsten claimt een hoge nauwkeurigheid. Deze zeven controles laten de echte verschillen zien. Test twee of drie diensten op dezelfde steekproef uit je eigen lijst voordat je koopt.',
  chooseCols: ['Wat je controleert', 'Waarom het belangrijk is', 'Giggal.ai'],
  chooseRows: [
    ['Resultaten voor catch-all', 'Op B2B-lijsten staan veel adressen op catch-all-domeinen. Een dienst die ze als riskant markeert, laat jou gokken.', 'Geldig of ongeldig voor elk catch-all-adres'],
    ['Resultaten voor secure email gateways', 'Proofpoint, Mimecast en vergelijkbare gateways verbergen de mailbox. Veel diensten geven voor deze adressen onbekend terug.', 'Geldig of ongeldig, met 15 herkende gateways'],
    ['Prijs per adres bij jouw volume', 'Vergelijk de kosten voor de echte grootte van je lijst, niet voor het kleinste pakket.', 'Van US$ 0,0017 tot US$ 0,0007 per credit'],
    ['Extra kosten voor moeilijke adressen', 'Sommige diensten rekenen meer credits voor catch-all-controles.', '1 credit voor elk adres'],
    ['Verlopen van credits', 'Credits die verlopen, dwingen je om opnieuw te kopen voor de volgende lijst.', 'Credits verlopen nooit'],
    ['Bestandsgrootte en formaten', 'Grote lijsten vragen om grote bestanden of een API.', 'CSV of Excel tot 50.000 per bestand, plus een API'],
    ['Gratis test', 'Test op je eigen data voordat je betaalt.', '1.000 gratis credits, geen creditcard'],
  ],

  removesRows: [
    {
      result: 'Ongeldig',
      meaning: 'De mailbox of het domein bestaat niet. Een e-mail naar dit adres geeft een hard bounce.',
      action: 'Verwijderen',
    },
    {
      result: 'Wegwerpadres',
      meaning: 'Een tijdelijke mailbox van een dienst zoals Mailinator of 10MinuteMail. Die verdwijnt binnenkort.',
      action: 'Verwijderen',
    },
    {
      result: 'Rol-adres',
      meaning: 'Een gedeelde mailbox zoals info@, sales@ of support@. Zelden iemand die beslissingen neemt.',
      action: 'Verwijderen voor outreach, houden voor supportlijsten',
    },
    {
      result: 'Dubbel adres',
      meaning: 'Hetzelfde adres staat meer dan één keer in de lijst.',
      action: 'Eén exemplaar houden',
    },
    {
      result: 'Catch-all, gecontroleerd',
      meaning: 'Het domein accepteert elk adres. Giggal controleert de mailbox die erachter zit.',
      action: 'Houden als geldig, verwijderen als ongeldig',
    },
    {
      result: 'Gratis webmail',
      meaning: 'Een persoonlijk adres van Gmail, Outlook of Yahoo, geen zakelijk adres.',
      action: 'Houden voor B2C-lijsten, nog eens bekijken voor B2B-outreach',
    },
  ],

  faqs: [
    {
      q: 'Wat doet een dienst voor het opschonen van een e-maillijst?',
      a: 'Hij controleert elk adres op je lijst en verwijdert de adressen die zouden bouncen of je bezorgbaarheid schaden: ongeldige adressen, wegwerpadressen, dubbele adressen en rol-adressen. Giggal beoordeelt ook catch-all-adressen als geldig of ongeldig, in plaats van ze als riskant te markeren.',
    },
    {
      q: 'Wat kost het om een e-maillijst op te schonen?',
      a: 'Eén credit per adres, inclusief catch-all-controle. 10.000 adressen kosten US$ 9,90, en je eerste 1.000 credits zijn gratis. Credits verlopen nooit.',
    },
    {
      q: 'Kan ik mijn e-maillijst gratis opschonen?',
      a: 'Ja, tot 1.000 adressen. Elk nieuw account krijgt 1.000 gratis credits, zonder creditcard, en ze verlopen nooit. Daarna kosten 10.000 adressen US$ 9,90.',
    },
    {
      q: 'Hoe lang duurt het opschonen van een e-maillijst?',
      a: 'De meeste lijsten zijn binnen enkele minuten klaar.',
    },
    {
      q: 'Krijgen mijn contacten een e-mail?',
      a: 'Nee. De controles praten met de ontvangende mailserver en stoppen voordat er een bericht wordt verstuurd. Je contacten zien niets.',
    },
    {
      q: 'Wat gebeurt er met catch-all-adressen?',
      a: 'Elk catch-all-adres wordt gecontroleerd en komt terug als geldig of ongeldig, voor dezelfde 1 credit. Je houdt de echte contacten en verwijdert de adressen die niet bestaan.',
    },
    {
      q: 'Welke bestanden kan ik uploaden?',
      a: 'CSV of Excel, tot 50.000 adressen per bestand. Je downloadt de opgeschoonde lijst als CSV-bestand.',
    },
    {
      q: 'Is e-mail scrubbing hetzelfde als een e-maillijst opschonen?',
      a: 'Ja. E-mail scrubbing, een lijst opschonen en e-mailhygiëne beschrijven allemaal hetzelfde werk: adressen verwijderen die je mail niet zullen ontvangen.',
    },
    {
      q: 'Kunnen jullie een lijst van 1 miljoen e-mails opschonen?',
      a: 'Ja. Upload hem als bestanden van maximaal 50.000 adressen, of stuur hem via de API in batchtaken van dezelfde grootte. Schoon je meer dan 1 miljoen e-mails per maand op? Bekijk dan onze enterprise-abonnementen voor volumeprijzen en hogere limieten.',
    },
    {
      q: 'Wat is de beste dienst voor het opschonen van een e-maillijst?',
      a: 'De beste dienst geeft duidelijke resultaten op je eigen lijst, voor een prijs die past bij je volume. Kijk hoe de dienst omgaat met catch-all-adressen en gatewayadressen, of credits verlopen en wat het kost bij de grootte van je lijst. Test daarna twee of drie diensten op dezelfde steekproef.',
    },
  ],
}
