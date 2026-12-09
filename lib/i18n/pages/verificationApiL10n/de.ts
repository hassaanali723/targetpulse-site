import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// German additions to the email verification API page (December 2026 update).
// Merged over the de block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the de block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'E-Mail-Verifizierungs-API für Plattformen und Datenanbieter',
  platformsIntro:
    'Manche Teams senden Millionen Adressen über die API: B2B-Datenanbieter, Lead-Datenbanken, SaaS-Plattformen und Agenturen, die Listen für Kunden verifizieren. Das bietet die API zur E-Mail-Prüfung bei diesem Volumen.',
  platformsCards: [
    {
      title: 'Batch-Jobs in großen Mengen',
      body: 'Ein Batch-Job enthält bis zu 50.000 Adressen. Ein Standard-API-Key kann alle 15 Minuten 30 Batch-Jobs anlegen. Das sind bis zu 1,5 Millionen Adressen pro Zeitfenster.',
    },
    {
      title: 'Höhere Rate Limits auf Anfrage',
      body: 'Das allgemeine Limit liegt bei 300 Anfragen alle 15 Minuten pro Konto. Bei Konten mit hohem Volumen erhöhen wir dieses Limit für Ihr Konto. Ihr Code ändert sich nicht.',
    },
    {
      title: 'Daten vor dem Verkauf verifizieren',
      body: 'Datenanbieter können Datensätze vor jeder Lieferung oder Aktualisierung verifizieren. Catch-all- und Gateway-Kontakte erhalten gültig oder ungültig. So erhalten Käufer nicht viele riskante Zeilen.',
    },
    {
      title: 'Verifizierung in Ihrem Produkt',
      body: 'SaaS-Plattformen können die API zur E-Mail-Prüfung aus ihrem Backend aufrufen, wenn Nutzer Kontakte importieren oder sich anmelden. Jedes Ergebnis kommt als JSON mit einem Status, einem Score und Kennzeichnungen zurück.',
    },
    {
      title: 'Mengenpreise',
      body: 'Ein Paket mit 1.000.000 Credits kostet 680 $. Im Jahresabo kostet dasselbe monatliche Volumen 408 $ pro Monat. Über 1 Million Credits pro Monat nennen wir Ihnen einen individuellen Preis.',
    },
    {
      title: 'Weiterverkauf und White Label nach Vereinbarung',
      body: 'Unsere Nutzungsbedingungen erlauben den Weiterverkauf der Verifizierung nicht ohne Erlaubnis. Wenn Sie sie weiterverkaufen oder unter Ihrer eigenen Marke anbieten möchten, kontaktieren Sie uns zuerst, und wir vereinbaren die Bedingungen.',
    },
  ],
  platformsNote: 'Mengenpreise, höhere Limits und einen dedizierten IP-Pool für die Verifizierung finden Sie auf der Seite zur [Enterprise-E-Mail-Verifizierung](/enterprise).',

  faqs: [
    {
      q: 'Gibt es eine kostenlose E-Mail-Verifizierungs-API?',
      a: 'Ja. Jedes neue Konto erhält bei der Registrierung sofort 1.000 kostenlose Credits, ohne Kreditkarte. Sie können in Ihrem Entwickler-Dashboard einen API-Key erstellen und sofort Prüfanfragen senden. Die kostenlosen Credits verfallen nie und geben vollen Zugriff auf alle Endpunkte, auch auf die vollständige Postfach-Prüfung und die gründliche Catch-all-Prüfung.',
    },
    {
      q: 'Wie prüft die API eine Adresse, ohne eine E-Mail zu senden?',
      a: 'Die API prüft, ob das Postfach existiert. Sie führt DNS- und MX-Abfragen aus, verbindet sich mit dem Ziel-Mailserver und prüft, ob genau dieses Postfach existiert und E-Mails empfangen kann. Die Verbindung wird sauber beendet, bevor eine Nachricht übertragen wird. Der Empfänger erhält also nie eine E-Mail.',
    },
    {
      q: 'Wie werden Catch-all-Adressen behandelt?',
      a: 'Auf Catch-all-Domains meldet ein normaler Mailserver jede Adresse als annehmbar. Deshalb liefern übliche Tools "riskant" oder "unbekannt". Giggal prüft, ob das Postfach existiert, und liefert gültig oder ungültig mit einem catch_all_score von 0 bis 100. So verwerfen Sie keine echten Leads.',
    },
    {
      q: 'Was bedeutet "unbekannt", und muss ich dafür zahlen?',
      a: 'Der Status "unbekannt" entsteht, wenn der Ziel-Mailserver innerhalb unseres Zeitlimits keine eindeutige Antwort gibt, meist wegen aggressiven Greylistings oder eines vorübergehenden Serverausfalls. Für unklare Antworten zahlen Sie nie: Credits für jede Prüfung mit dem Status unbekannt werden automatisch Ihrem Kontoguthaben gutgeschrieben.',
    },
    {
      q: 'Wie viele E-Mails kann ich pro Anfrage prüfen?',
      a: 'Einzelanfragen prüfen eine E-Mail pro Aufruf, synchron und mit direkter JSON-Antwort. Für Listen nimmt unser Bulk-Endpunkt bis zu 50.000 E-Mail-Adressen pro Batch-Job an, asynchron. Den Fortschritt verfolgen Sie per Job-Abfrage, und wenn die Verarbeitung fertig ist, rufen Sie die Ergebnisse seitenweise ab.',
    },
    {
      q: 'Kann die E-Mail-Verifizierungs-API Millionen von E-Mails verarbeiten?',
      a: 'Ja. Senden Sie sie als Batch-Jobs mit jeweils bis zu 50.000 Adressen. Ein Standard-API-Key kann alle 15 Minuten 30 Batch-Jobs anlegen. Bei größeren oder regelmäßigen Volumen erhöhen wir das Rate Limit für Ihr Konto und nennen Ihnen Mengenpreise.',
    },
    {
      q: 'Kann ich E-Mails aus Claude, ChatGPT oder Cursor prüfen?',
      a: 'Ja. Giggal.ai betreibt einen offiziellen Remote-MCP-Server (Model Context Protocol) unter https://mcp.giggal.ai/mcp. Claude und ChatGPT verbinden sich per OAuth mit dem gehosteten Server, ohne API-Key. Für lokale Entwicklung in Cursor, VS Code und anderen Clients können Sie den lokalen Server giggal-mcp mit Ihrem API-Key einrichten und Adressen direkt im Editor prüfen.',
    },
    {
      q: 'Was ist der Unterschied zwischen einer E-Mail-Verifizierungs-API und einer E-Mail-Validierungs-API?',
      a: 'Eine E-Mail-Verifizierungs-API prüft, ob ein Postfach wirklich existiert. Sie spricht direkt mit den Ziel-Mailservern, prüft DNS-Einträge und klärt Catch-all-Adressen in Vertriebslisten und Kundendatenbanken. Eine E-Mail-Validierungs-API konzentriert sich auf Echtzeit-Prüfungen in Anmeldeformularen: Sie prüft das Format, erkennt Wegwerf-Domains und blockiert gefälschte Konten beim Absenden. Wenn Sie Formulare schützen möchten, nutzen Sie unsere E-Mail-Validierungs-API.',
    },
    {
      q: 'Worauf sollte ich bei einer E-Mail-Verifizierungs-API achten?',
      a: 'Achten Sie auf drei Punkte: eine echte Catch-all-Prüfung, damit Sie nicht bis zu 30 % Ihrer B2B-Kontakte an die Kategorie "riskant" verlieren; klare Abrechnungsregeln, die unbekannte Ergebnisse automatisch erstatten; und einen klaren Preis pro Prüfung, ohne versteckte laufende Gebühren und ohne Mindestbeträge pro Monat.',
    },
  ],
}
