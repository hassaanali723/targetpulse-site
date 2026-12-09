import type { EnterpriseStrings } from './types'

// Italian. Translated from en.ts, which is the binding source.
export const it: EnterpriseStrings = {
  metaTitle: 'Verifica email enterprise per liste ad alto volume | Giggal.ai',
  description:
    'Verifica email enterprise per agenzie, fornitori di dati e team di vendita. Risultati validi o non validi su indirizzi catch-all e SEG, con prezzi a volume.',
  ogTitle: 'Verifica email enterprise per liste ad alto volume | Giggal.ai',
  ogAlt: 'Verifica email enterprise di Giggal.ai',
  crumb: 'Enterprise',

  h1Lead: 'Verifica email enterprise per',
  h1Highlight: 'liste ad alto volume',
  heroIntro:
    'Giggal.ai verifica grandi liste B2B per agenzie, fornitori di dati, piattaforme SaaS e team di vendita. La maggior parte degli strumenti di verifica segna gli indirizzi catch-all come a rischio e gli indirizzi dietro un secure email gateway come sconosciuti. Giggal restituisce valido o non valido per entrambi, a 1 credito per indirizzo.',
  ctaQuote: 'Richiedi un preventivo per volumi',
  ctaFree: 'Prova 1.000 email gratis',
  heroChecks: [
    '98,5% di precisione sulle liste aziendali',
    '15 secure email gateway rilevati',
    '1 credito per indirizzo, catch-all inclusi',
    'I crediti non scadono mai',
  ],

  teamsTitle: 'Chi usa la verifica email ad alto volume',
  teamsIntro: 'I piani a volume di Giggal.ai sono pensati per quattro tipi di team. Ognuno verifica grandi liste a intervalli regolari.',
  teams: [
    {
      title: 'Agenzie di lead generation e cold email',
      body: 'Pulisci le liste di molti clienti ogni settimana. Verifica la lista di ogni cliente prima che arrivi a un dominio di invio, così una lista di scarsa qualità non danneggia quel dominio. I crediti non scadono mai, quindi un mese con poco lavoro non costa nulla.',
    },
    {
      title: 'Fornitori di dati B2B e database di lead',
      body: "I tuoi clienti giudicano i tuoi dati dal tasso di rimbalzo. Verifica i record prima di venderli o aggiornarli. L'API accetta job batch fino a 50.000 indirizzi ciascuno.",
    },
    {
      title: 'Piattaforme SaaS',
      body: "Controlla gli indirizzi alla registrazione o dentro il tuo prodotto con l'API REST. Ogni chiamata restituisce uno stato, un punteggio da 0 a 100 e gli indicatori della casella in una sola risposta JSON.",
    },
    {
      title: 'Team di vendita e marketing con CRM di grandi dimensioni',
      body: 'Mantieni accurato un grande database di contatti. Verifica direttamente i contatti di HubSpot, oppure collega Salesforce e altri strumenti tramite Zapier o n8n.',
    },
  ],

  whyTitle: 'Perché i risultati catch-all e SEG contano ad alto volume',
  whyParas: [
    "Uno strumento di verifica standard chiede al server di posta del destinatario se una casella esiste. Un dominio catch-all risponde sì per ogni indirizzo, reale o falso. Un secure email gateway, come Proofpoint, Mimecast o Barracuda, accetta ogni indirizzo all'ingresso e filtra la posta in un secondo momento.",
    'Per questo la maggior parte degli strumenti di verifica segna gli indirizzi catch-all come a rischio o accept-all, e segna come sconosciuti gli indirizzi dietro un gateway. In una lista B2B questi sono spesso indirizzi aziendali, cioè i contatti che i team di vendita vogliono di più.',
    'Con una lista piccola puoi controllare questi contatti a mano. Con un milione di contatti hai due scelte sbagliate. Puoi inviare email a questi contatti e rischiare hard bounce, oppure eliminarli e perdere acquirenti reali.',
    'Giggal.ai controlla anche questi indirizzi e restituisce valido o non valido. Leggi come funziona per la [verifica catch-all](/catch-all-verification) e per gli [indirizzi dietro i secure email gateway](/seg-email-verification).',
  ],

  pricingTitle: 'Prezzi della verifica email enterprise in base al volume',
  pricingIntro:
    'Questi prezzi vengono dal nostro listino pubblico. I piani mensili costano il {monthlyPct}% in meno del prezzo del pacchetto. I piani annuali costano il {yearlyPct}% in meno, e i crediti di tutti e 12 i mesi vengono aggiunti in una sola volta.',
  pricingCols: ['Crediti al mese', 'Pacchetto una tantum', 'Piano mensile', 'Piano annuale, al mese', 'Costo per 1.000 email, piano annuale'],
  customRowLabel: 'Oltre 1.000.000',
  customRowText: 'Piano personalizzato.',
  customRowLink: 'Richiedi un preventivo per volumi',
  pricingNote: 'Prezzi in dollari USA. Ogni piano include la verifica catch-all e SEG. Vedi tutti i pacchetti nella [pagina dei prezzi](/pricing).',

  includedTitle: 'Cosa ricevono gli account ad alto volume',
  includedIntro: 'Ogni funzione è disponibile in ogni piano. Gli account grandi ricevono anche volumi personalizzati, limiti più alti e un pool di IP dedicato.',
  included: [
    {
      title: 'Volume di crediti personalizzato',
      body: 'Piani oltre il listino pubblico, dimensionati sul tuo volume mensile. Dicci il volume e ti proponiamo un prezzo.',
    },
    {
      title: 'Pool di IP dedicato per la verifica',
      body: 'Gli account ad alto volume possono avere un pool separato di indirizzi IP per la verifica, configurato su richiesta.',
    },
    {
      title: 'Limiti di richiesta API più alti',
      body: 'Una chiave API standard consente 300 richieste ogni 15 minuti. Per gli account ad alto volume alziamo questo limite sul tuo account in base al tuo traffico.',
    },
    {
      title: 'Integrazioni',
      body: "Un'integrazione diretta con HubSpot, Zapier, n8n e un server MCP per Claude, ChatGPT, Cursor e VS Code.",
    },
    {
      title: 'I crediti non scadono mai',
      body: 'I crediti restano nel tuo account finché non li usi, in ogni piano. Acquisti una volta e li usi nel corso di mesi o anni.',
    },
    {
      title: 'Più file in blocco alla volta',
      body: "Un account standard può mettere in coda 2 file in blocco alla volta nell'app. Gli account ad alto volume possono elaborare più file in parallelo. Ogni file contiene fino a 50.000 indirizzi.",
    },
  ],
  apiNote: "Vuoi integrare la verifica nel tuo prodotto? Leggi la pagina dell'[API di verifica email](/email-verification-api).",

  stepsTitle: 'Come verificare una grande lista email con Giggal.ai',
  steps: [
    {
      title: 'Prova sui tuoi dati',
      body: 'Crea un account e ricevi 1.000 crediti gratuiti senza carta. Verifica un campione della tua lista reale, compresi i contatti catch-all.',
    },
    {
      title: 'Carica o collega',
      body: "Carica file CSV o Excel, invia job batch tramite l'API oppure verifica i contatti dentro HubSpot.",
    },
    {
      title: 'Leggi i risultati',
      body: 'Ogni riga riceve un risultato valido o non valido, più gli indicatori per gli indirizzi catch-all, usa e getta, di ruolo e di webmail gratuita.',
    },
    {
      title: 'Esporta o sincronizza',
      body: 'Scarica CSV, Excel o JSON, oppure leggi i risultati nelle proprietà Giggal dei contatti in HubSpot.',
    },
  ],

  dataTitle: 'Come trattiamo i tuoi dati',
  dataIntro: 'Prima di firmare, i grandi clienti chiedono spesso come vengono trattate le loro liste. Ecco cosa vale oggi per ogni account.',
  dataItems: [
    "Giggal.ai è gestito da TargetPulse Ltd. La nostra informativa sulla privacy indica la base giuridica del trattamento ai sensi del GDPR.",
    'I dati sono cifrati in transito e a riposo.',
    'I pagamenti con carta passano da Stripe. Non conserviamo i dati delle carte.',
    "Conserviamo i dati personali solo per il tempo necessario agli scopi indicati nell'informativa sulla privacy. Poi li eliminiamo o li rendiamo anonimi.",
    'Se il tuo team di sicurezza ha un questionario, invialo con il modulo di preventivo qui sotto.',
  ],
  dataNote: "Tutti i dettagli sono nell'[informativa sulla privacy](/privacy-policy).",

  quoteTitle: 'Richiedi un preventivo per il tuo volume di email',
  quoteIntro: 'Dicci quante email verifichi ogni mese e come lavori. Ti rispondiamo via email con un piano e un prezzo.',
  quoteItems: [
    'Prezzi personalizzati oltre 1 milione di crediti al mese',
    'Limiti API più alti e più file in blocco alla volta',
    'Pool di IP dedicato per la verifica, su richiesta',
    'Una configurazione per file in blocco, API o HubSpot',
    'Risposte per il tuo team di sicurezza',
  ],

  faqTitle: 'Domande sulla verifica email enterprise',
  faqs: [
    {
      q: "Cos'è la verifica email enterprise?",
      a: 'È la verifica email per volumi grandi e regolari, spesso centinaia di migliaia o milioni di indirizzi al mese. Di solito include prezzi personalizzati, accesso API su larga scala e un contatto diretto presso il fornitore.',
    },
    {
      q: 'Quanto costa la verifica email ad alto volume con Giggal.ai?',
      a: 'Un pacchetto da 1.000.000 di crediti costa {pay} con un acquisto una tantum. Con il piano annuale, lo stesso volume mensile costa {yearMonthly} al mese, cioè {perThousand} ogni 1.000 email. Oltre 1 milione di crediti al mese ti proponiamo un prezzo personalizzato.',
    },
    {
      q: 'Gli indirizzi catch-all e quelli protetti da SEG costano di più?',
      a: "No. Nell'app e nei controlli API singoli ogni indirizzo costa 1 credito, compresi gli indirizzi catch-all, accept-all e protetti da SEG. Nei job batch dell'API gli indirizzi catch-all vengono controllati in un secondo job, a 1 credito per ogni indirizzo catch-all.",
    },
    {
      q: "Possiamo verificare grandi liste tramite l'API?",
      a: "Sì. L'API REST accetta job batch fino a 50.000 indirizzi ciascuno. Invii un job con una sola chiamata e ne controlli lo stato finché non è completato. Sono disponibili anche i controlli singoli in tempo reale.",
    },
    {
      q: "Quali sono i limiti di richiesta dell'API?",
      a: "Una chiave API standard consente 300 richieste ogni 15 minuti. Può anche creare 30 job batch ed eseguire 600 controlli dello stato dei job ogni 15 minuti. Ogni job batch contiene fino a 50.000 indirizzi. Per gli account ad alto volume alziamo il limite di richieste sull'account in base al tuo traffico.",
    },
    {
      q: 'Quanti file in blocco possiamo caricare alla volta?',
      a: "Un account standard può mettere in coda 2 file in blocco alla volta nell'app, con fino a 50.000 indirizzi per file. Gli account ad alto volume possono elaborare più file insieme. I job batch inviati tramite l'API hanno un limite separato di 30 job ogni 15 minuti.",
    },
    {
      q: 'I crediti scadono?',
      a: 'No. I crediti restano nel tuo account finché non li usi, con i pacchetti una tantum, i piani mensili e i piani annuali.',
    },
    {
      q: 'Possiamo provare Giggal.ai prima di acquistare un piano a volume?',
      a: 'Sì. Ogni nuovo account riceve 1.000 crediti gratuiti senza carta, e funzionano sui file in blocco. Usali su un campione della tua lista.',
    },
    {
      q: 'Offrite un pool di IP dedicato per la verifica?',
      a: 'Sì, per gli account ad alto volume, su richiesta. Indicalo nel modulo di preventivo e lo includiamo nel tuo piano.',
    },
  ],

  ctaHeadline: 'Prova prima Giggal.ai sulla tua lista',
  ctaSupporting: '1.000 crediti gratuiti, senza carta. Funzionano sui file in blocco.',
  ctaButton: 'Inizia con 1.000 crediti gratuiti',

  form: {
    name: 'Nome *',
    email: 'Email di lavoro *',
    company: 'Azienda *',
    volume: 'Volume mensile *',
    volumeChoose: 'Scegli una fascia',
    volumes: [
      'Meno di 100.000 email al mese',
      'Da 100.000 a 500.000 email al mese',
      'Da 500.000 a 1 milione di email al mese',
      'Da 1 milione a 5 milioni di email al mese',
      'Più di 5 milioni di email al mese',
    ],
    team: 'Il tuo team *',
    teamChoose: "Scegli un'opzione",
    teams: [
      'Agenzia di lead generation o cold email',
      'Fornitore di dati B2B o database di lead',
      'Piattaforma SaaS (controlli alla registrazione o verifica integrata)',
      'Team di vendita o marketing',
      'Altro',
    ],
    verifier: 'Strumento di verifica email attuale',
    verifierPlaceholder: 'Per esempio, nessuno o un altro strumento',
    tools: 'CRM o strumento di invio',
    toolsPlaceholder: 'Per esempio, HubSpot o Salesforce',
    notes: 'Di cosa hai bisogno?',
    notesPlaceholder: 'Limiti API più alti, più file in blocco alla volta, un pool di IP dedicato, fatturazione annuale',
    submit: 'Richiedi un preventivo',
    sending: 'Invio in corso',
    error: 'Il modulo non è stato inviato. Riprova oppure usa la pagina dei contatti.',
    sentTitle: 'Grazie, abbiamo ricevuto la tua richiesta',
    sentBody: 'Ti risponderemo via email con un piano per il tuo volume. Puoi iniziare subito i test con 1.000 crediti gratuiti.',
  },
}
