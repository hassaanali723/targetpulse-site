import type { CrmCleaningStrings } from './types'

// German. Translated from en.ts, which is the binding source.
export const de: CrmCleaningStrings = {
  metaTitle: 'CRM-Datenbereinigung: Leitfaden zur CRM-Datenpflege | Giggal.ai',
  description:
    'CRM-Datenbereinigung in 7 Schritten: Datenfehler finden, jede E-Mail prüfen, Catch-all-Kontakte behalten, CRM-Pflege planen. Für HubSpot, Salesforce oder CSV.',
  ogTitle: 'CRM-Datenbereinigung: Leitfaden zur CRM-Datenpflege',
  ogAlt: 'Giggal.ai CRM-Datenbereinigung und CRM-Datenpflege',
  crumb: 'CRM-Datenbereinigung',

  softwareName: 'Giggal.ai CRM-Datenbereinigung',
  softwareSubCategory: 'CRM-Datenbereinigung und E-Mail-Verifizierung',
  softwareDescription:
    'Verifizieren Sie jede E-Mail-Adresse in Ihrem CRM. Bereinigen Sie HubSpot-Kontakte direkt, oder Salesforce und andere CRMs über CSV, Zapier oder n8n. Catch-all-Adressen erhalten das Ergebnis gültig oder ungültig.',
  softwareFeatures: [
    'Direkte HubSpot-Integration, die die Ergebnisse in fünf Kontakteigenschaften schreibt',
    'CSV- und Excel-Upload für Exporte aus Salesforce, Pipedrive und anderen CRMs',
    'Ergebnis gültig oder ungültig bei Catch-all- und SEG-geschützten Adressen',
    'Kennzeichnungen für Wegwerfadressen, Rollen-Adressen und Freemail-Adressen',
    'Zapier, n8n und REST-API für Prüfungen neuer Datensätze',
    '1.000 kostenlose Credits, ohne Karte',
  ],

  h1Lead: 'CRM-Datenbereinigung und',
  h1Highlight: 'CRM-Datenpflege',
  heroIntro:
    'CRM-Datenbereinigung bedeutet, fehlerhafte Datensätze in Ihrem CRM zu finden und zu korrigieren: nicht mehr existierende E-Mail-Adressen, Duplikate, uneinheitliche Formate und leere Felder. Dieser Leitfaden zeigt die ganze Bereinigung, Schritt für Schritt. Giggal.ai übernimmt den E-Mail-Teil: Es verifiziert jede Adresse in HubSpot, Salesforce oder einer CSV-Datei, Catch-all-Kontakte inklusive.',
  ctaPrimary: 'CRM-Export kostenlos bereinigen',
  ctaSteps: 'Die 7 Schritte ansehen',
  heroChecks: [
    'Direkte HubSpot-Integration',
    'Salesforce über CSV, Zapier oder n8n',
    'Catch-all-Kontakte erhalten gültig oder ungültig',
    '1.000 kostenlose Credits, ohne Karte',
  ],

  defTitle: 'Was ist CRM-Datenbereinigung?',
  defParas: [
    'CRM-Datenbereinigung ist der Prozess, Datensätze in Ihrem CRM zu finden, die falsch, veraltet, doppelt oder unvollständig sind, und sie dann zu korrigieren oder zu entfernen. Dafür gibt es auch die Begriffe CRM-Bereinigung, CRM-Datenreinigung oder CRM-Cleanup.',
    'Eine CRM-Bereinigung ist meist ein einzelnes Projekt, zum Beispiel die Bereinigung der Datenbank vor einer Migration oder einer großen Kampagne. CRM-Datenpflege, auch CRM-Hygiene genannt, ist die Routine danach. Sie hält neue fehlerhafte Daten fern und prüft alte Datensätze nach einem festen Zeitplan.',
    'Bereinigung ist nicht dasselbe wie Datenanreicherung. Die Bereinigung korrigiert oder entfernt fehlerhafte Daten. Die Anreicherung ergänzt fehlende Daten, etwa einen Jobtitel oder die Unternehmensgröße. Die meisten Teams brauchen beides, in dieser Reihenfolge: zuerst bereinigen, dann die Datensätze anreichern, die sich zu behalten lohnen.',
    'CRM-Daten veralten von selbst. Menschen wechseln den Job, Unternehmen schließen oder ändern ihren Namen, und Formulare erfassen Tippfehler. Ein Datensatz, der letztes Jahr korrekt war, kann heute bouncen, auch wenn niemand ihn geändert hat.',
  ],

  badTitle: 'Die 6 Arten fehlerhafter CRM-Daten',
  badIntro: 'Jede Art braucht eine andere Lösung. Giggal.ai übernimmt die drei E-Mail-Probleme. Die anderen drei beheben Sie in Ihrem CRM.',
  badBadgeGiggal: 'Giggal prüft das',
  badBadgeCrm: 'Im CRM beheben',
  bad: [
    {
      title: 'Ungültige E-Mail-Adressen',
      body: 'Tippfehler, erfundene Adressen und Domains ohne Mailserver. Jeder Versand an sie ist ein Hard Bounce.',
      fix: 'Die E-Mail-Verifizierung findet sie.',
    },
    {
      title: 'Kontakte, die das Unternehmen verlassen haben',
      body: 'Wenn eine Person geht, schließt das Unternehmen meist ihr Postfach. Der Datensatz sieht in Ihrem CRM korrekt aus, aber E-Mails an die Adresse bouncen jetzt.',
      fix: 'Die E-Mail-Verifizierung findet geschlossene Postfächer.',
    },
    {
      title: 'Catch-all- und Gateway-Kontakte ohne klaren Status',
      body: 'Die meisten Verifizierer markieren Catch-all-Adressen als riskant oder accept-all und Adressen hinter einem Secure Email Gateway als unbekannt. Teams müssen dann raten.',
      fix: 'Giggal liefert für beide gültig oder ungültig.',
    },
    {
      title: 'Doppelte Datensätze',
      body: 'Dieselbe Person ist zweimal gespeichert, oft aus einem Formular und einem Listenimport. Duplikate teilen den Aktivitätsverlauf auf und erhöhen die Zahl der Kontakte künstlich.',
      fix: 'Führen Sie sie mit dem Duplikat-Tool Ihres CRM zusammen.',
    },
    {
      title: 'Uneinheitliche Formate',
      body: 'Ein Land auf drei Arten geschrieben, Telefonnummern mit und ohne Vorwahl, Jobtitel als Freitext. Filter und Berichte übersehen dann Datensätze.',
      fix: 'Legen Sie Auswahllisten an und korrigieren Sie Werte im CRM.',
    },
    {
      title: 'Fehlende Felder',
      body: 'Keine Firma, kein Jobtitel oder keine Lebenszyklusphase. Diese Datensätze lassen sich nicht zuweisen, bewerten oder segmentieren.',
      fix: 'Machen Sie wichtige Felder zu Pflichtfeldern, oder reichern Sie sie an.',
    },
  ],

  stepsTitle: 'So bereinigen Sie CRM-Daten in 7 Schritten',
  stepsIntro:
    'Die Reihenfolge ist wichtig. Führen Sie Duplikate vor der Verifizierung zusammen, damit Sie nicht zweimal für die Prüfung derselben Adresse zahlen. Verifizieren Sie vor der Anreicherung, damit Sie nicht für die Anreicherung von Kontakten zahlen, die nicht mehr erreichbar sind.',
  steps: [
    {
      title: '1. Backup exportieren',
      body: 'Exportieren Sie alle Kontakte, Leads und Accounts, bevor Sie etwas ändern. Wenn eine Zusammenführung oder ein Import fehlschlägt, können Sie die alten Werte wiederherstellen.',
    },
    {
      title: '2. Regeln aufschreiben',
      body: 'Entscheiden Sie, was als Duplikat gilt, welche Felder jeder Datensatz haben muss und was mit ungültigen Adressen passiert. Schreiben Sie das in ein kurzes Dokument, damit Vertrieb, Marketing und Operations dieselben Regeln befolgen.',
    },
    {
      title: '3. Doppelte Datensätze zusammenführen',
      body: 'Nutzen Sie das Duplikat-Tool, das in Ihr CRM eingebaut ist. HubSpot hat ein Tool zur Duplikatverwaltung (duplicate management tool), und Salesforce nutzt Abgleichsregeln (matching rules) und Duplikatsregeln (duplicate rules). Behalten Sie den Datensatz mit dem umfangreichsten Aktivitätsverlauf.',
    },
    {
      title: '4. Formate vereinheitlichen',
      body: 'Wählen Sie ein Format für Länder, Bundesländer, Telefonnummern und Firmennamen. Machen Sie aus Freitextfeldern wo möglich Auswahllisten, damit neue Datensätze dem Format folgen.',
    },
    {
      title: '5. Jede E-Mail-Adresse verifizieren',
      body: 'Dieser Schritt schützt Ihre Versanddomain. Verbinden Sie in HubSpot die [HubSpot-Integration von Giggal.ai](/integrations/hubspot), wählen Sie eine Liste und verifizieren Sie sie. Das Ergebnis wird bei jedem Kontakt in fünf Giggal-Eigenschaften geschrieben. Für Salesforce, Pipedrive oder jedes andere CRM exportieren Sie eine CSV-Datei und laden sie in die [E-Mail-Massenprüfung](/bulk-email-verifier) hoch. Jede Datei kann bis zu 50.000 Adressen enthalten.',
    },
    {
      title: '6. Ergebnisse umsetzen',
      body: 'Sperren Sie ungültige Adressen für den Versand, oder legen Sie sie als Nicht-Marketingkontakte fest. Löschen Sie keinen Datensatz, an dem Deals, Anrufe oder Notizen hängen. Behalten Sie Catch-all-Kontakte, die als gültig geprüft wurden. Die Tabelle unten zeigt, was Sie mit jedem Ergebnis tun.',
    },
    {
      title: '7. Neue fehlerhafte Daten fernhalten',
      body: 'Prüfen Sie jede neue Adresse, wenn sie ins CRM kommt. Verbinden Sie Ihre Formulare und Listenimporte mit der [E-Mail-Verifizierungs-API](/email-verification-api), oder nutzen Sie Zapier oder n8n, wenn Sie keinen Code schreiben. Folgen Sie dann dem Zeitplan weiter unten auf dieser Seite.',
    },
  ],

  resultsTitle: 'Was Sie im CRM mit jedem E-Mail-Ergebnis tun',
  resultsIntro: 'Giggal.ai gibt jeder Adresse das Ergebnis gültig oder ungültig, dazu Kennzeichnungen für die Art der Adresse.',
  resultsCols: ['Ergebnis', 'Bedeutung', 'Was im CRM zu tun ist'],
  resultRows: [
    ['Gültig', 'Das Postfach existiert und nimmt E-Mails an.', 'Kontakt behalten. Sie können ihm sicher E-Mails senden.'],
    ['Ungültig', 'Das Postfach oder die Domain existiert nicht.', 'Keine E-Mails mehr senden. Für den Versand sperren oder als Nicht-Marketingkontakt festlegen. Den Datensatz behalten, wenn er einen Deal-Verlauf hat.'],
    ['Catch-all, als gültig geprüft', 'Die Domain nimmt alle E-Mails an, und Giggal hat bestätigt, dass dieses Postfach existiert.', 'Behalten. Die meisten Tools hätten es als riskant markiert.'],
    ['Catch-all, als ungültig geprüft', 'Die Domain nimmt alle E-Mails an, aber dieses Postfach existiert nicht.', 'Wie ungültig behandeln.'],
    ['Wegwerfadresse', 'Ein Dienst für temporäre Postfächer. Die Adresse funktioniert bald nicht mehr.', 'Nicht für Follow-ups im Vertrieb nutzen. Nach einer geschäftlichen E-Mail-Adresse fragen.'],
    ['Rollen-Adresse', 'Ein geteiltes Postfach wie info@ oder sales@, keine einzelne Person.', 'Für Support oder Abrechnung behalten. Nicht in persönliche Vertriebssequenzen aufnehmen.'],
    ['Freemail', 'Eine private Adresse bei Gmail, Outlook oder Yahoo.', 'Behalten, aber als privat markieren, wenn Sie an Unternehmen verkaufen.'],
  ],
  resultsNote: 'Warum Catch-all-Kontakte für andere Tools schwierig sind: [Catch-all-Verifizierung erklärt](/catch-all-verification).',

  scheduleTitle: 'Ein Zeitplan für die CRM-Datenpflege, den Sie umsetzen können',
  scheduleIntro: 'Eine einmalige Bereinigung reicht nicht auf Dauer. Diese sechs Aufgaben halten das CRM danach sauber.',
  scheduleCols: ['Aufgabe', 'Wie oft', 'Tool'],
  scheduleRows: [
    ['Jeden neuen Lead verifizieren, wenn er ins CRM kommt', 'Bei jedem neuen Datensatz', 'Giggal-API, Zapier oder n8n in Ihren Formularen und Importen'],
    ['Ein Segment verifizieren, bevor Sie es anschreiben', 'Vor jeder Kampagne oder Sequenz', 'HubSpot-Integration oder CSV-Upload'],
    ['Die ganze Datenbank verifizieren', 'Jedes Quartal (unsere Empfehlung)', 'HubSpot-Integration oder CSV-Upload'],
    ['Doppelte Datensätze zusammenführen', 'Jeden Monat', 'Das Duplikat-Tool Ihres CRM'],
    ['Datensätze mit fehlenden wichtigen Feldern prüfen', 'Jeden Monat', 'Ein gespeicherter CRM-Bericht oder eine gespeicherte Ansicht'],
    ['Adressen mit Hard Bounce für den Versand sperren', 'Nach jedem Versand', 'Ihr CRM oder Ihre E-Mail-Plattform'],
  ],

  crmsTitle: 'CRM-Datenbereinigung in HubSpot, Salesforce und anderen CRMs',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Verbinden Sie Giggal.ai einmal, wählen Sie "Alle Kontakte" oder eine Liste und verifizieren Sie sie. Jeder Kontakt erhält fünf Giggal-Eigenschaften, zum Beispiel Giggal email status und Giggal verified at. Nutzen Sie diese in Filtern und aktiven Listen.',
        'Zwei Regeln von HubSpot machen das lohnend. In kostenpflichtigen Plänen von Marketing Hub zahlen Sie für Marketingkontakte. Wenn Sie ungültige Adressen als Nicht-Marketingkontakte festlegen, sparen Sie also Geld. Die Wissensdatenbank von HubSpot sagt außerdem, dass eine Hard-Bounce-Rate von 5 % in einem Monat zur Sperrung Ihres Marketing-E-Mail-Versands führen kann.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Erstellen Sie einen Bericht mit Kontakten oder Leads und exportieren Sie ihn als CSV. Laden Sie die Datei in Giggal.ai hoch und importieren Sie dann die Ergebnisspalte zurück, zum Beispiel mit dem Datenimport-Assistenten (Data Import Wizard). Erstellen Sie eine Listenansicht, die ungültige Adressen ausblendet.',
        'Um neue Leads beim Eingang zu prüfen, verbinden Sie Salesforce über Zapier oder n8n mit Giggal.ai.',
      ],
    },
    {
      title: 'Pipedrive, Zoho und andere CRMs',
      paras: [
        'Jedes CRM mit CSV-Export funktioniert. Exportieren, hochladen, die Ergebnisse als CSV, Excel oder JSON herunterladen und das Ergebnisfeld wieder importieren.',
        'Für laufende Prüfungen verbindet die [Zapier-Integration](/integrations/zapier) Giggal.ai mit Pipedrive und vielen anderen Apps.',
      ],
    },
  ],

  servicesTitle: 'CRM-Datenbereinigung als Dienstleistung oder Software?',
  servicesParas: [
    'Sie können CRM-Daten auf zwei Arten bereinigen. Ein Dienstleister oder eine Firma für CRM-Datenbereinigung erledigt die Arbeit für Sie, meist als bezahltes Projekt. Mit Software erledigt Ihr eigenes Team die Arbeit und kann sie wiederholen, wann immer es nötig ist.',
    'Ein Dienstleister ist sinnvoll für eine einmalige Bereinigung mit vielen manuellen Entscheidungen, zum Beispiel das Zusammenführen von zwei CRMs nach einer Firmenfusion. Software ist sinnvoll für die laufende Datenpflege, weil sich die Prüfungen jeden Monat und bei jeder Kampagne wiederholen.',
    'Giggal.ai ist Software für den E-Mail-Teil dieser Arbeit. Für große Datenbanken mit Hunderttausenden oder Millionen Kontakten gibt es unsere Pläne für [Enterprise-E-Mail-Verifizierung](/enterprise). Sie umfassen Mengenpreise, höhere API-Limits und Hilfe bei der Einrichtung.',
  ],

  faqTitle: 'Fragen zur CRM-Datenbereinigung',
  faqs: [
    {
      q: 'Was ist CRM-Hygiene?',
      a: 'CRM-Hygiene, auch CRM-Datenpflege genannt, ist die laufende Gewohnheit, CRM-Datensätze korrekt und vollständig zu halten. Dazu gehören das Prüfen von E-Mail-Adressen, das Zusammenführen von Duplikaten, das Vereinheitlichen von Formaten und das Ausfüllen wichtiger Felder. Es ist eine Routine, die Sie wiederholen, kein einzelnes Projekt.',
    },
    {
      q: 'Was ist der Unterschied zwischen CRM-Datenbereinigung und einer CRM-Bereinigung?',
      a: 'Beide bedeuten fast dasselbe. CRM-Datenbereinigung ist der Prozess, fehlerhafte Datensätze zu finden und zu korrigieren. Eine CRM-Bereinigung meint meist ein einzelnes Projekt, bei dem die ganze Datenbank auf einmal bereinigt wird. CRM-Datenpflege ist die Routine, die die Datenbank danach sauber hält.',
    },
    {
      q: 'Wie oft sollten wir CRM-Daten bereinigen?',
      a: 'Verifizieren Sie neue Datensätze, wenn sie ins CRM kommen, und prüfen Sie jedes Segment, bevor Sie es anschreiben. Verifizieren Sie dann die ganze Datenbank in festen Abständen. Für ein aktives B2B-Vertriebsteam empfehlen wir jedes Quartal.',
    },
    {
      q: 'Kann CRM-Datenbereinigung unsere HubSpot-Rechnung senken?',
      a: 'Das ist möglich. In kostenpflichtigen Plänen von Marketing Hub rechnet HubSpot nach Marketingkontakten ab, also nach den Kontakten, denen Sie Marketing-E-Mails senden. Nicht-Marketingkontakte können Sie in HubSpot kostenlos speichern, bis zu insgesamt 15 Millionen Kontakte. Wenn Sie ungültige Adressen als Nicht-Marketingkontakte festlegen, zahlen Sie nicht mehr für sie.',
    },
    {
      q: 'Führt Giggal.ai doppelte CRM-Datensätze zusammen?',
      a: 'Nein. Giggal.ai verifiziert E-Mail-Adressen. Wenn Sie eine Datei hochladen, entfernt es vor der Prüfung doppelte E-Mail-Adressen in dieser Datei. Doppelte Kontaktdatensätze führen Sie in Ihrem CRM zusammen, mit dessen eigenem Duplikat-Tool.',
    },
    {
      q: 'Löscht Giggal.ai Kontakte aus unserem CRM?',
      a: 'Nein. Giggal.ai legt nie Kontakte an und löscht nie Kontakte. In HubSpot schreibt es das Ergebnis bei jedem Kontakt in fünf Giggal-Eigenschaften. Sie entscheiden, was mit jedem Ergebnis passiert.',
    },
    {
      q: 'Wie bereinigen wir Salesforce-Daten mit Giggal.ai?',
      a: 'Exportieren Sie Ihre Kontakte oder Leads als CSV-Datei und laden Sie sie in Giggal.ai hoch. Importieren Sie dann die Ergebnisspalte zurück in Salesforce, zum Beispiel mit dem Datenimport-Assistenten, und filtern Sie danach. Um neue Leads beim Eingang zu prüfen, verbinden Sie Salesforce über Zapier oder n8n.',
    },
    {
      q: 'Bieten Sie CRM-Datenbereinigung als Dienstleistung für große Datenbanken an?',
      a: 'Giggal.ai ist Software, und Sie führen die Bereinigung selbst durch. Für Datenbanken mit Hunderttausenden oder Millionen Kontakten bieten wir Mengenpreise, höhere Limits und Hilfe bei der Einrichtung der Bereinigung. Fragen Sie auf der Enterprise-Seite an.',
    },
  ],

  ctaHeadline: 'Ein CRM-Segment kostenlos bereinigen',
  ctaSupporting: 'Laden Sie einen Export aus HubSpot oder Salesforce mit 1.000 kostenlosen Credits hoch. Ohne Karte.',
  ctaButton: 'CRM-Bereinigung starten',
}
