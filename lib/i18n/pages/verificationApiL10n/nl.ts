import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Dutch additions to the email verification API page (December 2026 update).
// Merged over the nl block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the nl block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'E-mailverificatie-API voor platforms en dataleveranciers',
  platformsIntro:
    'Sommige teams sturen miljoenen adressen door de API: B2B-dataleveranciers, leaddatabases, SaaS-platforms en bureaus die lijsten voor klanten verifiëren. Dit biedt de e-mailverificatie-API bij dat volume.',
  platformsCards: [
    {
      title: 'Batchtaken met grote volumes',
      body: 'Eén batchtaak bevat maximaal 50.000 adressen. Een standaard API-sleutel kan elke 15 minuten 30 batchtaken aanmaken. Dat zijn maximaal 1,5 miljoen adressen per periode van 15 minuten.',
    },
    {
      title: 'Hogere rate limits op aanvraag',
      body: 'De algemene limiet is 300 verzoeken per 15 minuten per account. Voor accounts met grote volumes verhogen we deze limiet op je account. Je code hoeft niet te veranderen.',
    },
    {
      title: 'Verifieer data voordat je die verkoopt',
      body: 'Dataleveranciers kunnen records verifiëren vóór elke levering of update. Catch-all- en gatewaycontacten krijgen geldig of ongeldig, zodat kopers geen grote hoeveelheid riskante regels krijgen.',
    },
    {
      title: 'Verificatie in je eigen product',
      body: 'SaaS-platforms kunnen de API voor e-mailcontrole vanuit hun backend aanroepen als gebruikers contacten importeren of zich aanmelden. Elk resultaat komt terug als JSON met een status, een score en kenmerken.',
    },
    {
      title: 'Volumeprijzen',
      body: 'Een pakket van 1.000.000 credits kost US$ 680. Met het jaarabonnement kost hetzelfde maandvolume US$ 408 per maand. Boven 1 miljoen credits per maand maken we een prijs op maat.',
    },
    {
      title: 'Doorverkoop en white label na afspraak',
      body: 'Onze voorwaarden staan niet toe dat je verificatie doorverkoopt zonder toestemming. Wil je verificatie doorverkopen of onder je eigen merk aanbieden? Neem dan eerst contact met ons op, dan spreken we de voorwaarden af.',
    },
  ],
  platformsNote: 'Volumeprijzen, hogere limieten en een eigen IP-pool voor verificatie vind je op de pagina over [e-mailverificatie voor bedrijven](/enterprise).',

  faqs: [
    {
      q: 'Is er een gratis e-mailverificatie-API?',
      a: 'Ja. Elk nieuw account krijgt direct bij registratie 1.000 gratis credits, zonder creditcard. Je maakt een API-sleutel aan in je dashboard en kunt meteen verificatieverzoeken sturen. De gratis credits verlopen nooit en geven toegang tot elk endpoint, ook de controle van de mailbox en de catch-all-controle.',
    },
    {
      q: 'Hoe controleert de API een adres zonder een e-mail te versturen?',
      a: 'De API controleert of de mailbox bestaat. Hij doet DNS- en MX-lookups, maakt verbinding met de ontvangende mailserver en controleert of die mailbox bestaat en mail kan ontvangen. De verbinding wordt netjes gesloten voordat er een bericht wordt verstuurd. De ontvanger krijgt dus nooit een e-mail.',
    },
    {
      q: 'Hoe worden catch-all-adressen behandeld?',
      a: 'Op catch-all-domeinen zegt de mailserver dat elk adres geaccepteerd wordt. Daardoor geven gewone tools "riskant" of "onbekend" terug. Giggal controleert of de mailbox bestaat en geeft geldig of ongeldig terug, met een catch_all_score van 0 tot 100. Zo hoef je geen echte leads weg te gooien.',
    },
    {
      q: 'Wat betekent "onbekend", en betaal ik daarvoor?',
      a: 'De status "onbekend" krijg je als de ontvangende mailserver niet binnen onze time-out een duidelijk antwoord geeft, meestal door strenge greylisting of een tijdelijke storing van de server. Je betaalt nooit voor een onduidelijk antwoord. Credits voor een verificatie met de status onbekend worden automatisch teruggezet op je saldo.',
    },
    {
      q: 'Hoeveel e-mails kan ik per verzoek verifiëren?',
      a: 'Een los verzoek controleert één e-mailadres synchroon en geeft direct een JSON-antwoord. Voor lijsten accepteert ons bulk-endpoint tot 50.000 e-mailadressen per batchtaak, asynchroon. Je volgt de voortgang door de status op te vragen en haalt de resultaten per pagina op zodra de taak klaar is.',
    },
    {
      q: 'Kan de e-mailverificatie-API miljoenen e-mails verwerken?',
      a: 'Ja. Stuur ze als batchtaken van maximaal 50.000 adressen per taak. Een standaard API-sleutel kan elke 15 minuten 30 batchtaken aanmaken. Voor grotere of doorlopende volumes verhogen we de rate limit op je account en maken we een prijsopgave met volumeprijzen.',
    },
    {
      q: 'Kan ik e-mails verifiëren vanuit Claude, ChatGPT of Cursor?',
      a: 'Ja. Giggal.ai heeft een officiële MCP-server (Model Context Protocol) op https://mcp.giggal.ai/mcp. Claude en ChatGPT maken verbinding met die server via OAuth, zonder API-sleutel. Voor lokaal werk in Cursor, VS Code en andere clients stel je de lokale giggal-mcp-server in met je API-sleutel. Dan verifieer je adressen direct vanuit je editor.',
    },
    {
      q: 'Wat is het verschil tussen een e-mailverificatie-API en een e-mailvalidatie-API?',
      a: 'Een e-mailverificatie-API controleert of een mailbox echt bestaat. Hij praat direct met de ontvangende mailservers, controleert DNS-records en beoordeelt catch-all-adressen in saleslijsten en klantdatabases. Een e-mailvalidatie-API richt zich vooral op controles in realtime in aanmeldformulieren: hij controleert het formaat, herkent wegwerpdomeinen en blokkeert nepaccounts bij het verzenden van het formulier. Wil je je formulieren beschermen, bekijk dan onze e-mailvalidatie-API.',
    },
    {
      q: 'Waar let je op bij een e-mailverificatie-API?',
      a: 'Let op drie dingen. Ten eerste een echte catch-all-controle, zodat je niet tot 30% van je B2B-contacten verliest aan de categorie "riskant". Ten tweede duidelijke regels die onbekende resultaten automatisch terugbetalen. Ten derde een duidelijke prijs per verificatie, zonder verborgen terugkerende kosten of maandelijks minimum.',
    },
  ],
}
