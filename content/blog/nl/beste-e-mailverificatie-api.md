---
title: "Beste e-mailverificatie-API in 2026: 11 API's vergeleken op prijs, limieten en catch-all"
seoTitle: "Beste e-mailverificatie-API: 11 vergeleken (2026)"
description: "Vergelijk 11 e-mailverificatie-API's op prijs per 1.000 controles, rate limits, batchgrootte, catch-all en kosten van unknown, uit de docs van elke leverancier."
slug: beste-e-mailverificatie-api
date: 2026-12-10
updated: 2026-12-10
keyword: beste e-mailverificatie api
image: /blog/covers/nl/beste-e-mailverificatie-api.webp
imageAlt: "Cover van de vergelijking van de beste e-mailverificatie-API: 11 API's, US$ 0,45 tot US$ 3,20 per 1.000 controles bij 1 miljoen, feiten gecontroleerd in december 2026"
cta: "Test de e-mailverificatie-API van Giggal.ai met 1.000 gratis credits"
---

De beste e-mailverificatie-API hangt af van wat je erdoorheen stuurt. Een aanmeldformulier heeft snelle losse controles nodig. Een team voor cold e-mail heeft antwoorden op catch-all-adressen nodig. Een dataleverancier heeft hoge rate limits nodig en een lage prijs bij miljoenen controles. Geen enkele API wint op alle drie.

Deze gids vergelijkt 11 e-mailverificatie-API's op feiten die een developer of koper zelf kan nakijken: de prijs bij 10.000, 100.000 en 1 miljoen controles, rate limits, batchgrootte, hoe bulkresultaten terugkomen, SDK's, hoe de API met catch-all-adressen omgaat en of onbekende resultaten een credit kosten. Elk feit komt uit de eigen API-documentatie en prijspagina van elke leverancier, gelezen op 9 en 10 december 2026.

Twee dingen om vooraf te weten. Ten eerste maakt Giggal.ai een van deze API's, dus die staat er ook in. We noemen de zwakke punten even duidelijk als de sterke. Ten tweede hebben we geen nauwkeurigheidstest gedaan, en we herhalen de nauwkeurigheidsclaims van leveranciers niet. Elke leverancier meet nauwkeurigheid op zijn eigen manier, dus die getallen zijn niet te vergelijken. Het laatste deel legt uit hoe je de nauwkeurigheid zelf test op je eigen data.

## De beste e-mailverificatie-API voor elke behoefte

Deze keuzes komen direct uit de tabellen hieronder. Bij elke keuze staat het feit waarop die berust.

- **Laagste prijs bij 10.000 en 100.000 controles:** Giggal.ai, met US$ 9,90 en US$ 76. Daarna komt Reoon, met US$ 11,90 en US$ 116,40.
- **Laagste prijs bij 1 miljoen controles:** MillionVerifier, met US$ 449. DeBounce kost US$ 750 en Giggal.ai US$ 680.
- **Hoogste gepubliceerde rate limit:** ZeroBounce, met 80.000 verzoeken per 10 seconden op het validate-endpoint.
- **Meeste officiële SDK's:** ZeroBounce, met libraries voor 13 talen en platforms.
- **Grootste batch in één verzoek:** Kickbox, met tot 1 miljoen adressen per batchverzoek.
- **Valid of invalid bij catch-all-adressen:** Giggal.ai en BounceBan. BounceBan rekent 1 credit. Giggal.ai rekent 1 credit bij losse controles, en in batchtaken 1 extra credit per catch-all-adres. De meeste andere API's geven in plaats daarvan een status catch-all of risky terug.
- **Bulkresultaten via een callback naar je server:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer en BounceBan. Bij de andere vraag je de resultaten zelf op via polling.

## Wat een e-mailverificatie-API doet

Een e-mailverificatie-API controleert of een e-mailadres mail kan ontvangen. Je code stuurt een adres, en de API geeft een status terug zoals valid, invalid of unknown, plus kenmerken (flags) die het adres beschrijven.

De controle verloopt in stappen. Eerst controleert de API de syntaxis. Daarna zoekt de API de MX-records van het domein op om de mailserver te vinden. Daarna maakt de API verbinding met die server en vraagt of de mailbox bestaat. De API sluit de verbinding voordat er een e-mail wordt verstuurd, dus de persoon ontvangt nooit iets.

De meeste API's kun je op twee manieren aanroepen:

- **Losse (realtime) controles.** Je stuurt één adres en krijgt het resultaat in hetzelfde antwoord. Dit past bij aanmeldformulieren, formulieren voor leadgeneratie en CRM-imports van een paar records.
- **Bulk- of batchtaken.** Je stuurt een lijst in één verzoek. De API verwerkt die op de achtergrond, en je haalt de resultaten later op. Dit past bij het opschonen van lijsten en bij grote imports.

## E-mailverificatie-API vs e-mailvalidatie-API

Mensen gebruiken de twee namen voor hetzelfde. Leveranciers halen ze ook door elkaar. ZeroBounce noemt zijn product een "email validation API", terwijl Kickbox hetzelfde soort product een "verification API" noemt.

Als er wel een verschil wordt gemaakt, is het dit. Validatie betekent vaak controles waarvoor geen mailserver nodig is, zoals controles op syntaxis, domein en wegwerpdomeinen. Die zijn snel, dus ze passen bij formulieren. Verificatie betekent de volledige controle, inclusief de verbinding met de mailserver om te bevestigen dat de mailbox bestaat. Elke API in deze gids doet de volledige controle. Wil je vooral adressen controleren terwijl gebruikers ze typen? Bekijk dan onze [e-mailvalidatie-API](/email-validation-api) voor controles in formulieren.

## Een e-mailverificatie-API kiezen: 9 punten om te vergelijken

### 1. De resultaatstatussen

Elke API geeft een hoofdstatus terug. De namen verschillen. Kickbox, Emailable, Bouncer en BounceBan gebruiken deliverable, undeliverable, risky en unknown. ZeroBounce gebruikt valid, invalid, catch-all, unknown, spamtrap, abuse en do_not_mail. NeverBounce gebruikt valid, invalid, disposable, catchall en unknown.

Lees in de documentatie over elke status voordat je code schrijft. Je code heeft voor elke status een regel nodig: versturen, verwijderen of later opnieuw controleren.

### 2. Hoe de API met catch-all-adressen omgaat

Een catch-all-domein accepteert mail voor elk adres, echt of niet. Een normale controle kan daarom een echte mailbox niet onderscheiden van een tikfout. De meeste API's geven voor deze adressen een status zoals catch-all, accept-all of risky terug en laten de beslissing aan jou.

Dit is het belangrijkst bij B2B-lijsten. Veel bedrijfsdomeinen werken als catch-all, dus een groot deel van een saleslijst kan terugkomen zonder duidelijk antwoord. Sommige API's gaan verder: ze controleren of de mailbox bestaat en geven dan valid of invalid terug. Controleer twee dingen in de documentatie: geeft de API een definitief antwoord voor catch-all-adressen, en kost dat extra? Onze gids over [wat een catch-all-e-mailadres is](/blog/what-is-a-catch-all-email-address) legt uit hoe het werkt.

### 3. Of onbekende resultaten een credit kosten

Een onbekend resultaat (unknown) betekent dat de mailserver geen duidelijk antwoord gaf. De meeste API's in deze gids rekenen er niets voor, of geven de credit terug. Een paar zeggen het niet. Heeft je lijst veel onbekende resultaten? Dan verandert dit je echte kosten per bruikbaar antwoord.

### 4. De prijs bij jouw volume

De prijs per 1.000 controles daalt als je meer koopt, en die daalt bij elke leverancier in een ander tempo. Het verschil is groot. Bij 1 miljoen controles lopen de API's in deze gids uiteen van US$ 449 tot US$ 3.199. Vergelijk de prijs bij het volume dat je echt gaat gebruiken, niet de instapprijs.

### 5. Rate limits

Rate limits bepalen hoeveel verzoeken je binnen een bepaalde tijd mag sturen. Een aanmeldformulier heeft maar een paar verzoeken per seconde nodig. Een platform dat elke dag miljoenen records verifieert, heeft er veel meer nodig. Controleer de limiet voor losse controles en voor batchtaken apart, want veel API's stellen die los van elkaar in. Vraag of de leverancier de limieten verhoogt voor accounts met een hoog volume.

### 6. Batchgrootte en hoe de resultaten terugkomen

De gepubliceerde batchgroottes in deze gids lopen van 50.000 tot 1 miljoen adressen per verzoek, en de bestands-API van ZeroBounce noemt geen limiet. De resultaten komen op een van twee manieren terug. Bij een callback (ook webhook genoemd) stuurt de API de resultaten naar een URL op je server als de taak klaar is. Bij polling vraagt je code de API om de paar seconden naar de status van de taak, tot die klaar is. Callbacks vragen minder code. Voor polling heb je geen openbare URL nodig.

### 7. SDK's en authenticatie

Een officiële SDK bespaart je het schrijven van HTTP-code. ZeroBounce noemt er 13. Verschillende API's noemen er geen, en die roep je aan als gewone REST-endpoints. Dat is niet moeilijk, maar controleer hoe de API-sleutel wordt meegestuurd. Sommige API's nemen de sleutel op in de querystring van de URL. Sleutels in URL's kunnen in serverlogs terechtkomen, dus een header is veiliger.

### 8. Gratis credits en een testmodus

De meeste leveranciers geven 100 tot 1.000 gratis credits. Sommige bieden ook een sandbox of testsleutel die geen credits gebruikt. Met een testsleutel bouw en test je je integratie zonder voor elke run te betalen.

### 9. Of credits verlopen

De meeste leveranciers in deze gids zeggen dat hun pay-as-you-go-credits nooit verlopen. Credits van NeverBounce verlopen 12 maanden na aankoop. Dit is belangrijk als je een groot pakket koopt om een lagere prijs per 1.000 te krijgen.

## Prijzen van e-mailverificatie-API's vergeleken

Normale pay-as-you-go-prijzen van de prijspagina van elke leverancier, gelezen op 9 en 10 december 2026. Dit zijn eenmalige creditpakketten, geen maandabonnementen. Tijdelijke actieprijzen zijn niet meegenomen.

| API | 10.000 controles | 100.000 controles | 1.000.000 controles | Per 1.000 bij 1 mln | Kleinste aankoop |
|---|---|---|---|---|---|
| Giggal.ai | US$ 9,90 | US$ 76 | US$ 680 | US$ 0,68 | 3.000 credits voor US$ 5 |
| MillionVerifier | US$ 39 | US$ 149 | US$ 449 | US$ 0,45 | 10.000 credits voor US$ 39 |
| DeBounce | US$ 25 | US$ 135 | US$ 750 | US$ 0,75 | 5.000 credits voor US$ 15 |
| Reoon | US$ 11,90 | US$ 116,40 | US$ 972 | US$ 0,97 | 10.000 credits voor US$ 11,90 |
| Clearout | US$ 65 | US$ 400 | US$ 1.400 | US$ 1,40 | 5.000 credits voor US$ 40 |
| BounceBan | ca. US$ 40 | ca. US$ 300 | ca. US$ 1.700 | ca. US$ 1,70 | 10.000 credits |
| Bouncer | US$ 60 | US$ 400 | US$ 2.000 | US$ 2,00 | 1.000 credits voor US$ 8 |
| Emailable | US$ 60 | US$ 420 | US$ 2.100 | US$ 2,10 | 5.000 credits |
| NeverBounce | US$ 50 | US$ 400 | US$ 2.500 | US$ 2,50 | 1.000 credits voor US$ 8 |
| Kickbox | US$ 70 | US$ 500 | US$ 2.999 | US$ 3,00 | 500 credits voor US$ 5 |
| ZeroBounce | US$ 129 | US$ 649 | US$ 3.199 | US$ 3,20 | 2.000 credits voor US$ 39 |

BounceBan publiceert per volume een prijs per credit op een schuifbalk, dus de totalen hierboven zijn onze eigen berekening op basis van die tarieven. Clearout toont zijn prijzen met "onwards" (vanaf). Waar de documentatie het vermeldt, kost een standaardcontrole via de API 1 credit, net als in de webapp van de leverancier.

## Catch-all en kosten van onbekende resultaten vergeleken

Deze tabel laat zien wat elke API teruggeeft voor een catch-all-adres en of je betaalt voor onbekende resultaten, zoals de documentatie en prijspagina van elke leverancier het vermelden.

| API | Wat de API teruggeeft voor een catch-all-adres | Onbekende resultaten |
|---|---|---|
| Giggal.ai | Valid of invalid, met een catch-all-score van 0 tot 100. Inbegrepen in de 1 credit bij losse controles. Batchtaken controleren catch-all-adressen in een tweede taak, voor 1 credit per adres. | Terugbetaald |
| BounceBan | Verifieert catch-all-adressen en adressen achter een beveiligingsgateway standaard, voor 1 credit. Je kunt dit uitzetten. Die adressen geven dan unknown terug, voor 0 credits. | Terugbetaald bij bulk; losse controles kosten 1 credit |
| ZeroBounce | Een status catch-all. Een aparte optie Verify+ doet een tweede fase op catch-all-rijen in bulkbestanden; de prijs daarvan staat niet in de documentatie. | Niet in rekening gebracht |
| Clearout | Een status catch-all. De functie Deep Verify kan een ja of nee teruggeven voor "safe to send" (veilig om te versturen), voor 5 credits bij ja of nee en 1 credit bij risky. | Niet in rekening gebracht |
| MillionVerifier | Een resultaat catch_all. Volgens de homepage is catch-all-verificatie zonder extra kosten inbegrepen. | Terugbetaald |
| Kickbox | Risky, met een vlag accept_all | Niet in rekening gebracht |
| Emailable | Risky, met een veld accept_all. De accept-all-controle staat standaard uit. | Terugbetaald als de lijst klaar is |
| Bouncer | Risky, met een veld acceptAll | Niet in rekening gebracht |
| NeverBounce | Een status catchall | Niet vermeld |
| Reoon | Een status catch_all, voor 1 credit | Terugbetaald |
| DeBounce | Een optie gsuite herkent accept-all op Google Workspace-domeinen. De prijspagina noemt catch-all-validatie voor 10 credits per adres. | Niet vermeld |

## Rate limits, batchtaken en SDK's vergeleken

| API | Gepubliceerde rate limit | Batchgrootte | Bulkresultaten | Officiële SDK's |
|---|---|---|---|---|
| ZeroBounce | 80.000 verzoeken per 10 seconden op validate | Geen vermelde limiet op de bestands-API | Callback of polling | 13, waaronder Python, JavaScript, Java, PHP, Go, C# en Ruby |
| Kickbox | 8.000 verzoeken per minuut, en 25 parallelle verzoeken per IP | Tot 1 miljoen adressen | Callback of polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 per seconde op verify, 5 per seconde op batch | 50.000 adressen | Callback of polling | Ruby, Node.js, Python en een CLI |
| Bouncer | 1.000 per minuut bij realtime controles | 100.000 adressen | Callback of polling | Java |
| BounceBan | 25 per seconde bij losse controles, 3 per seconde bij bulk | Ca. 500.000 aanbevolen; CSV tot 25 MB | Webhooks of polling | Geen |
| NeverBounce | 10 taken tegelijk en 50 runs per dag; limiet per seconde niet vermeld | 25 MB per verzoek | Callback of polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | 45 tot 190 verzoeken per minuut, afhankelijk van de pakketgrootte | Niet vermeld | Polling | Node.js |
| DeBounce | 5 calls tegelijk | 200.000 adressen, één bulktaak tegelijk | Polling | Geen genoemd |
| Reoon | 5 threads tegelijk bij losse controles | 50.000 adressen, één taak tegelijk | Polling | Geen |
| MillionVerifier | Niet vermeld | Niet vermeld | Polling | Geen |
| Giggal.ai | 300 verzoeken per 15 minuten; 30 batchtaken per 15 minuten; op verzoek per account verhoogd | 50.000 adressen | Polling | Geen; wel een MCP-server, Zapier en n8n |

## De 11 e-mailverificatie-API's, één voor één

### Giggal.ai

Giggal.ai is ons eigen product. De [e-mailverificatie-API](/email-verification-api) heeft een endpoint voor losse controles en een batch-endpoint voor maximaal 50.000 adressen per taak. Bij catch-all-adressen en adressen achter een beveiligingsgateway controleert de API of de mailbox bestaat. De API geeft dan valid of invalid terug met een score, in plaats van een status risky. Onbekende resultaten worden terugbetaald, en credits verlopen nooit. Nieuwe accounts krijgen 1.000 gratis credits, zonder creditcard.

De zwakke punten zijn de rate limits en de tooling. De standaardlimiet van 300 verzoeken per 15 minuten is de laagste in deze gids. Voor gebruikers met een hoog volume wordt die per account verhoogd, maar je moet erom vragen. Er is geen officiële SDK en geen callback voor batches, dus je code vraagt de resultaten op via polling. Batchresultaten worden 48 uur bewaard.

**Geschikt voor:** lijsten voor B2B-sales en cold e-mail met veel catch-all-adressen, en kopers die een lage prijs willen bij 10.000 tot 1 miljoen controles.

### ZeroBounce

ZeroBounce heeft de hoogste gepubliceerde rate limit en de meeste SDK's in deze gids. Het endpoint voor losse controles accepteert een timeout van 3 tot 60 seconden. De bestands-API noemt geen limiet voor de grootte van een lijst en kan resultaten naar een callback-URL sturen. Catch-all komt terug als een eigen status. Een optie Verify+ controleert catch-all-rijen in bulkbestanden in een tweede fase. Voor onbekende resultaten rekent ZeroBounce niets. Het is ook de duurste API hier, bij elk volume dat we vergeleken.

**Geschikt voor:** teams die een lange lijst SDK's en zeer hoge aantallen verzoeken willen, en daarvoor kunnen betalen.

### NeverBounce

NeverBounce biedt losse controles en bulktaken met een callback-URL, plus SDK's voor 7 talen. De documentatie beperkt accounts tot 10 taken tegelijk en 50 runs per dag. Catch-all-adressen komen terug met een status catchall. De credits verlopen 12 maanden na aankoop. Dat is ongebruikelijk in deze groep.

**Geschikt voor:** teams die in een van de SDK-talen werken en hun credits binnen een jaar gebruiken.

### Kickbox

Kickbox accepteert tot 1 miljoen adressen in één batchverzoek, het hoogste aantal in deze gids. Het endpoint voor losse controles heeft een standaardtimeout van 6 seconden, die je tot 30 kunt verhogen. Catch-all-adressen komen terug als risky met een vlag accept_all. Onbekende resultaten kosten geen credits, en met sandboxsleutels test je zonder credits uit te geven.

**Geschikt voor:** grote batchtaken en teams die een gratis sandbox willen om te testen.

### Emailable

Het endpoint van Emailable voor losse controles accepteert een timeout van 2 tot 10 seconden. Is de controle niet op tijd klaar? Dan geeft het een statuscode terug die zegt dat je het opnieuw moet proberen, zodat je formulier niet blijft hangen. Batchtaken bevatten 50.000 adressen, en grotere batches zijn beschikbaar voor enterprise-accounts. De accept-all-controle staat standaard uit, omdat die de antwoorden vertraagt. Testsleutels gebruiken geen credits, en credits verlopen nooit.

**Geschikt voor:** aanmeldformulieren waarbij een snelle, voorspelbare responstijd het belangrijkst is.

### MillionVerifier

MillionVerifier is in deze gids de API met de laagste prijs bij 1 miljoen controles: US$ 449. Het endpoint voor losse controles accepteert een timeout van 2 tot 60 seconden. Bulkcontroles lopen via het uploaden van een CSV-bestand, en je vraagt het rapport op via polling. Catch-all-adressen komen terug als catch_all. MillionVerifier noemt geen SDK's en geen gepubliceerde rate limit.

**Geschikt voor:** het opschonen van lijsten met een hoog volume, waarbij de prijs per 1.000 belangrijker is dan de tooling.

### Bouncer

Bouncer accepteert batches van maximaal 100.000 adressen en kan resultaten naar een callback-URL sturen. Bouncer raadt batches van 1.000 tot 10.000 aan. Catch-all-adressen komen terug als risky met een veld acceptAll. Voor onbekende resultaten rekent Bouncer niets, en met een sandbox test je gratis. Bouncer noemt een SDK voor Java.

**Geschikt voor:** middelgrote batchtaken met callbacks.

### Clearout

De rate limit van Clearout stijgt met de grootte van het pakket dat je koopt: van 45 verzoeken per minuut bij een pakket van 10.000 tot 190 bij een pakket van 1 miljoen. De functie Deep Verify kan bij catch-all-adressen een ja of nee teruggeven voor "safe to send", voor 5 credits per definitief antwoord. De lijstlimiet van Deep Verify is standaard 1.000 adressen. Clearout noemt een SDK voor Node.js.

**Geschikt voor:** teams die definitieve antwoorden nodig hebben voor een kleinere groep catch-all-adressen, en daarvoor een hogere prijs per controle accepteren.

### Reoon

Reoon heeft de op een na laagste prijs bij 10.000 en 100.000 controles. Er zijn twee modi voor losse controles. Quick mode (snelle modus) antwoordt in minder dan een halve seconde. Power mode (volledige modus) doet de volledige controle en kan van een paar seconden tot meer dan een minuut duren. Batchtaken bevatten 50.000 adressen en lopen na elkaar. Catch-all-adressen komen terug als catch_all en kosten 1 credit. Voor de live API is eerst een beoordeling van je account nodig.

**Geschikt voor:** kleine budgetten, en formulieren die alleen de snelle quick mode nodig hebben.

### DeBounce

DeBounce accepteert lijsten van maximaal 200.000 adressen, maar voert per account één bulktaak tegelijk uit. Losse controles staan 5 calls tegelijk toe. Catch-all-validatie staat op de prijspagina voor 10 credits per adres. De documentatie zegt niet hoe onbekende resultaten in rekening worden gebracht.

**Geschikt voor:** goedkope controles van lijsten die geen antwoorden op catch-all-adressen nodig hebben.

### BounceBan

BounceBan controleert catch-all-adressen en adressen achter een beveiligingsgateway standaard, voor de normale 1 credit. Met één parameter zet je dit uit. Die adressen geven dan unknown terug, zonder kosten. Het standaardendpoint voor losse controles wacht 15 seconden en schakelt daarna over op een asynchroon resultaat. BounceBan stuurt de resultaten via een webhook, of je vraagt ze op via polling. Er zijn geen SDK's, en testcredits krijg je op aanvraag per e-mail.

**Geschikt voor:** B2B-lijsten met veel catch-all-adressen, voor teams die geen SDK's nodig hebben.

## Welke e-mailverificatie-API past bij jouw use case

### Aanmeldformulieren en formulieren voor leadgeneratie

Je hebt een snel endpoint voor losse controles nodig, met een timeout die je zelf instelt. Een formulier mag nooit 30 seconden wachten. Kickbox (standaard 6 seconden) en Emailable (2 tot 10 seconden, met een code om opnieuw te proberen) beschrijven dit duidelijk. Controleer ook of er kenmerken zijn voor wegwerpadressen en rol-adressen, zodat je tijdelijke adressen kunt blokkeren.

### Cold e-mail en B2B-saleslijsten

Je hebt antwoorden op catch-all-adressen nodig, omdat veel bedrijfsdomeinen catch-all zijn. Een API die daarvoor risky teruggeeft, laat je gissen, of echte kopers verwijderen. Vergelijk met de catch-all-tabel hierboven wat elke API teruggeeft voor catch-all-adressen en wat dat kost.

### CRM-opschoning en data-imports

Je hebt batchtaken nodig, en resultaten die je aan je records kunt koppelen. Een callback bespaart je code voor polling. Controleer hoe lang de resultaten worden bewaard, zodat je synchronisatietaak ze op tijd kan ophalen. Werk je met HubSpot of Salesforce? Kijk dan eerst of er een kant-en-klare integratie is, voordat je code schrijft.

### Dataleveranciers en SaaS-platforms

Je hebt hoge rate limits, grote batches en een lage prijs bij miljoenen controles nodig. Vraag schriftelijk om volumeprijzen en een hogere rate limit voordat je gaat bouwen. Wil je resultaten doorverkopen of in je product tonen? Lees dan de voorwaarden van de leverancier. Sommige leveranciers, wij ook, staan doorverkopen niet toe zonder overeenkomst. Volumeprijzen en hogere limieten van Giggal.ai vind je op de pagina [e-mailverificatie voor bedrijven](/enterprise).

## Een e-mailverificatie-API testen voordat je kiest

Nauwkeurigheidsclaims van leveranciers zijn niet te vergelijken, dus test op je eigen data.

1. **Meld je aan voor gratis credits** bij twee of drie API's uit de tabellen hierboven.
2. **Stel een testlijst samen van 100 tot 200 adressen** waarvan je het antwoord al kent. Neem adressen die in eerdere campagnes bouncten, adressen die antwoordden, en een groep adressen op bedrijfsdomeinen waarvan je weet dat ze catch-all zijn. Gebruik alleen data die je mag verwerken.
3. **Haal dezelfde lijst door elke API.** Gebruik hetzelfde type aanroep als in productie, los of in batch.
4. **Tel de resultaten.** Tel per API hoeveel adressen waarvan je weet dat ze goed zijn als valid terugkwamen, hoeveel bekende bounces als invalid terugkwamen, en hoeveel als unknown, risky of catch-all terugkwamen.
5. **Meet de tijd van losse controles.** Noteer het traagste antwoord, niet alleen het gemiddelde. Een formulier merkt juist de trage antwoorden.
6. **Controleer de verbruikte credits.** Vergelijk de uitgegeven credits met het aantal bruikbare antwoorden. Een API die per credit goedkoper is maar veel onduidelijke resultaten geeft, kan per bruikbaar antwoord meer kosten.

## Vragen over e-mailverificatie-API's

### Is er een gratis e-mailverificatie-API?

De meeste API's in deze gids geven gratis credits om mee te beginnen, meestal 100 tot 1.000. Giggal.ai geeft 1.000 gratis credits, zonder creditcard. Kickbox, Emailable en Bouncer bieden ook testsleutels of een sandbox die geen credits gebruiken. Geen enkele leverancier hier biedt onbeperkt gratis controles via de API.

### Wat kost een e-mailverificatie-API?

Bij 10.000 controles kosten de API's in deze gids van US$ 9,90 tot US$ 129. Bij 1 miljoen controles kosten ze van US$ 449 tot US$ 3.199. Dat is US$ 0,45 tot US$ 3,20 per 1.000. De meeste rekenen 1 credit per adres. Sommige rekenen extra voor catch-all-controles, en sommige rekenen niets voor onbekende resultaten.

### Hoe snel is een e-mailverificatie-API?

Dat hangt af van de mailserver die wordt gecontroleerd, niet alleen van de API. Volgens de documentatie van ZeroBounce duurt een losse controle 1 tot 30 seconden. De quick mode van Reoon antwoordt in minder dan een halve seconde, maar slaat de volledige controle van de mailbox over. Stel voor formulieren een timeout in, en bepaal wat er gebeurt als die afloopt.

### Kan een e-mailverificatie-API catch-all-adressen controleren?

De meeste API's herkennen catch-all-domeinen en geven een status catch-all, accept-all of risky terug. Minder API's controleren de mailbox zelf en geven valid of invalid terug. In deze gids doet BounceBan dit voor 1 credit. Giggal.ai doet het voor 1 credit bij losse controles, en voor 1 extra credit per catch-all-adres in batchtaken. Clearout doet het met Deep Verify, voor 5 credits per definitief antwoord.

### Garandeert e-mailverificatie nul bounces?

Nee. Een mailbox kan worden verwijderd nadat je die hebt gecontroleerd, en sommige servers accepteren mail en sturen die later als bounce terug. Verificatie verwijdert de meeste slechte adressen voordat je verstuurt. Controleer lijsten opnieuw vóór elke grote verzending, want adressen worden na verloop van tijd ongeldig.

### Is het veilig om e-mailadressen naar een verificatie-API te sturen?

Je stuurt persoonsgegevens naar een ander bedrijf. Controleer dus het privacybeleid, waar het bedrijf de data verwerkt en hoe lang het de resultaten bewaart. Vraag onder de AVG (GDPR) of de leverancier een verwerkersovereenkomst tekent. Stuur alleen de adressen die je gecontroleerd wilt hebben, en houd je API-sleutel op je server, nooit in browsercode.
