import type { EnterpriseStrings } from './types'

// German. Translated from en.ts, which is the binding source.
export const de: EnterpriseStrings = {
  metaTitle: 'Enterprise-E-Mail-Verifizierung für große Listen | Giggal.ai',
  description:
    'Enterprise-E-Mail-Verifizierung für Agenturen, Datenanbieter und Vertriebsteams. Gültig oder ungültig bei Catch-all- und SEG-Adressen, mit Mengenpreisen.',
  ogTitle: 'Enterprise-E-Mail-Verifizierung für große Listen | Giggal.ai',
  ogAlt: 'Giggal.ai Enterprise-E-Mail-Verifizierung',
  crumb: 'Enterprise',

  h1Lead: 'Enterprise-E-Mail-Verifizierung für',
  h1Highlight: 'große Listen',
  heroIntro:
    'Giggal.ai verifiziert große B2B-Listen für Agenturen, Datenanbieter, SaaS-Plattformen und Vertriebsteams. Die meisten E-Mail-Verifizierer markieren Catch-all-Adressen als riskant und Adressen hinter einem Secure Email Gateway als unbekannt. Giggal liefert für beide gültig oder ungültig, für 1 Credit pro Adresse.',
  ctaQuote: 'Mengenangebot anfordern',
  ctaFree: '1.000 E-Mails kostenlos testen',
  heroChecks: [
    '98,5 % Genauigkeit bei geschäftlichen Listen',
    '15 Secure Email Gateways erkannt',
    '1 Credit pro Adresse, Catch-all inklusive',
    'Credits verfallen nie',
  ],

  teamsTitle: 'Wer E-Mail-Verifizierung in großen Mengen nutzt',
  teamsIntro: 'Die Volumenpläne von Giggal.ai sind für vier Arten von Teams gemacht. Jedes dieser Teams verifiziert große Listen in festen Abständen.',
  teams: [
    {
      title: 'Agenturen für Leadgenerierung und Cold-E-Mails',
      body: 'Sie bereinigen jede Woche Listen für viele Kunden. Verifizieren Sie jede Kundenliste, bevor sie eine Versanddomain erreicht. So schadet eine schlechte Liste dieser Domain nicht. Credits verfallen nie, daher kostet ein ruhiger Monat nichts.',
    },
    {
      title: 'B2B-Datenanbieter und Lead-Datenbanken',
      body: 'Ihre Kunden beurteilen Ihre Daten nach der Bounce-Rate. Verifizieren Sie Datensätze, bevor Sie sie verkaufen oder aktualisieren. Die API nimmt Batch-Jobs mit jeweils bis zu 50.000 Adressen an.',
    },
    {
      title: 'SaaS-Plattformen',
      body: 'Prüfen Sie Adressen bei der Anmeldung oder in Ihrem eigenen Produkt mit der REST-API. Jeder Aufruf liefert einen Status, einen Score von 0 bis 100 und Kennzeichnungen zum Postfach in einer einzigen JSON-Antwort.',
    },
    {
      title: 'Vertriebs- und Marketingteams mit großen CRMs',
      body: 'Halten Sie eine große Kontaktdatenbank korrekt. Verifizieren Sie HubSpot-Kontakte direkt, oder verbinden Sie Salesforce und andere Tools über Zapier oder n8n.',
    },
  ],

  whyTitle: 'Warum Catch-all- und SEG-Ergebnisse bei großen Volumen wichtig sind',
  whyParas: [
    'Ein Standard-Verifizierer fragt den Mailserver des Empfängers, ob ein Postfach existiert. Eine Catch-all-Domain antwortet bei jeder Adresse mit Ja, ob echt oder erfunden. Ein Secure Email Gateway wie Proofpoint, Mimecast oder Barracuda nimmt jede Adresse am Eingang an und filtert die E-Mails erst später.',
    'Deshalb markieren die meisten Verifizierer Catch-all-Adressen als riskant oder accept-all und Adressen hinter einem Gateway als unbekannt. In einer B2B-Liste sind das oft Firmenadressen, also genau die Kontakte, die Vertriebsteams am liebsten erreichen.',
    'Bei einer kleinen Liste können Sie diese Kontakte von Hand prüfen. Bei einer Million Kontakten haben Sie zwei schlechte Optionen. Sie senden an sie und riskieren Hard Bounces, oder Sie löschen sie und verlieren echte Käufer.',
    'Giggal.ai prüft auch diese Adressen und liefert gültig oder ungültig. Lesen Sie, wie das bei der [Catch-all-Verifizierung](/catch-all-verification) und bei [Adressen hinter Secure Email Gateways](/seg-email-verification) funktioniert.',
  ],

  pricingTitle: 'Preise für Enterprise-E-Mail-Verifizierung nach Volumen',
  pricingIntro:
    'Diese Preise stammen aus unserer öffentlichen Preisliste. Monatsabos sind {monthlyPct} % günstiger als der Paketpreis. Jahresabos sind {yearlyPct} % günstiger, und die Credits aller 12 Monate werden auf einmal gutgeschrieben.',
  pricingCols: ['Credits pro Monat', 'Einmaliges Paket', 'Monatsabo', 'Jahresabo, pro Monat', 'Kosten pro 1.000 E-Mails im Jahresabo'],
  customRowLabel: 'Mehr als 1.000.000',
  customRowText: 'Individueller Plan.',
  customRowLink: 'Mengenangebot anfordern',
  pricingNote: 'Preise in US-Dollar. Jeder Plan enthält die Catch-all- und SEG-Verifizierung. Alle Pakete finden Sie auf der [Preisseite](/pricing).',

  includedTitle: 'Was Konten mit hohem Volumen erhalten',
  includedIntro: 'Jede Funktion ist in jedem Plan enthalten. Große Konten erhalten zusätzlich individuelles Volumen, höhere Limits und einen dedizierten IP-Pool.',
  included: [
    {
      title: 'Individuelles Credit-Volumen',
      body: 'Pläne über der öffentlichen Preisliste, passend zu Ihrem monatlichen Volumen. Nennen Sie uns das Volumen, und wir nennen Ihnen einen Preis.',
    },
    {
      title: 'Dedizierter IP-Pool für die Verifizierung',
      body: 'Konten mit hohem Volumen können einen eigenen Pool von IP-Adressen für die Verifizierung erhalten. Wir richten ihn auf Anfrage ein.',
    },
    {
      title: 'Höhere Rate Limits für die API',
      body: 'Ein Standard-API-Key erlaubt 300 Anfragen alle 15 Minuten. Bei Konten mit hohem Volumen erhöhen wir dieses Limit für Ihr Konto, passend zu Ihrem Datenverkehr.',
    },
    {
      title: 'Integrationen',
      body: 'Eine direkte HubSpot-Integration, Zapier, n8n und ein MCP-Server für Claude, ChatGPT, Cursor und VS Code.',
    },
    {
      title: 'Credits verfallen nie',
      body: 'Credits bleiben in jedem Plan auf Ihrem Konto, bis Sie sie nutzen. Kaufen Sie einmal und nutzen Sie die Credits über Monate oder Jahre.',
    },
    {
      title: 'Mehr Bulk-Dateien gleichzeitig',
      body: 'Ein Standardkonto kann in der App 2 Bulk-Dateien gleichzeitig in die Warteschlange stellen. Konten mit hohem Volumen können mehr Dateien parallel verarbeiten. Jede Datei enthält bis zu 50.000 Adressen.',
    },
  ],
  apiNote: 'Sie bauen die Verifizierung in Ihr eigenes Produkt ein? Lesen Sie die Seite zur [E-Mail-Verifizierungs-API](/email-verification-api).',

  stepsTitle: 'So verifizieren Sie eine große E-Mail-Liste mit Giggal.ai',
  steps: [
    {
      title: 'Mit Ihren eigenen Daten testen',
      body: 'Erstellen Sie ein Konto und erhalten Sie 1.000 kostenlose Credits, ohne Karte. Prüfen Sie eine Stichprobe Ihrer echten Liste, Catch-all-Kontakte eingeschlossen.',
    },
    {
      title: 'Hochladen oder verbinden',
      body: 'Laden Sie CSV- oder Excel-Dateien hoch, senden Sie Batch-Jobs über die API, oder verifizieren Sie Kontakte direkt in HubSpot.',
    },
    {
      title: 'Ergebnisse lesen',
      body: 'Jede Zeile erhält das Ergebnis gültig oder ungültig, dazu Kennzeichnungen für Catch-all-Adressen, Wegwerfadressen, Rollen-Adressen und Freemail-Adressen.',
    },
    {
      title: 'Exportieren oder synchronisieren',
      body: 'Laden Sie CSV, Excel oder JSON herunter, oder lesen Sie die Ergebnisse aus den Giggal-Kontakteigenschaften in HubSpot.',
    },
  ],

  dataTitle: 'Wie wir mit Ihren Daten umgehen',
  dataIntro: 'Große Kunden fragen oft vor der Unterschrift, wie ihre Listen verarbeitet werden. Folgendes gilt heute für jedes Konto.',
  dataItems: [
    'Giggal.ai wird von der TargetPulse Ltd betrieben. Unsere Datenschutzerklärung nennt die Rechtsgrundlage für die Verarbeitung nach der DSGVO.',
    'Daten werden bei der Übertragung und bei der Speicherung verschlüsselt.',
    'Kartenzahlungen laufen über Stripe. Wir speichern keine Kartendaten.',
    'Wir speichern personenbezogene Daten nur so lange, wie die Zwecke in der Datenschutzerklärung es erfordern. Danach löschen oder anonymisieren wir sie.',
    'Wenn Ihr Sicherheitsteam einen Fragebogen hat, senden Sie ihn mit dem Angebotsformular unten.',
  ],
  dataNote: 'Alle Details stehen in der [Datenschutzerklärung](/privacy-policy).',

  quoteTitle: 'Angebot für Ihr E-Mail-Volumen anfordern',
  quoteIntro: 'Sagen Sie uns, wie viele E-Mails Sie pro Monat verifizieren und wie Sie arbeiten. Wir antworten per E-Mail mit einem Plan und einem Preis.',
  quoteItems: [
    'Individuelle Preise über 1 Million Credits pro Monat',
    'Höhere API-Rate-Limits und mehr Bulk-Dateien gleichzeitig',
    'Dedizierter IP-Pool für die Verifizierung auf Anfrage',
    'Eine Einrichtung für Bulk-Dateien, die API oder HubSpot',
    'Antworten für Ihr Sicherheitsteam',
  ],

  faqTitle: 'Fragen zur Enterprise-E-Mail-Verifizierung',
  faqs: [
    {
      q: 'Was ist Enterprise-E-Mail-Verifizierung?',
      a: 'Das ist E-Mail-Verifizierung für große und regelmäßige Volumen, oft Hunderttausende oder Millionen Adressen pro Monat. Dazu gehören meist individuelle Preise, API-Zugang für große Mengen und ein direkter Ansprechpartner beim Anbieter.',
    },
    {
      q: 'Was kostet E-Mail-Verifizierung in großen Mengen bei Giggal.ai?',
      a: 'Ein Paket mit 1.000.000 Credits kostet einmalig {pay}. Im Jahresabo kostet dasselbe monatliche Volumen {yearMonthly} pro Monat, also {perThousand} pro 1.000 E-Mails. Über 1 Million Credits pro Monat nennen wir Ihnen einen individuellen Preis.',
    },
    {
      q: 'Kosten Catch-all- und SEG-geschützte Adressen extra?',
      a: 'Nein. In der App und bei einzelnen API-Prüfungen kostet jede Adresse 1 Credit, auch Catch-all-, Accept-all- und SEG-geschützte Adressen. Bei API-Batch-Jobs werden Catch-all-Adressen in einem zweiten Job geprüft, mit 1 Credit pro Catch-all-Adresse.',
    },
    {
      q: 'Können wir große Listen über die API verifizieren?',
      a: 'Ja. Die REST-API nimmt Batch-Jobs mit jeweils bis zu 50.000 Adressen an. Sie senden einen Job mit einem Aufruf und fragen seinen Status ab, bis er fertig ist. Einzelne Prüfungen in Echtzeit sind ebenfalls möglich.',
    },
    {
      q: 'Welche Rate Limits hat die API?',
      a: 'Ein Standard-API-Key erlaubt 300 Anfragen alle 15 Minuten. Er kann außerdem alle 15 Minuten 30 Batch-Jobs anlegen und 600 Statusabfragen für Jobs ausführen. Jeder Batch-Job enthält bis zu 50.000 Adressen. Bei Konten mit hohem Volumen erhöhen wir das Anfragelimit für das Konto, passend zu Ihrem Datenverkehr.',
    },
    {
      q: 'Wie viele Bulk-Dateien können wir gleichzeitig hochladen?',
      a: 'Ein Standardkonto kann in der App 2 Bulk-Dateien gleichzeitig in die Warteschlange stellen, mit bis zu 50.000 Adressen pro Datei. Konten mit hohem Volumen können mehr Dateien gleichzeitig verarbeiten. Batch-Jobs über die API haben ein eigenes Limit von 30 Jobs alle 15 Minuten.',
    },
    {
      q: 'Verfallen Credits?',
      a: 'Nein. Credits bleiben auf Ihrem Konto, bis Sie sie nutzen. Das gilt für einmalige Pakete, Monatsabos und Jahresabos.',
    },
    {
      q: 'Können wir Giggal.ai testen, bevor wir einen Volumenplan kaufen?',
      a: 'Ja. Jedes neue Konto erhält 1.000 kostenlose Credits, ohne Karte, und sie gelten auch für Bulk-Dateien. Nutzen Sie sie für eine Stichprobe Ihrer eigenen Liste.',
    },
    {
      q: 'Bieten Sie einen dedizierten IP-Pool für die Verifizierung an?',
      a: 'Ja, für Konten mit hohem Volumen, auf Anfrage. Erwähnen Sie es im Angebotsformular, und wir nehmen es in Ihren Plan auf.',
    },
  ],

  ctaHeadline: 'Testen Sie Giggal.ai zuerst mit Ihrer eigenen Liste',
  ctaSupporting: '1.000 kostenlose Credits, ohne Karte. Sie gelten auch für Bulk-Dateien.',
  ctaButton: 'Mit 1.000 kostenlosen Credits starten',

  form: {
    name: 'Name *',
    email: 'Geschäftliche E-Mail *',
    company: 'Unternehmen *',
    volume: 'Monatliches Volumen *',
    volumeChoose: 'Bereich wählen',
    volumes: [
      'Unter 100.000 E-Mails pro Monat',
      '100.000 bis 500.000 E-Mails pro Monat',
      '500.000 bis 1 Million E-Mails pro Monat',
      '1 Million bis 5 Millionen E-Mails pro Monat',
      'Mehr als 5 Millionen E-Mails pro Monat',
    ],
    team: 'Ihr Team *',
    teamChoose: 'Bitte wählen',
    teams: [
      'Agentur für Leadgenerierung oder Cold-E-Mails',
      'B2B-Datenanbieter oder Lead-Datenbank',
      'SaaS-Plattform (Prüfung bei der Anmeldung oder eingebaute Verifizierung)',
      'Vertriebs- oder Marketingteam',
      'Sonstiges',
    ],
    verifier: 'Aktueller E-Mail-Verifizierer',
    verifierPlaceholder: 'Zum Beispiel keiner oder ein anderes Tool',
    tools: 'CRM oder Versandtool',
    toolsPlaceholder: 'Zum Beispiel HubSpot oder Salesforce',
    notes: 'Was brauchen Sie?',
    notesPlaceholder: 'Höhere API-Limits, mehr Bulk-Dateien gleichzeitig, ein dedizierter IP-Pool, jährliche Abrechnung',
    submit: 'Angebot anfordern',
    sending: 'Wird gesendet',
    error: 'Das Formular wurde nicht gesendet. Bitte versuchen Sie es erneut, oder nutzen Sie die Kontaktseite.',
    sentTitle: 'Danke, wir haben Ihre Anfrage erhalten',
    sentBody: 'Wir antworten per E-Mail mit einem Plan für Ihr Volumen. Sie können jetzt schon mit 1.000 kostenlosen Credits testen.',
  },
}
