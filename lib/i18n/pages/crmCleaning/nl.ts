import type { CrmCleaningStrings } from './types'

// Dutch. Translated from en.ts, which is the binding source.
// Keyword: "CRM-data opschonen" (matches the slug /nl/crm-data-opschonen), plus
// "CRM-hygiëne" and "CRM-opschoonactie" for hygiene and cleanup. HubSpot labels
// follow the Dutch HubSpot UI (marketingcontacten, niet-marketingcontacten,
// actieve lijsten); "All contacts" stays English as on the nl HubSpot integration page.
export const nl: CrmCleaningStrings = {
  metaTitle: 'CRM-data opschonen: een gids voor CRM-hygiëne | Giggal.ai',
  description:
    'CRM-data opschonen in 7 stappen: vind slechte records, verifieer elk e-mailadres, houd catch-all-contacten en plan CRM-hygiëne voor HubSpot, Salesforce of CSV.',
  ogTitle: 'CRM-data opschonen: een gids voor CRM-hygiëne',
  ogAlt: 'Giggal.ai CRM-data opschonen en CRM-hygiëne',
  crumb: 'CRM-data opschonen',

  softwareName: 'Giggal.ai CRM-data opschonen',
  softwareSubCategory: 'CRM-data opschonen en e-mailverificatie',
  softwareDescription:
    "Verifieer elk e-mailadres in je CRM. Schoon HubSpot-contacten direct op, of Salesforce en andere CRM's via CSV, Zapier of n8n. Catch-all-adressen krijgen het resultaat geldig of ongeldig.",
  softwareFeatures: [
    'Directe HubSpot-integratie die resultaten in vijf contacteigenschappen schrijft',
    "Upload van CSV en Excel voor exports uit Salesforce, Pipedrive en andere CRM's",
    'Resultaat geldig of ongeldig voor catch-all-adressen en adressen achter een SEG',
    'Kenmerken voor wegwerpadressen, rol-adressen en adressen van gratis webmail',
    'Zapier, n8n en REST API voor controles van nieuwe records',
    '1.000 gratis credits, zonder creditcard',
  ],

  h1Lead: 'CRM-data opschonen en',
  h1Highlight: 'CRM-hygiëne',
  heroIntro:
    'CRM-data opschonen betekent slechte records in je CRM vinden en verbeteren: e-mailadressen die niet meer werken, dubbele records, rommelige notaties en lege velden. Deze gids laat de hele opschoning stap voor stap zien. Giggal.ai doet het e-maildeel: het verifieert elk adres in HubSpot, Salesforce of een CSV-bestand, ook catch-all-contacten.',
  ctaPrimary: 'Schoon gratis een CRM-export op',
  ctaSteps: 'Bekijk de 7 stappen',
  heroChecks: [
    'Directe HubSpot-integratie',
    'Salesforce via CSV, Zapier of n8n',
    'Catch-all-contacten krijgen geldig of ongeldig',
    '1.000 gratis credits, geen creditcard',
  ],

  defTitle: 'Wat is CRM-data opschonen?',
  defParas: [
    'CRM-data opschonen is het proces waarin je records in je CRM vindt die fout, verouderd, dubbel of onvolledig zijn, en die daarna verbetert of verwijdert. Het heet ook wel CRM opschonen, CRM-datacleansing of een CRM-opschoonactie.',
    'Een CRM-opschoonactie is meestal een eenmalig project, bijvoorbeeld het opschonen van de database vóór een migratie of een grote campagne. CRM-hygiëne is de routine daarna. Die houdt nieuwe slechte data buiten en controleert oude records volgens een schema.',
    'Opschonen is niet hetzelfde als dataverrijking. Opschonen verbetert of verwijdert slechte data. Verrijking voegt data toe die ontbreekt, zoals een functietitel of de grootte van een bedrijf. De meeste teams hebben beide nodig, in deze volgorde: eerst opschonen, daarna de records verrijken die het bewaren waard zijn.',
    'CRM-data veroudert vanzelf. Mensen wisselen van baan, bedrijven sluiten of krijgen een nieuwe merknaam, en formulieren verzamelen tikfouten. Een record dat vorig jaar klopte, kan vandaag bouncen, ook als niemand het heeft aangeraakt.',
  ],

  badTitle: 'De 6 soorten slechte CRM-data',
  badIntro: 'Elke soort vraagt om een andere oplossing. Giggal.ai lost de drie e-mailproblemen op. De andere drie los je op in je CRM.',
  badBadgeGiggal: 'Giggal controleert dit',
  badBadgeCrm: 'Oplossen in je CRM',
  bad: [
    {
      title: 'Ongeldige e-mailadressen',
      body: 'Tikfouten, verzonnen adressen en domeinen zonder mailserver. Elke verzending naar deze adressen geeft een hard bounce.',
      fix: 'E-mailverificatie vindt ze.',
    },
    {
      title: 'Contacten die het bedrijf hebben verlaten',
      body: 'Als iemand vertrekt, sluit het bedrijf meestal de mailbox. Het record ziet er goed uit in je CRM, maar het adres bouncet nu.',
      fix: 'E-mailverificatie vindt gesloten mailboxen.',
    },
    {
      title: 'Catch-all- en gatewaycontacten zonder duidelijke status',
      body: 'De meeste verificatietools markeren catch-all-adressen als riskant of accept-all, en adressen achter een secure email gateway (een beveiligingsgateway voor e-mail) als onbekend. Teams moeten dan gokken.',
      fix: 'Giggal geeft voor beide geldig of ongeldig terug.',
    },
    {
      title: 'Dubbele records',
      body: 'Dezelfde persoon staat er twee keer in, vaak door een ingevuld formulier en een geïmporteerde lijst. Dubbele records verdelen de activiteitengeschiedenis en maken je aantal contacten te hoog.',
      fix: 'Voeg ze samen met de tool voor dubbele records van je CRM.',
    },
    {
      title: 'Inconsistente notaties',
      body: 'Eén land op drie manieren geschreven, telefoonnummers met en zonder landcode, functietitels in vrije tekst. Filters en rapporten missen daardoor records.',
      fix: 'Stel keuzelijsten in en verbeter waarden in je CRM.',
    },
    {
      title: 'Ontbrekende velden',
      body: 'Geen bedrijf, geen functietitel of geen levenscyclusfase. Deze records kun je niet toewijzen, scoren of segmenteren.',
      fix: 'Maak belangrijke velden verplicht, of verrijk ze.',
    },
  ],

  stepsTitle: 'CRM-data opschonen in 7 stappen',
  stepsIntro:
    'De volgorde is belangrijk. Voeg dubbele records samen voordat je verifieert, zodat je niet twee keer betaalt voor de controle van hetzelfde adres. Verifieer voordat je verrijkt, zodat je niet betaalt om contacten te verrijken die niet meer bestaan.',
  steps: [
    {
      title: '1. Maak een back-up',
      body: 'Exporteer alle contacten, leads en accounts voordat je iets verandert. Gaat het samenvoegen of een import mis, dan kun je de oude waarden terugzetten.',
    },
    {
      title: '2. Schrijf je regels op',
      body: 'Bepaal wat als dubbel record telt, welke velden elk record moet hebben en wat er gebeurt met ongeldige adressen. Zet dit in één kort document, zodat sales, marketing en operations dezelfde regels volgen.',
    },
    {
      title: '3. Voeg dubbele records samen',
      body: 'Gebruik de tool voor dubbele records die in je CRM zit. HubSpot heeft een tool om duplicaten te beheren (duplicate management tool), en Salesforce gebruikt regels voor overeenkomsten (matching rules) en regels voor duplicaten (duplicate rules). Houd het record met de meeste activiteitengeschiedenis.',
    },
    {
      title: '4. Verbeter de notaties',
      body: 'Kies één notatie voor landen, staten of provincies, telefoonnummers en bedrijfsnamen. Maak van vrije tekstvelden waar mogelijk keuzelijsten, zodat nieuwe records dezelfde notatie volgen.',
    },
    {
      title: '5. Verifieer elk e-mailadres',
      body: 'Deze stap beschermt je verzenddomein. Koppel in HubSpot de [HubSpot-integratie van Giggal.ai](/integrations/hubspot), kies een lijst en verifieer die. Het resultaat komt bij elk contact in vijf Giggal-eigenschappen te staan. Gebruik je Salesforce, Pipedrive of een ander CRM? Exporteer dan een CSV-bestand en upload het naar de [bulk email checker](/bulk-email-verifier). Elk bestand kan maximaal 50.000 adressen bevatten.',
    },
    {
      title: '6. Handel naar de resultaten',
      body: 'Sluit ongeldige adressen uit van verzending, of maak er niet-marketingcontacten van. Verwijder geen record met deals, gesprekken of notities. Houd catch-all-contacten die als geldig zijn gecontroleerd. De tabel hieronder laat zien wat je met elk resultaat doet.',
    },
    {
      title: '7. Houd nieuwe slechte data buiten',
      body: 'Controleer elk nieuw adres zodra het in het CRM komt. Koppel je formulieren en lijstimports aan de [e-mailverificatie-API](/email-verification-api), of gebruik Zapier of n8n als je geen code schrijft. Volg daarna het schema verderop op deze pagina.',
    },
  ],

  resultsTitle: 'Wat je in je CRM doet met elk resultaat van de e-mailcontrole',
  resultsIntro: 'Giggal.ai geeft elk adres het resultaat geldig of ongeldig, plus kenmerken voor het type adres.',
  resultsCols: ['Resultaat', 'Wat het betekent', 'Wat je doet in het CRM'],
  resultRows: [
    ['Geldig', 'De mailbox bestaat en accepteert mail.', 'Houd het contact. Je kunt het veilig mailen.'],
    ['Ongeldig', 'De mailbox of het domein bestaat niet.', 'Stop met mailen naar dit adres. Sluit het uit van verzending of maak het een niet-marketingcontact. Houd het record als er een dealgeschiedenis is.'],
    ['Catch-all, gecontroleerd als geldig', 'Het domein accepteert alle mail, en Giggal heeft bevestigd dat deze mailbox bestaat.', 'Houd het contact. De meeste tools zouden het als riskant hebben gemarkeerd.'],
    ['Catch-all, gecontroleerd als ongeldig', 'Het domein accepteert alle mail, maar deze mailbox bestaat niet.', 'Behandel het als ongeldig.'],
    ['Wegwerpadres', 'Een dienst voor tijdelijke mailboxen. Het adres werkt binnenkort niet meer.', 'Gebruik het niet voor follow-up door sales. Vraag om een zakelijk e-mailadres.'],
    ['Rol-adres', 'Een gedeelde mailbox zoals info@ of sales@, niet één persoon.', 'Houd het voor support of facturatie. Laat het weg uit persoonlijke salessequenties.'],
    ['Gratis webmail', 'Een persoonlijk adres van Gmail, Outlook of Yahoo.', 'Houd het, maar markeer het als persoonlijk als je aan bedrijven verkoopt.'],
  ],
  resultsNote: 'Waarom catch-all-contacten lastig zijn voor andere tools: [catch-all-verificatie uitgelegd](/catch-all-verification).',

  scheduleTitle: 'Een schema voor CRM-hygiëne dat je kunt volgen',
  scheduleIntro: 'Een eenmalige opschoning is niet blijvend. Deze zes taken houden je CRM daarna schoon.',
  scheduleCols: ['Taak', 'Hoe vaak', 'Tool'],
  scheduleRows: [
    ['Verifieer elke nieuwe lead zodra die in het CRM komt', 'Bij elk nieuw record', 'Giggal-API, Zapier of n8n op je formulieren en imports'],
    ['Verifieer een segment voordat je het mailt', 'Vóór elke campagne of sequentie', 'HubSpot-integratie of CSV-upload'],
    ['Verifieer de hele database', 'Elk kwartaal (ons advies)', 'HubSpot-integratie of CSV-upload'],
    ['Voeg dubbele records samen', 'Elke maand', 'De tool voor dubbele records van je CRM'],
    ['Controleer records waarin belangrijke velden ontbreken', 'Elke maand', 'Een opgeslagen rapport of weergave in je CRM'],
    ['Sluit adressen uit die een hard bounce gaven', 'Na elke verzending', 'Je CRM of e-mailplatform'],
  ],

  crmsTitle: "CRM-data opschonen in HubSpot, Salesforce en andere CRM's",
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Koppel Giggal.ai één keer, kies All contacts of een lijst en verifieer die. Elk contact krijgt vijf Giggal-eigenschappen, zoals Giggal email status en Giggal verified at. Gebruik ze in filters en actieve lijsten.',
        'Twee regels van HubSpot maken dit de moeite waard. Bij betaalde Marketing Hub-abonnementen betaal je voor marketingcontacten. Als je ongeldige adressen instelt als niet-marketingcontacten, bespaar je dus geld. De kennisbank van HubSpot zegt ook dat een hard-bouncepercentage van 5% in een maand kan leiden tot een opschorting van je marketing-e-mail.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Maak een rapport van contacten of leads en exporteer het als CSV. Upload het bestand naar Giggal.ai en importeer de kolom met resultaten daarna terug, bijvoorbeeld met de wizard voor het importeren van gegevens (Data Import Wizard). Maak een lijstweergave die ongeldige adressen verbergt.',
        'Wil je nieuwe leads controleren zodra ze binnenkomen? Koppel Salesforce dan via Zapier of n8n aan Giggal.ai.',
      ],
    },
    {
      title: "Pipedrive, Zoho en andere CRM's",
      paras: [
        'Elk CRM dat CSV kan exporteren werkt. Exporteer, upload, download de resultaten als CSV, Excel of JSON en importeer het resultaatveld terug.',
        'Voor doorlopende controles koppelt de [Zapier-integratie](/integrations/zapier) Giggal.ai aan Pipedrive en veel andere apps.',
      ],
    },
  ],

  servicesTitle: 'Diensten of software voor het opschonen van CRM-data?',
  servicesParas: [
    'Je kunt CRM-data op twee manieren opschonen. Een dienst of bedrijf voor het opschonen van CRM-data doet het werk voor je, meestal als betaald project. Met software doet je eigen team het werk, en kun je het herhalen wanneer je het nodig hebt.',
    "Een dienst is zinvol voor een eenmalige opschoning met veel handmatige beslissingen, zoals het samenvoegen van twee CRM's na een bedrijfsfusie. Software is zinvol voor hygiëne, omdat de controles elke maand en bij elke campagne terugkomen.",
    'Giggal.ai is software voor het e-maildeel van het werk. Heb je een grote database, met honderdduizenden of miljoenen contacten? Bekijk dan onze abonnementen voor [e-mailverificatie voor bedrijven](/enterprise). Daarin zitten volumeprijzen, hogere API-limieten en hulp bij de inrichting.',
  ],

  faqTitle: 'Vragen over CRM-data opschonen',
  faqs: [
    {
      q: 'Wat is CRM-hygiëne?',
      a: 'CRM-hygiëne is de vaste gewoonte om CRM-records juist en volledig te houden. Het omvat e-mailadressen controleren, dubbele records samenvoegen, notaties verbeteren en belangrijke velden invullen. Het is een routine die je herhaalt, geen eenmalig project.',
    },
    {
      q: 'Wat is het verschil tussen CRM-data opschonen en een CRM-opschoonactie?',
      a: 'Ze betekenen bijna hetzelfde. CRM-data opschonen is het proces waarin je slechte records vindt en verbetert. Een CRM-opschoonactie is meestal één project om de hele database in één keer op te schonen. CRM-hygiëne is de routine die de database daarna schoon houdt.',
    },
    {
      q: 'Hoe vaak moeten we CRM-data opschonen?',
      a: 'Verifieer nieuwe records zodra ze in het CRM komen en controleer elk segment voordat je het mailt. Verifieer daarna de hele database volgens een vast schema. Voor een actief B2B-salesteam raden we elk kwartaal aan.',
    },
    {
      q: 'Kan het opschonen van CRM-data onze HubSpot-rekening verlagen?',
      a: 'Ja, dat kan. Bij betaalde Marketing Hub-abonnementen rekent HubSpot af op marketingcontacten, de contacten naar wie je marketing-e-mail stuurt. In HubSpot kun je niet-marketingcontacten gratis bewaren, tot 15 miljoen contacten in totaal. Als je ongeldige adressen instelt als niet-marketingcontacten, betaal je er niet meer voor.',
    },
    {
      q: 'Voegt Giggal.ai dubbele CRM-records samen?',
      a: 'Nee. Giggal.ai verifieert e-mailadressen. Als je een bestand uploadt, verwijdert het dubbele e-mailadressen in dat bestand voordat het de controle doet. Dubbele contactrecords voeg je samen in je CRM, met de eigen tool voor dubbele records.',
    },
    {
      q: 'Verwijdert Giggal.ai contacten uit ons CRM?',
      a: 'Nee. Giggal.ai maakt nooit contacten aan en verwijdert nooit contacten. In HubSpot schrijft het het resultaat in vijf Giggal-eigenschappen bij elk contact. Jij bepaalt wat je met elk resultaat doet.',
    },
    {
      q: 'Hoe schonen we Salesforce-data op met Giggal.ai?',
      a: 'Exporteer je contacten of leads als CSV-bestand en upload het naar Giggal.ai. Importeer de kolom met resultaten daarna terug in Salesforce, bijvoorbeeld met de Data Import Wizard, en filter erop. Wil je nieuwe leads controleren zodra ze binnenkomen? Koppel Salesforce dan via Zapier of n8n.',
    },
    {
      q: 'Bieden jullie diensten voor het opschonen van CRM-data bij grote databases?',
      a: 'Giggal.ai is software, en je voert de opschoning zelf uit. Voor databases met honderdduizenden of miljoenen contacten bieden we volumeprijzen, hogere limieten en hulp bij het inrichten van de opschoning. Vraag ernaar op de enterprisepagina.',
    },
  ],

  ctaHeadline: 'Schoon gratis één CRM-segment op',
  ctaSupporting: 'Upload een export uit HubSpot of Salesforce met 1.000 gratis credits. Geen creditcard nodig.',
  ctaButton: 'Begin met het opschonen van je CRM',
}
