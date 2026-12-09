---
title: "Migliore API di verifica email nel 2026: 11 API a confronto su prezzo, limiti e catch-all"
seoTitle: "Migliore API di verifica email 2026: 11 a confronto"
description: "Confronta 11 API di verifica email: prezzo ogni 1.000 controlli, limiti, dimensione dei batch, catch-all e addebito degli unknown, dai documenti dei fornitori."
slug: miglior-api-verifica-email
date: 2026-12-10
updated: 2026-12-10
keyword: migliore API di verifica email
image: /blog/covers/it/miglior-api-verifica-email.webp
imageAlt: "Copertina del confronto sulla migliore API di verifica email: 11 API, da 0,45 $ a 3,20 $ ogni 1.000 controlli a 1 milione, dati verificati a dicembre 2026"
cta: "Prova l'API di verifica email di Giggal.ai con 1.000 crediti gratuiti"
---

La migliore API di verifica email dipende da cosa ci fai passare. Un modulo di iscrizione ha bisogno di controlli singoli veloci. Un team di cold email ha bisogno di risposte sugli indirizzi catch-all. Un fornitore di dati ha bisogno di limiti di richiesta alti e di un prezzo basso su milioni di controlli. Nessuna API vince su tutte e tre le esigenze.

Questa guida confronta 11 API di verifica email sui dati che uno sviluppatore o un acquirente può controllare: prezzo a 10.000, 100.000 e 1 milione di controlli, limiti di richiesta, dimensione dei batch, modo in cui tornano i risultati in blocco, SDK, gestione dei catch-all e se i risultati sconosciuti costano un credito. Ogni dato viene dalla documentazione API e dalla pagina prezzi di ciascun fornitore, lette il 9 e il 10 dicembre 2026.

Due cose da sapere prima di leggere. Primo, Giggal.ai sviluppa una di queste API, quindi la includiamo nell'elenco. Ne indichiamo i punti deboli con la stessa chiarezza dei punti forti. Secondo, non abbiamo fatto un test di precisione e non riportiamo le dichiarazioni di precisione dei fornitori. Ogni fornitore misura la precisione a modo suo, quindi quei numeri non si possono confrontare. L'ultima sezione spiega come testare la precisione da solo, sui tuoi dati.

## La migliore API di verifica email per ogni esigenza

Queste scelte vengono direttamente dalle tabelle qui sotto. Ognuna indica il dato su cui si basa.

- **Prezzo più basso a 10.000 e 100.000 controlli:** Giggal.ai, a 9,90 $ e 76 $. Segue Reoon a 11,90 $ e 116,40 $.
- **Prezzo più basso a 1 milione di controlli:** MillionVerifier, a 449 $. DeBounce costa 750 $ e Giggal.ai 680 $.
- **Limite di richieste pubblicato più alto:** ZeroBounce, con 80.000 richieste ogni 10 secondi sul suo endpoint validate.
- **Più SDK ufficiali:** ZeroBounce, con librerie per 13 linguaggi e piattaforme.
- **Batch singolo più grande:** Kickbox, fino a 1 milione di indirizzi per richiesta batch.
- **Risultato valid o invalid sugli indirizzi catch-all:** Giggal.ai e BounceBan. BounceBan addebita 1 credito. Giggal.ai addebita 1 credito sui controlli singoli, e 1 credito in più per ogni indirizzo catch-all nei job batch. La maggior parte delle altre API restituisce invece uno stato catch-all o risky.
- **Risultati in blocco inviati al tuo server tramite callback:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer e BounceBan. Con le altre devi fare polling per ottenere i risultati.

## Cosa fa un'API di verifica email

Un'API di verifica email controlla se un indirizzo email può ricevere posta. Il tuo codice invia un indirizzo e l'API restituisce uno stato come valid, invalid o unknown, più alcuni indicatori (flag) che descrivono l'indirizzo.

Il controllo avviene per passi. Prima l'API controlla la sintassi. Poi cerca i record MX del dominio per trovare il suo server di posta. Poi si collega a quel server e chiede se la casella esiste. Chiude la connessione prima che parta qualsiasi email, quindi la persona non riceve mai nulla.

La maggior parte delle API offre due modi di chiamarle:

- **Controlli singoli (in tempo reale).** Invii un indirizzo e ricevi il risultato nella stessa risposta. È adatto a moduli di iscrizione, moduli di raccolta lead e importazioni nel CRM di pochi record.
- **Job in blocco o batch.** Invii una lista in una sola richiesta. L'API la elabora in background e tu recuperi i risultati più tardi. È adatto alla pulizia delle liste e alle grandi importazioni.

## API di verifica email e API di validazione email

Le persone usano i due nomi per la stessa cosa. Anche i fornitori li mescolano. ZeroBounce chiama il suo prodotto "email validation API" (API di validazione email), mentre Kickbox chiama lo stesso tipo di prodotto "verification API" (API di verifica).

Quando si fa una distinzione, è questa. Validazione spesso indica i controlli che non richiedono un server di posta, come sintassi, dominio e domini usa e getta. Sono veloci, quindi sono adatti ai moduli. Verifica indica il controllo completo, compresa la connessione al server di posta per confermare che la casella esiste. Tutte le API di questa guida fanno il controllo completo. Se ti serve soprattutto controllare gli indirizzi mentre gli utenti li scrivono, vedi la nostra [API di validazione email](/email-validation-api) per i controlli nei moduli.

## Come scegliere un'API di verifica email: 9 cose da confrontare

### 1. Gli stati del risultato

Ogni API restituisce uno stato principale. I nomi cambiano. Kickbox, Emailable, Bouncer e BounceBan usano deliverable, undeliverable, risky e unknown. ZeroBounce usa valid, invalid, catch-all, unknown, spamtrap, abuse e do_not_mail. NeverBounce usa valid, invalid, disposable, catchall e unknown.

Leggi la documentazione di ogni stato prima di scrivere codice. Il tuo codice ha bisogno di una regola per ciascuno: inviare, rimuovere o ricontrollare più tardi.

### 2. Come gestisce gli indirizzi catch-all

Un dominio catch-all accetta la posta per qualsiasi indirizzo, reale o no. Così un controllo normale non riesce a distinguere una casella reale da un errore di battitura. Per questi indirizzi la maggior parte delle API restituisce uno stato come catch-all, accept-all o risky e lascia a te la decisione.

Questo conta soprattutto per le liste B2B. Molti domini aziendali sono configurati come catch-all, quindi una parte consistente di una lista commerciale può tornare senza una risposta chiara. Alcune API vanno oltre: controllano se la casella esiste e poi restituiscono valid o invalid. Controlla due cose nella documentazione: l'API dà una risposta definita per gli indirizzi catch-all, e questo costa di più? La nostra guida su [cos'è un indirizzo email catch-all](/blog/what-is-a-catch-all-email-address) spiega come funziona.

### 3. Se i risultati sconosciuti costano un credito

Un risultato sconosciuto (unknown) significa che il server di posta non ha dato una risposta chiara. La maggior parte delle API di questa guida non lo addebita, o rimborsa il credito. Alcune non lo indicano. Se la tua lista ha molti risultati sconosciuti, questo cambia il tuo costo reale per ogni risposta utile.

### 4. Il prezzo al tuo volume

Il prezzo ogni 1.000 controlli scende quando compri di più, e scende a ritmi diversi per ogni fornitore. La differenza è grande. A 1 milione di controlli, le API di questa guida vanno da 449 $ a 3.199 $. Confronta il prezzo al volume che userai davvero, non il prezzo d'ingresso.

### 5. Limiti di richiesta

I limiti di richiesta fissano quante richieste puoi inviare in un certo intervallo di tempo. Un modulo di iscrizione ha bisogno solo di poche richieste al secondo. Una piattaforma che verifica milioni di record al giorno ne ha bisogno di molte di più. Controlla separatamente il limite per i controlli singoli e quello per i job batch, perché molte API li fissano in modo diverso. Chiedi se il fornitore alza i limiti per gli account ad alto volume.

### 6. Dimensione del batch e come tornano i risultati

Le dimensioni di batch pubblicate in questa guida vanno da 50.000 indirizzi per richiesta a 1 milione, e l'API per i file di ZeroBounce non indica alcun limite. I risultati tornano in uno di due modi. Con una callback (detta anche webhook), l'API invia i risultati a un URL sul tuo server quando il job finisce. Con il polling, il tuo codice chiede all'API lo stato del job a intervalli di pochi secondi finché non è completato. Le callback richiedono meno codice da gestire. Il polling non richiede un URL pubblico dalla tua parte.

### 7. SDK e autenticazione

Un SDK ufficiale ti evita di scrivere codice HTTP. ZeroBounce ne elenca 13. Diverse API non ne elencano nessuno, e le chiami come semplici endpoint REST. Non è difficile, ma controlla come viene inviata la chiave API. Alcune API la accettano nella query string dell'URL. Le chiavi negli URL possono finire nei log del server, quindi un header è più sicuro.

### 8. Crediti gratuiti e modalità di test

La maggior parte dei fornitori dà da 100 a 1.000 crediti gratuiti. Alcuni offrono anche una sandbox o una chiave di test che non usa crediti. Una chiave di test ti permette di costruire e testare la tua integrazione senza pagare ogni esecuzione.

### 9. Se i crediti scadono

La maggior parte dei fornitori di questa guida dice che i suoi crediti a consumo non scadono mai. I crediti di NeverBounce scadono 12 mesi dopo l'acquisto. Questo conta se compri un pacchetto grande per ottenere un prezzo più basso ogni 1.000.

## Prezzi delle API di verifica email a confronto

Prezzi di listino a consumo dalla pagina prezzi di ciascun fornitore, letti il 9 e il 10 dicembre 2026. Sono pacchetti di crediti una tantum, non piani mensili. Le offerte a tempo limitato non sono incluse.

| API | 10.000 controlli | 100.000 controlli | 1.000.000 controlli | Ogni 1.000 a 1 milione | Acquisto minimo |
|---|---|---|---|---|---|
| Giggal.ai | 9,90 $ | 76 $ | 680 $ | 0,68 $ | 3.000 crediti a 5 $ |
| MillionVerifier | 39 $ | 149 $ | 449 $ | 0,45 $ | 10.000 crediti a 39 $ |
| DeBounce | 25 $ | 135 $ | 750 $ | 0,75 $ | 5.000 crediti a 15 $ |
| Reoon | 11,90 $ | 116,40 $ | 972 $ | 0,97 $ | 10.000 crediti a 11,90 $ |
| Clearout | 65 $ | 400 $ | 1.400 $ | 1,40 $ | 5.000 crediti a 40 $ |
| BounceBan | circa 40 $ | circa 300 $ | circa 1.700 $ | circa 1,70 $ | 10.000 crediti |
| Bouncer | 60 $ | 400 $ | 2.000 $ | 2,00 $ | 1.000 crediti a 8 $ |
| Emailable | 60 $ | 420 $ | 2.100 $ | 2,10 $ | 5.000 crediti |
| NeverBounce | 50 $ | 400 $ | 2.500 $ | 2,50 $ | 1.000 crediti a 8 $ |
| Kickbox | 70 $ | 500 $ | 2.999 $ | 3,00 $ | 500 crediti a 5 $ |
| ZeroBounce | 129 $ | 649 $ | 3.199 $ | 3,20 $ | 2.000 crediti a 39 $ |

BounceBan pubblica un prezzo per credito per ogni volume su un cursore, quindi i suoi totali qui sopra sono un nostro calcolo da quelle tariffe. Clearout mostra i suoi prezzi con la dicitura "onwards" (a partire da). Dove la documentazione lo indica, un controllo API standard costa 1 credito, come nell'app web del fornitore.

## Gestione dei catch-all e addebito dei risultati sconosciuti a confronto

Questa tabella mostra cosa restituisce ogni API per un indirizzo catch-all e se paghi i risultati sconosciuti, come indicato nella documentazione e nella pagina prezzi di ciascun fornitore.

| API | Cosa restituisce l'API per un indirizzo catch-all | Risultati sconosciuti |
|---|---|---|
| Giggal.ai | Valid o invalid, con un punteggio catch-all da 0 a 100. Compreso nel costo di 1 credito sui controlli singoli. Nei job batch gli indirizzi catch-all vengono controllati in un secondo job, a 1 credito ciascuno. | Rimborsati |
| BounceBan | Verifica per impostazione predefinita gli indirizzi catch-all e quelli protetti da gateway, a 1 credito. Puoi disattivare questa funzione, e quegli indirizzi restituiscono allora unknown a 0 crediti. | Rimborsati sui controlli in blocco; i controlli singoli costano 1 credito |
| ZeroBounce | Uno stato catch-all. Un'opzione separata, Verify+, esegue una seconda fase sulle righe catch-all dei file in blocco; il suo prezzo non è indicato nella documentazione. | Non addebitati |
| Clearout | Uno stato catch-all. La sua funzione Deep Verify può indicare con un sì o un no se l'invio è sicuro, a 5 crediti per un sì o un no e 1 credito per risky. | Non addebitati |
| MillionVerifier | Un risultato catch_all. La sua homepage dice che la verifica dei catch-all è inclusa senza costi aggiuntivi. | Rimborsati |
| Kickbox | Risky, con un flag accept_all | Non addebitati |
| Emailable | Risky, con un campo accept_all. Il controllo accept-all è disattivato per impostazione predefinita. | Rimborsati quando la lista è completata |
| Bouncer | Risky, con un campo acceptAll | Non addebitati |
| NeverBounce | Uno stato catchall | Non dichiarato |
| Reoon | Uno stato catch_all, al costo di 1 credito | Rimborsati |
| DeBounce | Un'opzione gsuite rileva l'accept-all sui domini Google Workspace. La sua pagina prezzi indica la validazione catch-all a 10 crediti per indirizzo. | Non dichiarato |

## Limiti di richiesta, job batch e SDK a confronto

| API | Limite di richieste pubblicato | Dimensione del batch | Risultati in blocco | SDK ufficiali |
|---|---|---|---|---|
| ZeroBounce | 80.000 richieste ogni 10 secondi su validate | Nessun limite dichiarato sull'API per i file | Callback o polling | 13, tra cui Python, JavaScript, Java, PHP, Go, C# e Ruby |
| Kickbox | 8.000 richieste al minuto e 25 richieste in parallelo per IP | Fino a 1 milione di indirizzi | Callback o polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 al secondo su verify, 5 al secondo su batch | 50.000 indirizzi | Callback o polling | Ruby, Node.js, Python e una CLI |
| Bouncer | 1.000 al minuto sui controlli in tempo reale | 100.000 indirizzi | Callback o polling | Java |
| BounceBan | 25 al secondo sui controlli singoli, 3 al secondo sui controlli in blocco | Circa 500.000 consigliati; CSV fino a 25 MB | Webhook o polling | Nessuno |
| NeverBounce | 10 job alla volta e 50 esecuzioni al giorno; limite al secondo non dichiarato | 25 MB per richiesta | Callback o polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | Da 45 a 190 richieste al minuto, in base alla dimensione del pacchetto | Non dichiarata | Polling | Node.js |
| DeBounce | 5 chiamate alla volta | 200.000 indirizzi, un job in blocco alla volta | Polling | Nessuno dichiarato |
| Reoon | 5 thread alla volta sui controlli singoli | 50.000 indirizzi, un task alla volta | Polling | Nessuno |
| MillionVerifier | Non dichiarato | Non dichiarata | Polling | Nessuno |
| Giggal.ai | 300 richieste ogni 15 minuti; 30 job batch ogni 15 minuti; aumentato per account su richiesta | 50.000 indirizzi | Polling | Nessuno; un server MCP, Zapier e n8n |

## Le 11 API di verifica email, una per una

### Giggal.ai

Giggal.ai è il nostro prodotto. La sua [API di verifica email](/email-verification-api) ha un endpoint per i controlli singoli e un endpoint batch per un massimo di 50.000 indirizzi per job. Sugli indirizzi catch-all e su quelli protetti da gateway, controlla se la casella esiste e restituisce valid o invalid con un punteggio, invece di uno stato risky. I risultati sconosciuti vengono rimborsati e i crediti non scadono mai. I nuovi account ricevono 1.000 crediti gratuiti, senza carta.

I suoi punti deboli sono i limiti di richiesta e gli strumenti. Il limite standard di 300 richieste ogni 15 minuti è il più basso di questa guida. Viene aumentato per account per chi ha volumi alti, ma devi chiederlo. Non c'è un SDK ufficiale né una callback per i batch, quindi il tuo codice fa polling per ottenere i risultati. I risultati dei batch restano disponibili per 48 ore.

**Adatta a:** liste B2B di vendita e di cold email con molti indirizzi catch-all, e acquirenti che vogliono un prezzo basso da 10.000 a 1 milione di controlli.

### ZeroBounce

ZeroBounce ha il limite di richieste pubblicato più alto e il maggior numero di SDK di questa guida. Il suo endpoint singolo accetta un timeout da 3 a 60 secondi. La sua API per i file non indica un limite alla dimensione della lista e può inviare i risultati a un URL di callback. Restituisce il catch-all come stato a sé. Un'opzione Verify+ controlla le righe catch-all in una seconda fase sui file in blocco. Non addebita i risultati sconosciuti. È anche l'API più cara di questa guida a ogni volume che abbiamo confrontato.

**Adatta a:** team che vogliono una lunga lista di SDK e volumi di richieste molto alti, e possono pagarli.

### NeverBounce

NeverBounce offre controlli singoli e job in blocco con un URL di callback, più SDK per 7 linguaggi. La sua documentazione limita gli account a 10 job alla volta e 50 esecuzioni al giorno. Gli indirizzi catch-all tornano con lo stato catchall. I suoi crediti scadono 12 mesi dopo l'acquisto, cosa insolita in questo gruppo.

**Adatta a:** team che lavorano in uno dei linguaggi dei suoi SDK e usano i crediti entro un anno.

### Kickbox

Kickbox accetta fino a 1 milione di indirizzi in una sola richiesta batch, il massimo di questa guida. Il suo endpoint singolo ha un timeout predefinito di 6 secondi che puoi portare a 30. Restituisce gli indirizzi catch-all come risky con un flag accept_all. I risultati sconosciuti non usano crediti, e le chiavi sandbox ti permettono di fare test senza spenderne.

**Adatta a:** grandi job batch e team che vogliono una sandbox gratuita per i test.

### Emailable

L'endpoint singolo di Emailable accetta un timeout da 2 a 10 secondi. Se il controllo non finisce in tempo, restituisce un codice di stato che ti dice di riprovare, così il tuo modulo non resta bloccato. I job batch contengono 50.000 indirizzi, e batch più grandi sono disponibili per gli account enterprise. Il controllo accept-all è disattivato per impostazione predefinita perché rallenta le risposte. Le chiavi di test non usano crediti e i crediti non scadono mai.

**Adatta a:** moduli di iscrizione dove conta soprattutto un tempo di risposta veloce e prevedibile.

### MillionVerifier

MillionVerifier è l'API più economica di questa guida a 1 milione di controlli, con 449 $. Il suo endpoint singolo accetta un timeout da 2 a 60 secondi. I controlli in blocco passano dal caricamento di un file CSV, e fai polling per ottenere il report. Restituisce gli indirizzi catch-all come catch_all. Non elenca SDK né un limite di richieste pubblicato.

**Adatta a:** pulizia di liste ad alto volume, dove il prezzo ogni 1.000 conta più degli strumenti.

### Bouncer

Bouncer accetta batch fino a 100.000 indirizzi e può inviare i risultati a un URL di callback. Consiglia batch da 1.000 a 10.000. Restituisce gli indirizzi catch-all come risky con un campo acceptAll. Non addebita i risultati sconosciuti, e una sandbox ti permette di fare test gratis. Elenca un SDK per Java.

**Adatta a:** lavori batch di medie dimensioni con callback.

### Clearout

Il limite di richieste di Clearout cresce con la dimensione del pacchetto che compri, da 45 richieste al minuto con un pacchetto da 10.000 a 190 con un pacchetto da 1 milione. La sua funzione Deep Verify può indicare con un sì o un no se l'invio a un indirizzo catch-all è sicuro, a 5 crediti per una risposta definita. Il limite di dimensione della lista per Deep Verify è di 1.000 indirizzi per impostazione predefinita. Elenca un SDK per Node.js.

**Adatta a:** team che hanno bisogno di risposte definite su un gruppo più piccolo di indirizzi catch-all e accettano per questi un costo più alto per controllo.

### Reoon

Reoon ha il secondo prezzo più basso a 10.000 e 100.000 controlli. Ha due modalità per i controlli singoli. La quick mode (modalità rapida) risponde in meno di mezzo secondo. La power mode (modalità completa) fa il controllo completo e può richiedere da pochi secondi a più di un minuto. I task batch contengono 50.000 indirizzi e vengono eseguiti uno dopo l'altro. Gli indirizzi catch-all tornano come catch_all e costano 1 credito. La sua API live richiede prima una revisione dell'account.

**Adatta a:** budget ridotti, e moduli che hanno bisogno solo della quick mode veloce.

### DeBounce

DeBounce accetta liste fino a 200.000 indirizzi, ma esegue un solo job in blocco per account alla volta. I controlli singoli consentono 5 chiamate alla volta. La sua pagina prezzi indica la validazione catch-all a 10 crediti per indirizzo. La sua documentazione non dice come vengono addebitati i risultati sconosciuti.

**Adatta a:** controlli a basso costo su liste che non hanno bisogno di risposte sui catch-all.

### BounceBan

BounceBan controlla per impostazione predefinita gli indirizzi catch-all e quelli protetti da gateway, al normale costo di 1 credito. Puoi disattivare questa funzione con un solo parametro, e quegli indirizzi restituiscono allora unknown senza costi. Il suo endpoint singolo standard attende 15 secondi, poi passa a un risultato asincrono. Invia i risultati tramite webhook o ti lascia fare polling. Non ha SDK, e i crediti di test vengono dati su richiesta via email.

**Adatta a:** liste B2B con molti indirizzi catch-all, per team che non hanno bisogno di SDK.

## Quale API di verifica email fa per il tuo caso d'uso

### Moduli di iscrizione e di raccolta lead

Ti serve un endpoint singolo veloce con un timeout che controlli tu. Un modulo non dovrebbe mai attendere 30 secondi. Kickbox (6 secondi come impostazione predefinita) ed Emailable (da 2 a 10 secondi, con un codice per riprovare) lo documentano chiaramente. Controlla anche gli indicatori per gli indirizzi usa e getta e di ruolo, così puoi bloccare gli indirizzi temporanei.

### Cold email e liste di vendita B2B

Ti servono risposte sugli indirizzi catch-all, perché molti domini aziendali sono catch-all. Un'API che per questi restituisce risky ti costringe a indovinare, o a eliminare acquirenti reali. Confronta cosa restituisce ogni API per gli indirizzi catch-all e quanto costa, usando la tabella sui catch-all qui sopra.

### Pulizia del CRM e importazione dei dati

Ti servono job batch e risultati che puoi ricollegare ai tuoi record. Una callback ti evita il codice di polling. Controlla per quanto tempo vengono conservati i risultati, così il tuo job di sincronizzazione può recuperarli in tempo. Se il tuo CRM è HubSpot o Salesforce, cerca un'integrazione pronta prima di scrivere codice.

### Fornitori di dati e piattaforme SaaS

Ti servono limiti di richiesta alti, batch grandi e un prezzo basso su milioni di controlli. Prima di sviluppare, chiedi per iscritto prezzi a volume e un limite di richieste più alto. Se pensi di rivendere i risultati o di mostrarli nel tuo prodotto, controlla i termini del fornitore. Alcuni, noi compresi, non consentono la rivendita senza un accordo. Per i prezzi a volume e i limiti più alti di Giggal.ai, vedi la [verifica email enterprise](/enterprise).

## Come testare un'API di verifica email prima di sceglierla

Le dichiarazioni di precisione dei fornitori non si possono confrontare, quindi fai il test sui tuoi dati.

1. **Registrati per avere i crediti gratuiti** con due o tre API delle tabelle qui sopra.
2. **Prepara una lista di test da 100 a 200 indirizzi** di cui conosci già la risposta. Prendi indirizzi che sono rimbalzati in campagne passate, indirizzi che hanno risposto e un gruppo di indirizzi su domini aziendali che sai essere catch-all. Usa solo dati che hai il diritto di trattare.
3. **Fai passare la stessa lista da ogni API.** Usa lo stesso tipo di chiamata che userai in produzione, singola o batch.
4. **Conta i risultati.** Per ogni API, conta quanti indirizzi buoni noti sono tornati valid, quanti bounce noti sono tornati invalid e quanti sono tornati unknown, risky o catch-all.
5. **Misura i tempi dei controlli singoli.** Annota la risposta più lenta, non solo la media. Un modulo risente di quelle lente.
6. **Controlla i crediti usati.** Confronta i crediti spesi con il numero di risposte utili. Un'API che costa meno per credito ma restituisce molti risultati non chiari può costare di più per ogni risposta utile.

## Domande frequenti sulle API di verifica email

### Esiste un'API di verifica email gratuita?

La maggior parte delle API di questa guida dà crediti gratuiti per iniziare, di solito da 100 a 1.000. Giggal.ai dà 1.000 crediti gratuiti senza carta. Anche Kickbox, Emailable e Bouncer offrono chiavi di test o una sandbox che non usano crediti. Nessun fornitore di questa guida offre controlli gratuiti illimitati tramite l'API.

### Quanto costa un'API di verifica email?

A 10.000 controlli, le API di questa guida costano da 9,90 $ a 129 $. A 1 milione di controlli costano da 449 $ a 3.199 $, cioè da 0,45 $ a 3,20 $ ogni 1.000. La maggior parte addebita 1 credito per indirizzo. Alcune addebitano un costo extra per i controlli catch-all, e alcune non addebitano i risultati sconosciuti.

### Quanto è veloce un'API di verifica email?

Dipende dal server di posta controllato, non solo dall'API. La documentazione di ZeroBounce dice che un controllo singolo richiede da 1 a 30 secondi. La quick mode di Reoon risponde in meno di mezzo secondo, ma salta il controllo completo della casella. Per i moduli, imposta un timeout e decidi cosa fare quando scade.

### Un'API di verifica email può controllare gli indirizzi catch-all?

La maggior parte delle API rileva i domini catch-all e restituisce uno stato catch-all, accept-all o risky. Meno API controllano la casella stessa e restituiscono valid o invalid. In questa guida, BounceBan lo fa a 1 credito. Giggal.ai lo fa a 1 credito sui controlli singoli, e a 1 credito in più per ogni indirizzo catch-all nei job batch. Clearout lo fa con Deep Verify, a 5 crediti per ogni risposta definita.

### La verifica email garantisce zero bounce?

No. Una casella può essere eliminata dopo il tuo controllo, e alcuni server accettano la posta e la fanno rimbalzare più tardi. La verifica rimuove la maggior parte degli indirizzi non validi prima dell'invio. Ricontrolla le liste prima di ogni invio grande, perché gli indirizzi smettono di funzionare col tempo.

### È sicuro inviare indirizzi email a un'API di verifica?

Stai inviando dati personali a un'altra azienda, quindi controlla la sua informativa sulla privacy, dove tratta i dati e per quanto tempo conserva i risultati. In base al GDPR, chiedi se il fornitore firma un accordo sul trattamento dei dati. Invia solo gli indirizzi che devi controllare, e tieni la tua chiave API sul tuo server, mai nel codice del browser.
