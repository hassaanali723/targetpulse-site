---
title: "Beste E-Mail-Verifizierungs-API 2026: 11 APIs im Vergleich nach Preis, Limits und Catch-all"
seoTitle: "Beste E-Mail-Verifizierungs-API: 11 APIs verglichen"
description: "11 E-Mail-Verifizierungs-APIs nach Anbieterdoku verglichen: Preis pro 1.000 Prüfungen, Rate-Limits, Batch-Größe, Catch-all, Abrechnung unbekannter Ergebnisse."
slug: beste-e-mail-verifizierung-api
date: 2026-12-10
updated: 2026-12-10
keyword: beste e-mail-verifizierungs-api
image: /blog/covers/de/beste-e-mail-verifizierung-api.webp
imageAlt: "Cover zum Vergleich der besten E-Mail-Verifizierungs-API: 11 APIs, 0,45 $ bis 3,20 $ pro 1.000 Prüfungen bei 1 Million, Fakten geprüft im Dezember 2026"
cta: "Testen Sie die E-Mail-Verifizierungs-API von Giggal.ai mit 1.000 kostenlosen Credits"
---

Welche E-Mail-Verifizierungs-API die beste ist, hängt davon ab, was Sie über sie schicken. Ein Anmeldeformular braucht schnelle Einzelprüfungen. Ein Cold-E-Mail-Team braucht Antworten zu Catch-all-Adressen. Ein Datenanbieter braucht hohe Rate-Limits und einen niedrigen Preis bei Millionen von Prüfungen. Keine einzelne API liegt in allen drei Punkten vorn.

Dieser Leitfaden vergleicht 11 E-Mail-Verifizierungs-APIs anhand der Fakten, die Entwickler oder Käufer selbst prüfen können: Preis bei 10.000, 100.000 und 1 Million Prüfungen, Rate-Limits, Batch-Größe, wie Bulk-Ergebnisse zurückkommen, SDKs, Umgang mit Catch-all-Adressen und ob unbekannte Ergebnisse einen Credit kosten. Jede Angabe stammt aus der eigenen API-Dokumentation und der Preisseite des jeweiligen Anbieters, gelesen am 9. und 10. Dezember 2026.

Zwei Dinge sollten Sie vorher wissen. Erstens entwickelt Giggal.ai eine dieser APIs, deshalb führen wir sie ebenfalls auf. Wir nennen ihre Schwächen so klar wie ihre Stärken. Zweitens haben wir keinen Genauigkeitstest durchgeführt, und wir geben die Genauigkeitsangaben der Anbieter nicht wieder. Jeder Anbieter misst Genauigkeit auf seine eigene Weise, daher lassen sich diese Zahlen nicht vergleichen. Der letzte Abschnitt erklärt, wie Sie die Genauigkeit selbst mit Ihren eigenen Daten testen.

## Die beste E-Mail-Verifizierungs-API für jeden Bedarf

Diese Empfehlungen ergeben sich direkt aus den Tabellen unten. Jede nennt die Angabe, auf der sie beruht.

- **Niedrigster Preis bei 10.000 und 100.000 Prüfungen:** Giggal.ai, mit 9,90 $ und 76 $. Danach folgt Reoon mit 11,90 $ und 116,40 $.
- **Niedrigster Preis bei 1 Million Prüfungen:** MillionVerifier, mit 449 $. DeBounce kostet 750 $ und Giggal.ai 680 $.
- **Höchstes veröffentlichtes Rate-Limit:** ZeroBounce, mit 80.000 Anfragen alle 10 Sekunden auf seinem Endpunkt validate.
- **Die meisten offiziellen SDKs:** ZeroBounce, mit Bibliotheken für 13 Sprachen und Plattformen.
- **Größter einzelner Batch:** Kickbox, mit bis zu 1 Million Adressen pro Batch-Anfrage.
- **Valid oder invalid bei Catch-all-Adressen:** Giggal.ai und BounceBan. BounceBan berechnet 1 Credit. Giggal.ai berechnet bei Einzelprüfungen 1 Credit und in Batch-Jobs 1 weiteren Credit pro Catch-all-Adresse. Die meisten anderen APIs liefern stattdessen einen Status catch-all oder risky.
- **Bulk-Ergebnisse per Callback an Ihren Server:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer und BounceBan. Bei den anderen fragen Sie die Ergebnisse per Polling ab.

## Was eine E-Mail-Verifizierungs-API macht

Eine E-Mail-Verifizierungs-API prüft, ob eine E-Mail-Adresse E-Mails empfangen kann. Ihr Code sendet eine Adresse, und die API liefert einen Status wie valid, invalid oder unknown, dazu Kennzeichnungen, die die Adresse beschreiben.

Die Prüfung läuft in Schritten ab. Zuerst prüft die API die Syntax. Dann fragt sie die MX-Einträge der Domain ab, um deren Mailserver zu finden. Danach verbindet sie sich mit diesem Server und fragt, ob das Postfach existiert. Sie beendet die Verbindung, bevor eine E-Mail gesendet wird, die Person erhält also nie etwas.

Die meisten APIs lassen sich auf zwei Arten aufrufen:

- **Einzelprüfungen (in Echtzeit).** Sie senden eine Adresse und erhalten das Ergebnis in derselben Antwort. Das passt zu Anmeldeformularen, Formularen zur Lead-Erfassung und CRM-Importen mit wenigen Datensätzen.
- **Bulk- oder Batch-Jobs.** Sie senden eine Liste in einer Anfrage. Die API verarbeitet sie im Hintergrund, und Sie holen die Ergebnisse später ab. Das passt zur Listenbereinigung und zu großen Importen.

## E-Mail-Verifizierungs-API vs. E-Mail-Validierungs-API

Viele verwenden beide Namen für dieselbe Sache. Auch Anbieter vermischen sie. ZeroBounce nennt sein Produkt eine "email validation API", während Kickbox dieselbe Art von Produkt eine "verification API" nennt.

Wenn man einen Unterschied macht, dann diesen. Validierung meint oft Prüfungen, die keinen Mailserver brauchen, etwa Prüfungen von Syntax, Domain und Wegwerf-Domains. Sie sind schnell und passen daher zu Formularen. Verifizierung meint die vollständige Prüfung, einschließlich der Verbindung zum Mailserver, um zu bestätigen, dass das Postfach existiert. Jede API in diesem Leitfaden führt die vollständige Prüfung durch. Wenn Sie vor allem Adressen prüfen wollen, während Nutzer sie eingeben, sehen Sie sich für Prüfungen in Formularen unsere [E-Mail-Validierungs-API](/email-validation-api) an.

## So wählen Sie eine E-Mail-Verifizierungs-API: 9 Punkte zum Vergleich

### 1. Die Ergebnis-Status

Jede API liefert einen Hauptstatus. Die Namen unterscheiden sich. Kickbox, Emailable, Bouncer und BounceBan nutzen deliverable, undeliverable, risky und unknown. ZeroBounce nutzt valid, invalid, catch-all, unknown, spamtrap, abuse und do_not_mail. NeverBounce nutzt valid, invalid, disposable, catchall und unknown.

Lesen Sie die Dokumentation zu jedem Status, bevor Sie Code schreiben. Ihr Code braucht für jeden Status eine Regel: senden, entfernen oder später erneut prüfen.

### 2. Wie die API Catch-all-Adressen behandelt

Eine Catch-all-Domain nimmt E-Mails für jede Adresse an, ob echt oder nicht. Deshalb kann eine normale Prüfung ein echtes Postfach nicht von einem Tippfehler unterscheiden. Die meisten APIs liefern für diese Adressen einen Status wie catch-all, accept-all oder risky und überlassen Ihnen die Entscheidung.

Das zählt vor allem bei B2B-Listen. Viele Firmendomains laufen als Catch-all, daher kann ein großer Teil einer Vertriebsliste ohne klare Antwort zurückkommen. Manche APIs gehen weiter, prüfen, ob das Postfach existiert, und liefern dann valid oder invalid. Prüfen Sie zwei Dinge in der Dokumentation: Liefert die API für Catch-all-Adressen eine eindeutige Antwort, und kostet das extra? Unser Leitfaden dazu, [was eine Catch-all-E-Mail-Adresse ist](/blog/what-is-a-catch-all-email-address), erklärt die Funktionsweise.

### 3. Ob unbekannte Ergebnisse einen Credit kosten

Ein unbekanntes Ergebnis bedeutet, dass der Mailserver keine klare Antwort gegeben hat. Die meisten APIs in diesem Leitfaden berechnen dafür nichts oder erstatten den Credit. Einige machen keine Angabe. Wenn Ihre Liste viele unbekannte Ergebnisse hat, ändert das Ihre echten Kosten pro brauchbarer Antwort.

### 4. Der Preis bei Ihrem Volumen

Die Preise pro 1.000 Prüfungen sinken, je mehr Sie kaufen, und sie sinken bei jedem Anbieter unterschiedlich schnell. Der Abstand ist groß. Bei 1 Million Prüfungen reichen die APIs in diesem Leitfaden von 449 $ bis 3.199 $. Vergleichen Sie den Preis bei dem Volumen, das Sie wirklich nutzen werden, nicht den Einstiegspreis.

### 5. Rate-Limits

Rate-Limits begrenzen, wie viele Anfragen Sie in einem Zeitfenster senden können. Ein Anmeldeformular braucht nur wenige Anfragen pro Sekunde. Eine Plattform, die täglich Millionen von Datensätzen prüft, braucht weit mehr. Prüfen Sie das Limit für Einzelprüfungen und für Batch-Jobs getrennt, denn viele APIs legen sie getrennt fest. Fragen Sie, ob der Anbieter die Limits für Konten mit hohem Volumen erhöht.

### 6. Batch-Größe und wie Ergebnisse zurückkommen

Die veröffentlichten Batch-Größen in diesem Leitfaden reichen von 50.000 bis 1 Million Adressen pro Anfrage, und die Datei-API von ZeroBounce nennt kein Limit. Ergebnisse kommen auf eine von zwei Arten zurück. Bei einem Callback (auch Webhook genannt) sendet die API die Ergebnisse an eine URL auf Ihrem Server, wenn der Job fertig ist. Beim Polling fragt Ihr Code die API alle paar Sekunden nach dem Job-Status, bis er abgeschlossen ist. Für Callbacks brauchen Sie weniger Code. Für Polling brauchen Sie auf Ihrer Seite keine öffentliche URL.

### 7. SDKs und Authentifizierung

Ein offizielles SDK erspart Ihnen eigenen HTTP-Code. ZeroBounce nennt 13. Mehrere APIs nennen keines, und Sie rufen sie als einfache REST-Endpunkte auf. Das ist nicht schwer, aber prüfen Sie, wie der API-Key übertragen wird. Manche APIs erwarten ihn im Query-String der URL. Keys in URLs können in Server-Logs landen, daher ist ein Header sicherer.

### 8. Kostenlose Credits und ein Testmodus

Die meisten Anbieter geben 100 bis 1.000 kostenlose Credits. Manche bieten zusätzlich eine Sandbox oder einen Test-Key, der keine Credits verbraucht. Mit einem Test-Key können Sie Ihre Integration bauen und testen, ohne für jeden Durchlauf zu zahlen.

### 9. Ob Credits verfallen

Die meisten Anbieter in diesem Leitfaden geben an, dass ihre Pay-as-you-go-Credits nie verfallen. Credits von NeverBounce verfallen 12 Monate nach dem Kauf. Das zählt, wenn Sie ein großes Paket kaufen, um einen niedrigeren Preis pro 1.000 zu bekommen.

## Preise der E-Mail-Verifizierungs-APIs im Vergleich

Reguläre Pay-as-you-go-Preise von der Preisseite jedes Anbieters, gelesen am 9. und 10. Dezember 2026. Es handelt sich um einmalige Credit-Pakete, nicht um Monatsabos. Zeitlich begrenzte Aktionspreise sind nicht enthalten.

| API | 10.000 Prüfungen | 100.000 Prüfungen | 1.000.000 Prüfungen | Pro 1.000 bei 1 Mio. | Kleinster Kauf |
|---|---|---|---|---|---|
| Giggal.ai | 9,90 $ | 76 $ | 680 $ | 0,68 $ | 3.000 Credits für 5 $ |
| MillionVerifier | 39 $ | 149 $ | 449 $ | 0,45 $ | 10.000 Credits für 39 $ |
| DeBounce | 25 $ | 135 $ | 750 $ | 0,75 $ | 5.000 Credits für 15 $ |
| Reoon | 11,90 $ | 116,40 $ | 972 $ | 0,97 $ | 10.000 Credits für 11,90 $ |
| Clearout | 65 $ | 400 $ | 1.400 $ | 1,40 $ | 5.000 Credits für 40 $ |
| BounceBan | etwa 40 $ | etwa 300 $ | etwa 1.700 $ | etwa 1,70 $ | 10.000 Credits |
| Bouncer | 60 $ | 400 $ | 2.000 $ | 2,00 $ | 1.000 Credits für 8 $ |
| Emailable | 60 $ | 420 $ | 2.100 $ | 2,10 $ | 5.000 Credits |
| NeverBounce | 50 $ | 400 $ | 2.500 $ | 2,50 $ | 1.000 Credits für 8 $ |
| Kickbox | 70 $ | 500 $ | 2.999 $ | 3,00 $ | 500 Credits für 5 $ |
| ZeroBounce | 129 $ | 649 $ | 3.199 $ | 3,20 $ | 2.000 Credits für 39 $ |

BounceBan veröffentlicht auf einem Schieberegler einen Preis pro Credit für jedes Volumen, daher sind die Summen oben unsere eigene Berechnung aus diesen Sätzen. Clearout zeigt seine Preise mit dem Zusatz "onwards" (ab) an. Wo die Dokumentation es angibt, kostet eine normale API-Prüfung 1 Credit, genauso viel wie in der Web-App des Anbieters.

## Catch-all-Behandlung und Abrechnung unbekannter Ergebnisse im Vergleich

Diese Tabelle zeigt, was jede API für eine Catch-all-Adresse liefert und ob Sie für unbekannte Ergebnisse zahlen, so wie es die Dokumentation und die Preisseite jedes Anbieters angeben.

| API | Was die API für eine Catch-all-Adresse liefert | Unbekannte Ergebnisse |
|---|---|---|
| Giggal.ai | Valid oder invalid, mit einem Catch-all-Score von 0 bis 100. Bei Einzelprüfungen im Preis von 1 Credit enthalten. Batch-Jobs prüfen Catch-all-Adressen in einem zweiten Job zu je 1 Credit. | Erstattet |
| BounceBan | Prüft Catch-all- und Gateway-geschützte Adressen standardmäßig zu 1 Credit. Sie können das abschalten, dann liefern diese Adressen unknown zu 0 Credits. | Bei Bulk erstattet; Einzelprüfungen kosten 1 Credit |
| ZeroBounce | Den Status catch-all. Eine separate Option Verify+ führt bei Bulk-Dateien eine zweite Phase für Catch-all-Zeilen aus; ihr Preis steht nicht in der Dokumentation. | Nicht berechnet |
| Clearout | Den Status catch-all. Die Funktion Deep Verify kann ein Ja oder Nein für "safe to send" liefern, zu 5 Credits für ein Ja oder Nein und 1 Credit für risky. | Nicht berechnet |
| MillionVerifier | Das Ergebnis catch_all. Laut seiner Homepage ist die Catch-all-Verifizierung ohne Aufpreis enthalten. | Erstattet |
| Kickbox | Risky, mit dem Flag accept_all | Nicht berechnet |
| Emailable | Risky, mit dem Feld accept_all. Die Accept-all-Prüfung ist standardmäßig ausgeschaltet. | Erstattet, wenn die Liste fertig ist |
| Bouncer | Risky, mit dem Feld acceptAll | Nicht berechnet |
| NeverBounce | Den Status catchall | Keine Angabe |
| Reoon | Den Status catch_all, mit 1 Credit berechnet | Erstattet |
| DeBounce | Eine Option gsuite erkennt Accept-all auf Google-Workspace-Domains. Seine Preisseite nennt die Catch-all-Validierung mit 10 Credits pro Adresse. | Keine Angabe |

## Rate-Limits, Batch-Jobs und SDKs im Vergleich

| API | Veröffentlichtes Rate-Limit | Batch-Größe | Bulk-Ergebnisse | Offizielle SDKs |
|---|---|---|---|---|
| ZeroBounce | 80.000 Anfragen pro 10 Sekunden auf validate | Kein angegebenes Limit für die Datei-API | Callback oder Polling | 13, darunter Python, JavaScript, Java, PHP, Go, C# und Ruby |
| Kickbox | 8.000 Anfragen pro Minute und 25 parallele Anfragen pro IP | Bis zu 1 Million Adressen | Callback oder Polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 pro Sekunde auf verify, 5 pro Sekunde auf batch | 50.000 Adressen | Callback oder Polling | Ruby, Node.js, Python und ein CLI |
| Bouncer | 1.000 pro Minute bei Echtzeitprüfungen | 100.000 Adressen | Callback oder Polling | Java |
| BounceBan | 25 pro Sekunde bei Einzelprüfungen, 3 pro Sekunde bei Bulk | Etwa 500.000 empfohlen; CSV bis 25 MB | Webhooks oder Polling | Keine |
| NeverBounce | 10 Jobs gleichzeitig und 50 Durchläufe pro Tag; Limit pro Sekunde nicht angegeben | 25 MB pro Anfrage | Callback oder Polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | 45 bis 190 Anfragen pro Minute, je nach Paketgröße | Keine Angabe | Polling | Node.js |
| DeBounce | 5 Aufrufe gleichzeitig | 200.000 Adressen, jeweils nur ein Bulk-Job | Polling | Keine angegeben |
| Reoon | 5 Threads gleichzeitig bei Einzelprüfungen | 50.000 Adressen, jeweils nur ein Task | Polling | Keine |
| MillionVerifier | Keine Angabe | Keine Angabe | Polling | Keine |
| Giggal.ai | 300 Anfragen pro 15 Minuten; 30 Batch-Jobs pro 15 Minuten; auf Anfrage pro Konto erhöht | 50.000 Adressen | Polling | Keine; ein MCP-Server, Zapier und n8n |

## Die 11 E-Mail-Verifizierungs-APIs im Einzelnen

### Giggal.ai

Giggal.ai ist unser eigenes Produkt. Seine [E-Mail-Verifizierungs-API](/email-verification-api) hat einen Endpunkt für Einzelprüfungen und einen Batch-Endpunkt für bis zu 50.000 Adressen pro Job. Bei Catch-all- und Gateway-geschützten Adressen prüft sie, ob das Postfach existiert, und liefert valid oder invalid mit einem Score statt eines Status risky. Unbekannte Ergebnisse werden erstattet, und Credits verfallen nie. Neue Konten erhalten 1.000 kostenlose Credits ohne Kreditkarte.

Seine Schwächen liegen bei den Rate-Limits und den Entwicklerwerkzeugen. Das Standardlimit von 300 Anfragen alle 15 Minuten ist das niedrigste in diesem Leitfaden. Für Nutzer mit hohem Volumen wird es pro Konto erhöht, aber Sie müssen danach fragen. Es gibt kein offizielles SDK und keinen Batch-Callback, daher fragt Ihr Code die Ergebnisse per Polling ab. Batch-Ergebnisse werden 48 Stunden lang gespeichert.

**Passt gut zu:** B2B-Vertriebs- und Cold-E-Mail-Listen mit vielen Catch-all-Adressen sowie zu Käufern, die einen niedrigen Preis bei 10.000 bis 1 Million Prüfungen wollen.

### ZeroBounce

ZeroBounce hat das höchste veröffentlichte Rate-Limit und die meisten SDKs in diesem Leitfaden. Sein Einzel-Endpunkt akzeptiert ein Timeout von 3 bis 60 Sekunden. Seine Datei-API nennt kein Limit für die Listengröße und kann Ergebnisse an eine Callback-URL senden. Es liefert catch-all als eigenen Status. Eine Option Verify+ prüft Catch-all-Zeilen in Bulk-Dateien in einer zweiten Phase. Für unbekannte Ergebnisse berechnet es nichts. Es ist zudem bei jedem verglichenen Volumen die teuerste API hier.

**Passt gut zu:** Teams, die eine lange Liste an SDKs und sehr hohe Anfragevolumen wollen und dafür bezahlen können.

### NeverBounce

NeverBounce bietet Einzelprüfungen und Bulk-Jobs mit Callback-URL, dazu SDKs für 7 Sprachen. Seine Dokumentation begrenzt Konten auf 10 Jobs gleichzeitig und 50 Durchläufe pro Tag. Catch-all-Adressen kommen mit dem Status catchall zurück. Seine Credits verfallen 12 Monate nach dem Kauf, was in dieser Gruppe ungewöhnlich ist.

**Passt gut zu:** Teams, die in einer seiner SDK-Sprachen arbeiten und Credits innerhalb eines Jahres verbrauchen.

### Kickbox

Kickbox nimmt bis zu 1 Million Adressen in einer Batch-Anfrage an, die meisten in diesem Leitfaden. Sein Einzel-Endpunkt hat ein Standard-Timeout von 6 Sekunden, das Sie auf 30 erhöhen können. Catch-all-Adressen liefert es als risky mit dem Flag accept_all. Unbekannte Ergebnisse verbrauchen keine Credits, und mit Sandbox-Keys testen Sie, ohne Credits auszugeben.

**Passt gut zu:** großen Batch-Jobs und Teams, die eine kostenlose Sandbox zum Testen wollen.

### Emailable

Der Einzel-Endpunkt von Emailable akzeptiert ein Timeout von 2 bis 10 Sekunden. Ist die Prüfung nicht rechtzeitig fertig, liefert er einen Statuscode, der Ihnen einen erneuten Versuch anzeigt, damit Ihr Formular nicht hängen bleibt. Batch-Jobs fassen 50.000 Adressen, und größere Batches gibt es für Enterprise-Konten. Die Accept-all-Prüfung ist standardmäßig ausgeschaltet, weil sie die Antworten verlangsamt. Test-Keys verbrauchen keine Credits, und Credits verfallen nie.

**Passt gut zu:** Anmeldeformularen, bei denen eine schnelle, vorhersehbare Antwortzeit am meisten zählt.

### MillionVerifier

MillionVerifier ist bei 1 Million Prüfungen die günstigste API in diesem Leitfaden, mit 449 $. Sein Einzel-Endpunkt akzeptiert ein Timeout von 2 bis 60 Sekunden. Bulk-Prüfungen laufen über den Upload einer CSV-Datei, und Sie fragen den Bericht per Polling ab. Catch-all-Adressen liefert es als catch_all. Es nennt keine SDKs und kein veröffentlichtes Rate-Limit.

**Passt gut zu:** Listenbereinigung mit hohem Volumen, bei der der Preis pro 1.000 mehr zählt als die Entwicklerwerkzeuge.

### Bouncer

Bouncer nimmt Batches mit bis zu 100.000 Adressen an und kann Ergebnisse an eine Callback-URL senden. Es empfiehlt Batches mit 1.000 bis 10.000 Adressen. Catch-all-Adressen liefert es als risky mit dem Feld acceptAll. Für unbekannte Ergebnisse berechnet es nichts, und in einer Sandbox können Sie kostenlos testen. Es nennt ein Java-SDK.

**Passt gut zu:** mittelgroßen Batch-Aufgaben mit Callbacks.

### Clearout

Das Rate-Limit von Clearout steigt mit der Größe des gekauften Pakets, von 45 Anfragen pro Minute bei einem Paket mit 10.000 bis 190 bei einem Paket mit 1 Million. Seine Funktion Deep Verify kann für Catch-all-Adressen ein Ja oder Nein für "safe to send" liefern, zu 5 Credits für eine eindeutige Antwort. Das Listenlimit für Deep Verify liegt standardmäßig bei 1.000 Adressen. Es nennt ein Node.js-SDK.

**Passt gut zu:** Teams, die eindeutige Antworten für eine kleinere Menge an Catch-all-Adressen brauchen und dafür höhere Kosten pro Prüfung akzeptieren.

### Reoon

Reoon hat den zweitniedrigsten Preis bei 10.000 und 100.000 Prüfungen. Es hat zwei Modi für Einzelprüfungen. Der Quick mode (Schnellmodus) antwortet in weniger als einer halben Sekunde. Der Power mode führt die vollständige Prüfung durch und kann einige Sekunden bis über eine Minute dauern. Batch-Tasks fassen 50.000 Adressen und laufen nacheinander. Catch-all-Adressen kommen als catch_all zurück und kosten 1 Credit. Für die Live-API ist zuerst eine Prüfung des Kontos nötig.

**Passt gut zu:** kleinen Budgets und Formularen, die nur den schnellen Quick mode brauchen.

### DeBounce

DeBounce nimmt Listen mit bis zu 200.000 Adressen an, führt aber pro Konto jeweils nur einen Bulk-Job aus. Einzelprüfungen erlauben 5 Aufrufe gleichzeitig. Die Catch-all-Validierung steht auf seiner Preisseite mit 10 Credits pro Adresse. Seine Dokumentation sagt nicht, wie unbekannte Ergebnisse abgerechnet werden.

**Passt gut zu:** günstigen Prüfungen von Listen, die keine Antworten zu Catch-all-Adressen brauchen.

### BounceBan

BounceBan prüft Catch-all- und Gateway-geschützte Adressen standardmäßig zum normalen Preis von 1 Credit. Mit einem Parameter können Sie das abschalten, dann liefern diese Adressen kostenlos unknown. Sein normaler Einzel-Endpunkt wartet 15 Sekunden und wechselt dann zu einem asynchronen Ergebnis. Es sendet Ergebnisse per Webhook oder lässt Sie per Polling abfragen. Es hat keine SDKs, und Test-Credits gibt es auf Anfrage per E-Mail.

**Passt gut zu:** B2B-Listen mit vielen Catch-all-Adressen, für Teams, die keine SDKs brauchen.

## Welche E-Mail-Verifizierungs-API zu Ihrem Anwendungsfall passt

### Anmelde- und Lead-Formulare

Sie brauchen einen schnellen Einzel-Endpunkt mit einem Timeout, das Sie selbst festlegen. Ein Formular sollte nie 30 Sekunden warten. Kickbox (Standard 6 Sekunden) und Emailable (2 bis 10 Sekunden, mit Code für einen erneuten Versuch) dokumentieren das klar. Prüfen Sie außerdem, ob es Kennzeichnungen für Wegwerf- und Rollen-Adressen gibt, damit Sie Wegwerfadressen blockieren können.

### Cold-E-Mail- und B2B-Vertriebslisten

Sie brauchen Antworten zu Catch-all-Adressen, weil viele Firmendomains Catch-all sind. Eine API, die für sie risky liefert, lässt Sie raten oder echte Käufer löschen. Vergleichen Sie mit der Catch-all-Tabelle oben, was jede API für Catch-all-Adressen liefert und was das kostet.

### CRM-Bereinigung und Datenimporte

Sie brauchen Batch-Jobs und Ergebnisse, die Sie Ihren Datensätzen wieder zuordnen können. Ein Callback erspart Ihnen Polling-Code. Prüfen Sie, wie lange Ergebnisse gespeichert werden, damit Ihr Sync-Job sie rechtzeitig abholen kann. Wenn Ihr CRM HubSpot oder Salesforce ist, prüfen Sie vor dem Programmieren, ob es eine fertige Integration gibt.

### Datenanbieter und SaaS-Plattformen

Sie brauchen hohe Rate-Limits, große Batches und einen niedrigen Preis bei Millionen von Prüfungen. Fragen Sie schriftlich nach Mengenpreisen und einem höheren Rate-Limit, bevor Sie mit der Entwicklung beginnen. Wenn Sie Ergebnisse weiterverkaufen oder in Ihrem Produkt anzeigen wollen, prüfen Sie die Bedingungen des Anbieters. Manche, auch wir, erlauben den Weiterverkauf nicht ohne Vereinbarung. Mengenpreise und höhere Limits für Giggal.ai finden Sie auf der Seite zur [Enterprise-E-Mail-Verifizierung](/enterprise).

## So testen Sie eine E-Mail-Verifizierungs-API, bevor Sie sich festlegen

Genauigkeitsangaben der Anbieter lassen sich nicht vergleichen, also testen Sie mit Ihren eigenen Daten.

1. **Holen Sie sich kostenlose Credits** bei zwei oder drei APIs aus den Tabellen oben.
2. **Erstellen Sie eine Testliste mit 100 bis 200 Adressen**, deren Ergebnis Sie bereits kennen. Nehmen Sie Adressen, die in früheren Kampagnen gebounct sind, Adressen, die geantwortet haben, und eine Gruppe von Adressen auf Firmendomains, von denen Sie wissen, dass sie Catch-all sind. Nutzen Sie nur Daten, die Sie verarbeiten dürfen.
3. **Lassen Sie dieselbe Liste durch jede API laufen.** Nutzen Sie dieselbe Art von Aufruf wie später im Produktivbetrieb, einzeln oder als Batch.
4. **Zählen Sie die Ergebnisse.** Zählen Sie für jede API, wie viele bekannt gute Adressen als valid zurückkamen, wie viele bekannte Bounces als invalid und wie viele als unknown, risky oder catch-all.
5. **Messen Sie die Zeit der Einzelprüfungen.** Notieren Sie die langsamste Antwort, nicht nur den Durchschnitt. Ein Formular spürt die langsamen Antworten.
6. **Prüfen Sie die verbrauchten Credits.** Vergleichen Sie die ausgegebenen Credits mit der Zahl brauchbarer Antworten. Eine API, die pro Credit günstiger ist, aber viele unklare Ergebnisse liefert, kann pro brauchbarer Antwort mehr kosten.

## Häufige Fragen zu E-Mail-Verifizierungs-APIs

### Gibt es eine kostenlose E-Mail-Verifizierungs-API?

Die meisten APIs in diesem Leitfaden geben zum Start kostenlose Credits, meist 100 bis 1.000. Giggal.ai gibt 1.000 kostenlose Credits ohne Kreditkarte. Kickbox, Emailable und Bouncer bieten außerdem Test-Keys oder eine Sandbox, die keine Credits verbrauchen. Kein Anbieter hier bietet unbegrenzt kostenlose Prüfungen über die API.

### Was kostet eine E-Mail-Verifizierungs-API?

Bei 10.000 Prüfungen kosten die APIs in diesem Leitfaden 9,90 $ bis 129 $. Bei 1 Million Prüfungen kosten sie 449 $ bis 3.199 $, also 0,45 $ bis 3,20 $ pro 1.000. Die meisten berechnen 1 Credit pro Adresse. Manche berechnen für Catch-all-Prüfungen extra, und manche berechnen nichts für unbekannte Ergebnisse.

### Wie schnell ist eine E-Mail-Verifizierungs-API?

Das hängt vom geprüften Mailserver ab, nicht nur von der API. Laut der Dokumentation von ZeroBounce dauert eine Einzelprüfung 1 bis 30 Sekunden. Der Quick mode von Reoon antwortet in weniger als einer halben Sekunde, lässt aber die vollständige Prüfung des Postfachs aus. Legen Sie für Formulare ein Timeout fest und entscheiden Sie, was passiert, wenn es abläuft.

### Kann eine E-Mail-Verifizierungs-API Catch-all-Adressen prüfen?

Die meisten APIs erkennen Catch-all-Domains und liefern einen Status catch-all, accept-all oder risky. Weniger APIs prüfen das Postfach selbst und liefern valid oder invalid. In diesem Leitfaden tut BounceBan das zu 1 Credit. Giggal.ai tut es bei Einzelprüfungen zu 1 Credit und in Batch-Jobs zu 1 weiteren Credit pro Catch-all-Adresse. Clearout tut es mit Deep Verify, zu 5 Credits pro eindeutiger Antwort.

### Garantiert E-Mail-Verifizierung null Bounces?

Nein. Ein Postfach kann nach Ihrer Prüfung gelöscht werden, und manche Server nehmen E-Mails an und lassen sie später bouncen. Die Verifizierung entfernt die meisten schlechten Adressen vor dem Versand. Prüfen Sie Listen vor jedem großen Versand erneut, denn Adressen werden mit der Zeit ungültig.

### Ist es sicher, E-Mail-Adressen an eine Verifizierungs-API zu senden?

Sie senden personenbezogene Daten an ein anderes Unternehmen. Prüfen Sie daher dessen Datenschutzerklärung, wo es die Daten verarbeitet und wie lange es Ergebnisse speichert. Fragen Sie mit Blick auf die DSGVO, ob der Anbieter einen Auftragsverarbeitungsvertrag unterschreibt. Senden Sie nur die Adressen, die Sie prüfen müssen, und halten Sie Ihren API-Key auf Ihrem Server, niemals in Browser-Code.
