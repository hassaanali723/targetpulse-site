import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// German additions to the email list cleaning page (December 2026 update).
// Merged over the de block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the de block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Verifizierungsdienst für große E-Mail-Listen',
  largeParas: [
    'Jede hochgeladene Datei kann bis zu 50.000 Adressen enthalten. Ein Standardkonto kann 2 Dateien gleichzeitig in die Warteschlange stellen. Eine Liste mit 500.000 Kontakten laden Sie also als 10 Dateien hoch. Die Ergebnisse kommen pro Datei zurück, und Sie können jede Datei als CSV, Excel oder JSON herunterladen.',
    'Für Listen, die sich täglich ändern, nutzen Sie die API statt Dateien. Ein Batch-Job enthält bis zu 50.000 Adressen, und ein Standard-API-Key kann alle 15 Minuten 30 Batch-Jobs starten.',
    'Bei hohem Volumen sinkt der Preis pro Adresse. Ein Paket mit 1.000.000 Credits kostet 680 $. Im Jahresabo kostet dasselbe monatliche Volumen 408 $ pro Monat, also etwa 0,41 $ pro 1.000 E-Mails.',
    'Sie bereinigen mehr als 1 Million E-Mails pro Monat oder führen eine Agentur oder ein Datenunternehmen? Unsere Pläne für [Enterprise-E-Mail-Verifizierung](/enterprise) bieten zusätzlich individuelle Mengenpreise, höhere API-Limits, mehr Dateien gleichzeitig und einen dedizierten IP-Pool für die Verifizierung.',
  ],

  chooseTitle: 'So wählen Sie den besten Dienst zur Bereinigung von E-Mail-Listen',
  chooseIntro:
    'Jeder Dienst zur Bereinigung von E-Mail-Listen verspricht hohe Genauigkeit. Diese sieben Punkte zeigen die echten Unterschiede. Testen Sie zwei oder drei Dienste mit derselben Stichprobe Ihrer eigenen Liste, bevor Sie kaufen.',
  chooseCols: ['Was Sie prüfen sollten', 'Warum es wichtig ist', 'Giggal.ai'],
  chooseRows: [
    ['Catch-all-Ergebnisse', 'In B2B-Listen liegen viele Adressen auf Catch-all-Domains. Ein Dienst, der sie als riskant markiert, überlässt Ihnen das Raten.', 'Gültig oder ungültig bei jeder Catch-all-Adresse'],
    ['Ergebnisse bei Secure Email Gateways', 'Proofpoint, Mimecast und ähnliche Gateways verbergen das Postfach. Viele Dienste liefern hier "unbekannt".', 'Gültig oder ungültig, mit 15 erkannten Gateways'],
    ['Preis pro Adresse bei Ihrem Volumen', 'Vergleichen Sie die Kosten für Ihre echte Listengröße, nicht für das kleinste Paket.', 'Von 0,0017 $ bis hinunter zu 0,0007 $ pro Credit'],
    ['Aufpreis für schwierige Adressen', 'Manche Dienste berechnen für Catch-all-Prüfungen mehr Credits.', '1 Credit für jede Adresse'],
    ['Verfall von Credits', 'Wenn Credits verfallen, müssen Sie für die nächste Liste erneut kaufen.', 'Credits verfallen nie'],
    ['Dateigröße und Formate', 'Große Listen brauchen große Dateien oder eine API.', 'CSV oder Excel bis 50.000 pro Datei, dazu eine API'],
    ['Kostenloser Test', 'Sie sollten mit Ihren eigenen Daten testen, bevor Sie zahlen.', '1.000 kostenlose Credits, ohne Karte'],
  ],

  removesRows: [
    {
      result: 'Ungültig',
      meaning: 'Das Postfach oder die Domain existiert nicht. Eine E-Mail an diese Adresse erzeugt einen Hard Bounce.',
      action: 'Entfernen',
    },
    {
      result: 'Wegwerfadresse',
      meaning: 'Ein temporäres Postfach von einem Dienst wie Mailinator oder 10MinuteMail. Es verschwindet bald.',
      action: 'Entfernen',
    },
    {
      result: 'Rollen-Adresse',
      meaning: 'Ein geteiltes Postfach wie info@, vertrieb@ oder support@. Selten ein Entscheider.',
      action: 'Für Akquise entfernen, für Support-Listen behalten',
    },
    {
      result: 'Duplikat',
      meaning: 'Dieselbe Adresse steht mehr als einmal in der Liste.',
      action: 'Eine Kopie behalten',
    },
    {
      result: 'Catch-all, geprüft',
      meaning: 'Die Domain nimmt jede Adresse an. Giggal prüft das Postfach dahinter.',
      action: 'Behalten, wenn gültig, entfernen, wenn ungültig',
    },
    {
      result: 'Freemail',
      meaning: 'Eine private Adresse bei Gmail, Outlook oder Yahoo, keine geschäftliche Adresse.',
      action: 'Für B2C-Listen behalten, für B2B-Akquise überprüfen',
    },
  ],

  faqs: [
    {
      q: 'Was macht ein Dienst zur Bereinigung von E-Mail-Listen?',
      a: 'Er prüft jede Adresse Ihrer Liste und entfernt die Adressen, die bouncen oder Ihrer Zustellbarkeit schaden würden: ungültige Adressen, Wegwerfadressen, Duplikate und Rollen-Adressen. Giggal prüft außerdem Catch-all-Adressen und liefert gültig oder ungültig, statt sie als riskant zu markieren.',
    },
    {
      q: 'Was kostet es, eine E-Mail-Liste zu bereinigen?',
      a: 'Ein Credit pro Adresse, Catch-all-Prüfungen inklusive. 10.000 Adressen kosten 9,90 $, und Ihre ersten 1.000 Credits sind kostenlos. Credits verfallen nie.',
    },
    {
      q: 'Kann ich meine E-Mail-Liste kostenlos bereinigen?',
      a: 'Ja, bis zu 1.000 Adressen. Jedes neue Konto erhält 1.000 kostenlose Credits, ohne Karte, und sie verfallen nie. Danach kosten 10.000 Adressen 9,90 $.',
    },
    {
      q: 'Wie lange dauert das Bereinigen einer E-Mail-Liste?',
      a: 'Die meisten Listen sind in wenigen Minuten fertig.',
    },
    {
      q: 'Erhalten meine Kontakte eine E-Mail?',
      a: 'Nein. Die Prüfungen sprechen mit dem empfangenden Mailserver und hören auf, bevor eine Nachricht gesendet wird. Ihre Kontakte sehen nichts davon.',
    },
    {
      q: 'Was passiert mit Catch-all-Adressen?',
      a: 'Jede wird geprüft und als gültig oder ungültig zurückgegeben, ebenfalls für 1 Credit. Sie behalten die echten Kontakte und entfernen die toten.',
    },
    {
      q: 'Welche Dateien kann ich hochladen?',
      a: 'CSV oder Excel, bis zu 50.000 Adressen pro Datei. Die bereinigte Liste laden Sie als CSV herunter.',
    },
    {
      q: 'Ist Email Scrubbing dasselbe wie das Bereinigen einer E-Mail-Liste?',
      a: 'Ja. Email Scrubbing, Listenbereinigung und E-Mail-Hygiene beschreiben dieselbe Aufgabe: Adressen entfernen, die Ihre E-Mails nicht empfangen werden.',
    },
    {
      q: 'Können Sie eine Liste mit 1 Million E-Mails bereinigen?',
      a: 'Ja. Laden Sie sie als Dateien mit bis zu 50.000 Adressen hoch, oder senden Sie sie über die API in Batch-Jobs derselben Größe. Für mehr als 1 Million E-Mails pro Monat finden Sie in unseren Enterprise-Plänen Mengenpreise und höhere Limits.',
    },
    {
      q: 'Was ist der beste Dienst zur Bereinigung von E-Mail-Listen?',
      a: 'Der beste Dienst ist der, der bei Ihrer eigenen Liste klare Ergebnisse liefert, zu einem Preis, der zu Ihrem Volumen passt. Prüfen Sie, wie er mit Catch-all- und Gateway-Adressen umgeht, ob Credits verfallen und was er bei Ihrer Listengröße kostet. Testen Sie dann zwei oder drei Dienste mit derselben Stichprobe.',
    },
  ],
}
