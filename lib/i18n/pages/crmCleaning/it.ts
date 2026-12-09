import type { CrmCleaningStrings } from './types'

// Italian. Translated from en.ts, which is the binding source.
export const it: CrmCleaningStrings = {
  metaTitle: "Pulizia dati CRM: guida all'igiene del CRM | Giggal.ai",
  description:
    "Pulizia dati CRM in 7 passaggi: trova i record errati, verifica ogni email, tieni i contatti catch-all e pianifica l'igiene CRM per HubSpot, Salesforce o CSV.",
  ogTitle: "Pulizia dati CRM: guida all'igiene del CRM",
  ogAlt: 'Pulizia dei dati CRM e igiene del CRM con Giggal.ai',
  crumb: 'Pulizia dati CRM',

  softwareName: 'Giggal.ai Pulizia dati CRM',
  softwareSubCategory: 'Pulizia dei dati CRM e verifica email',
  softwareDescription:
    'Verifica ogni indirizzo email nel tuo CRM. Pulisci direttamente i contatti di HubSpot, oppure quelli di Salesforce e di altri CRM tramite CSV, Zapier o n8n. Gli indirizzi catch-all ricevono un risultato valido o non valido.',
  softwareFeatures: [
    'Integrazione diretta con HubSpot che scrive i risultati in cinque proprietà del contatto',
    'Caricamento di file CSV ed Excel per le esportazioni di Salesforce, Pipedrive e altri CRM',
    'Risultati validi o non validi sugli indirizzi catch-all e protetti da SEG',
    'Indicatori per gli indirizzi usa e getta, di ruolo e di webmail gratuita',
    'Zapier, n8n e API REST per controllare i nuovi record',
    '1.000 crediti gratuiti senza carta',
  ],

  h1Lead: 'Pulizia dei dati CRM e',
  h1Highlight: 'igiene del CRM',
  heroIntro:
    'La pulizia dei dati CRM consiste nel trovare e correggere i record sbagliati nel tuo CRM: indirizzi email che non esistono più, duplicati, formati disordinati e campi vuoti. Questa guida mostra tutta la pulizia, passo dopo passo. Giggal.ai si occupa della parte email: verifica ogni indirizzo in HubSpot, Salesforce o in un file CSV, compresi i contatti catch-all.',
  ctaPrimary: "Pulisci gratis un'esportazione del CRM",
  ctaSteps: 'Vedi i 7 passaggi',
  heroChecks: [
    'Integrazione diretta con HubSpot',
    'Salesforce tramite CSV, Zapier o n8n',
    'I contatti catch-all ricevono un risultato valido o non valido',
    '1.000 crediti gratuiti, senza carta',
  ],

  defTitle: "Cos'è la pulizia dei dati CRM?",
  defParas: [
    'La pulizia dei dati CRM è il processo con cui trovi nel tuo CRM i record sbagliati, non aggiornati, duplicati o incompleti, e poi li correggi o li rimuovi. In inglese si chiama anche CRM cleansing, CRM data cleaning o CRM data cleanup.',
    "Un CRM data cleanup di solito è un progetto unico, per esempio la pulizia del database prima di una migrazione o di una grande campagna. L'igiene del CRM è la routine che viene dopo. Tiene fuori i nuovi dati sbagliati e controlla i record vecchi a intervalli regolari.",
    "La pulizia non è la stessa cosa dell'arricchimento dei dati. La pulizia corregge o rimuove i dati sbagliati. L'arricchimento aggiunge i dati che mancano, come la qualifica o la dimensione dell'azienda. Alla maggior parte dei team servono entrambi, in quest'ordine: prima pulisci, poi arricchisci i record che vale la pena tenere.",
    "I dati del CRM invecchiano da soli. Le persone cambiano lavoro, le aziende chiudono o cambiano nome, e i moduli raccolgono errori di battitura. Un record corretto l'anno scorso oggi può rimbalzare, anche se nessuno l'ha modificato.",
  ],

  badTitle: 'I 6 tipi di dati CRM sbagliati',
  badIntro: 'Ognuno richiede una correzione diversa. Giggal.ai gestisce i tre problemi che riguardano le email. Gli altri tre si correggono dentro il tuo CRM.',
  badBadgeGiggal: 'Lo controlla Giggal',
  badBadgeCrm: 'Da correggere nel CRM',
  bad: [
    {
      title: 'Indirizzi email non validi',
      body: 'Errori di battitura, indirizzi inventati e domini senza server di posta. Ogni invio a questi indirizzi è un hard bounce.',
      fix: 'La verifica email li trova.',
    },
    {
      title: "Contatti che hanno lasciato l'azienda",
      body: "Quando una persona se ne va, di solito l'azienda chiude la sua casella. Il record sembra corretto nel tuo CRM, ma ora l'indirizzo rimbalza.",
      fix: 'La verifica email trova le caselle chiuse.',
    },
    {
      title: 'Contatti catch-all e dietro gateway senza uno stato chiaro',
      body: 'La maggior parte degli strumenti di verifica segna gli indirizzi catch-all come a rischio o accept-all, e quelli dietro un secure email gateway come sconosciuti. Così i team devono indovinare.',
      fix: 'Giggal restituisce valido o non valido per entrambi.',
    },
    {
      title: 'Record duplicati',
      body: 'La stessa persona salvata due volte, spesso da un modulo compilato e da una lista importata. I duplicati dividono la cronologia delle attività e fanno sembrare i contatti più numerosi di quanto siano.',
      fix: 'Uniscili con lo strumento per i duplicati del tuo CRM.',
    },
    {
      title: 'Formati non coerenti',
      body: 'Un paese scritto in tre modi, numeri di telefono con e senza prefisso, qualifiche in testo libero. I filtri e i report non trovano alcuni record.',
      fix: 'Imposta elenchi di selezione e correggi i valori nel CRM.',
    },
    {
      title: 'Campi mancanti',
      body: 'Nessuna azienda, nessuna qualifica o nessuna fase del ciclo di vita. Questi record non si possono assegnare, valutare con un punteggio o segmentare.',
      fix: 'Rendi obbligatori i campi chiave, oppure arricchiscili.',
    },
  ],

  stepsTitle: 'Come pulire i dati del CRM in 7 passaggi',
  stepsIntro:
    "L'ordine è importante. Unisci i duplicati prima di verificare, così non paghi due volte il controllo dello stesso indirizzo. Verifica prima di arricchire, così non paghi per arricchire contatti che non esistono più.",
  steps: [
    {
      title: '1. Esporta un backup',
      body: "Esporta tutti i contatti, i lead e gli account prima di cambiare qualsiasi cosa. Se un'unione o un'importazione va male, puoi ripristinare i valori precedenti.",
    },
    {
      title: '2. Metti per iscritto le tue regole',
      body: 'Decidi cosa conta come duplicato, quali campi deve avere ogni record e cosa succede agli indirizzi non validi. Scrivilo in un breve documento, così vendite, marketing e operations seguono le stesse regole.',
    },
    {
      title: '3. Unisci i record duplicati',
      body: 'Usa lo strumento per i duplicati integrato nel tuo CRM. HubSpot ha uno strumento di gestione dei duplicati (duplicate management tool), e Salesforce usa le regole di corrispondenza (matching rules) e le regole per i duplicati (duplicate rules). Tieni il record con più attività registrate.',
    },
    {
      title: '4. Correggi i formati',
      body: 'Scegli un solo formato per paesi, stati, numeri di telefono e nomi delle aziende. Dove puoi, trasforma i campi di testo libero in elenchi di selezione, così i nuovi record seguono il formato.',
    },
    {
      title: '5. Verifica ogni indirizzo email',
      body: "Questo è il passaggio che protegge il tuo dominio di invio. In HubSpot, collega l'[integrazione di Giggal.ai con HubSpot](/integrations/hubspot), scegli una lista e verificala. Il risultato viene scritto in cinque proprietà Giggal su ogni contatto. Per Salesforce, Pipedrive o qualsiasi altro CRM, esporta un file CSV e caricalo nella [verifica email in blocco](/bulk-email-verifier). Ogni file può contenere fino a 50.000 indirizzi.",
    },
    {
      title: '6. Agisci sui risultati',
      body: 'Escludi dagli invii gli indirizzi non validi, oppure impostali come contatti non di marketing. Non eliminare un record che ha trattative, chiamate o note. Tieni i contatti catch-all che sono risultati validi. La tabella qui sotto mostra cosa fare con ogni risultato.',
    },
    {
      title: '7. Tieni fuori i nuovi dati sbagliati',
      body: "Controlla ogni nuovo indirizzo quando entra nel CRM. Collega i tuoi moduli e le importazioni di liste all'[API di verifica email](/email-verification-api), oppure usa Zapier o n8n se non scrivi codice. Poi segui il calendario più in basso in questa pagina.",
    },
  ],

  resultsTitle: 'Cosa fare con ogni risultato email nel tuo CRM',
  resultsIntro: 'Giggal.ai dà a ogni indirizzo un risultato valido o non valido, più gli indicatori sul tipo di indirizzo.',
  resultsCols: ['Risultato', 'Cosa significa', 'Cosa fare nel CRM'],
  resultRows: [
    ['Valida', 'La casella esiste e accetta posta.', 'Tieni il contatto. Puoi scrivergli senza rischi.'],
    ['Non valida', 'La casella o il dominio non esiste.', 'Smetti di scrivere a questo indirizzo. Escludilo dagli invii o impostalo come non di marketing. Tieni il record se ha trattative nella cronologia.'],
    ['Catch-all, risultata valida', 'Il dominio accetta tutta la posta, e Giggal ha confermato che questa casella esiste.', 'Tieni il contatto. La maggior parte degli strumenti lo avrebbe segnato come a rischio.'],
    ['Catch-all, risultata non valida', 'Il dominio accetta tutta la posta, ma questa casella non esiste.', 'Trattalo come un indirizzo non valido.'],
    ['Usa e getta', "Un servizio di caselle temporanee. L'indirizzo smetterà presto di funzionare.", 'Non usarlo per il follow-up commerciale. Chiedi un indirizzo email di lavoro.'],
    ['Di ruolo', 'Una casella condivisa come info@ o sales@, non una singola persona.', 'Tienilo per supporto o fatturazione. Lascialo fuori dalle sequenze commerciali personali.'],
    ['Webmail gratuita', 'Un indirizzo personale Gmail, Outlook o Yahoo.', 'Tienilo, ma segnalo come personale se vendi ad aziende.'],
  ],
  resultsNote: 'Perché i contatti catch-all sono difficili per altri strumenti: [la verifica catch-all spiegata](/catch-all-verification).',

  scheduleTitle: "Un calendario per l'igiene del CRM che puoi seguire",
  scheduleIntro: 'Una pulizia una tantum non dura nel tempo. Queste sei attività tengono pulito il CRM dopo la pulizia.',
  scheduleCols: ['Attività', 'Ogni quanto', 'Strumento'],
  scheduleRows: [
    ['Verifica ogni nuovo lead quando entra nel CRM', 'Ogni nuovo record', 'API di Giggal, Zapier o n8n sui tuoi moduli e sulle importazioni'],
    ['Verifica un segmento prima di inviargli email', 'Prima di ogni campagna o sequenza', 'Integrazione HubSpot o caricamento CSV'],
    ['Verifica tutto il database', 'Ogni trimestre (nostro consiglio)', 'Integrazione HubSpot o caricamento CSV'],
    ['Unisci i record duplicati', 'Ogni mese', 'Lo strumento per i duplicati del tuo CRM'],
    ['Controlla i record senza campi chiave', 'Ogni mese', 'Un report o una vista salvati nel CRM'],
    ['Escludi dagli invii gli indirizzi che hanno dato hard bounce', 'Dopo ogni invio', 'Il tuo CRM o la tua piattaforma email'],
  ],

  crmsTitle: 'Pulizia dei dati CRM in HubSpot, Salesforce e altri CRM',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Collega Giggal.ai una volta, scegli Tutti i contatti (All contacts) o una lista e verificala. Ogni contatto riceve cinque proprietà Giggal, come Giggal email status e Giggal verified at. Usale nei filtri e nelle liste attive.',
        "Due regole di HubSpot rendono utile questo lavoro. Nei piani a pagamento di Marketing Hub paghi i contatti di marketing, quindi impostare gli indirizzi non validi come contatti non di marketing ti fa risparmiare. La knowledge base di HubSpot dice anche che un tasso di hard bounce del 5% in un mese può portare alla sospensione delle email di marketing.",
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        "Esegui un report di contatti o lead ed esportalo in CSV. Carica il file su Giggal.ai, poi reimporta la colonna del risultato, per esempio con l'Importazione guidata dati (Data Import Wizard). Crea una visualizzazione elenco che nasconda gli indirizzi non validi.",
        'Per controllare i nuovi lead appena arrivano, collega Salesforce a Giggal.ai tramite Zapier o n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho e altri CRM',
      paras: [
        'Funziona qualsiasi CRM che esporta in CSV. Esporta, carica, scarica i risultati in CSV, Excel o JSON e reimporta il campo del risultato.',
        "Per i controlli continui, l'[integrazione con Zapier](/integrations/zapier) collega Giggal.ai a Pipedrive e a molte altre app.",
      ],
    },
  ],

  servicesTitle: 'Servizi o software per la pulizia dei dati CRM?',
  servicesParas: [
    "Puoi pulire i dati del CRM in due modi. Un servizio o un'azienda di pulizia dei dati CRM fa il lavoro al posto tuo, di solito come progetto a pagamento. Un software permette al tuo team di farlo da solo e di ripeterlo quando serve.",
    "Un servizio ha senso per una pulizia una tantum che richiede molte decisioni manuali, per esempio unire due CRM dopo una fusione aziendale. Un software ha senso per l'igiene del CRM, perché i controlli si ripetono ogni mese e a ogni campagna.",
    'Giggal.ai è un software per la parte email di questo lavoro. Per i database grandi, con centinaia di migliaia o milioni di contatti, vedi i nostri piani di [verifica email enterprise](/enterprise). Includono prezzi a volume, limiti API più alti e aiuto con la configurazione.',
  ],

  faqTitle: 'Domande sulla pulizia dei dati CRM',
  faqs: [
    {
      q: "Cos'è l'igiene del CRM?",
      a: "L'igiene del CRM è l'abitudine continua di tenere i record del CRM corretti e completi. Comprende il controllo degli indirizzi email, l'unione dei duplicati, la correzione dei formati e la compilazione dei campi chiave. È una routine da ripetere, non un progetto unico.",
    },
    {
      q: "Che differenza c'è tra CRM data cleansing e CRM data cleanup?",
      a: "Significano quasi la stessa cosa. Il CRM data cleansing è il processo con cui trovi e correggi i record sbagliati. Un CRM data cleanup di solito indica un unico progetto per pulire tutto il database in una volta. L'igiene del CRM è la routine che lo tiene pulito dopo.",
    },
    {
      q: 'Ogni quanto dovremmo pulire i dati del CRM?',
      a: 'Verifica i nuovi record quando entrano nel CRM e controlla ogni segmento prima di inviargli email. Poi verifica tutto il database a intervalli regolari. Per un team di vendita B2B attivo consigliamo ogni trimestre.',
    },
    {
      q: 'La pulizia dei dati CRM può abbassare il nostro costo di HubSpot?',
      a: 'Sì, può. Nei piani a pagamento di Marketing Hub, HubSpot fattura i contatti di marketing, cioè i contatti a cui invii email di marketing. HubSpot ti permette di conservare gratis i contatti non di marketing, fino a 15 milioni di contatti in totale. Quando imposti gli indirizzi non validi come non di marketing, smetti di pagarli.',
    },
    {
      q: 'Giggal.ai unisce i record duplicati del CRM?',
      a: "No. Giggal.ai verifica gli indirizzi email. Quando carichi un file, rimuove gli indirizzi email duplicati dentro quel file prima del controllo. L'unione dei record di contatto duplicati avviene nel tuo CRM, con il suo strumento per i duplicati.",
    },
    {
      q: 'Giggal.ai elimina contatti dal nostro CRM?',
      a: 'No. Giggal.ai non crea e non elimina mai contatti. In HubSpot scrive il risultato in cinque proprietà Giggal su ogni contatto. Sei tu a decidere cosa fare con ogni risultato.',
    },
    {
      q: 'Come puliamo i dati di Salesforce con Giggal.ai?',
      a: "Esporta i tuoi contatti o lead come file CSV e caricalo su Giggal.ai. Poi reimporta la colonna del risultato in Salesforce, per esempio con l'Importazione guidata dati, e filtra su quella colonna. Per controllare i nuovi lead appena arrivano, collega Salesforce tramite Zapier o n8n.",
    },
    {
      q: 'Offrite servizi di pulizia dei dati CRM per database grandi?',
      a: 'Giggal.ai è un software, e la pulizia la esegui tu. Per database con centinaia di migliaia o milioni di contatti offriamo prezzi a volume, limiti più alti e aiuto per configurare la pulizia. Chiedi nella pagina enterprise.',
    },
  ],

  ctaHeadline: 'Pulisci gratis un segmento del CRM',
  ctaSupporting: "Carica un'esportazione di HubSpot o Salesforce con 1.000 crediti gratuiti. Non serve la carta.",
  ctaButton: 'Inizia la pulizia del CRM',
}
