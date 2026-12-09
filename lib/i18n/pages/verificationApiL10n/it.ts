import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Italian additions to the email verification API page (December 2026 update).
// Merged over the it block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the it block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'API di verifica email per piattaforme e fornitori di dati',
  platformsIntro:
    "Alcuni team inviano milioni di indirizzi tramite l'API: fornitori di dati B2B, database di lead, piattaforme SaaS e agenzie che verificano liste per i clienti. Ecco cosa offre l'API per verificare le email a questi volumi.",
  platformsCards: [
    {
      title: 'Job batch ad alto volume',
      body: 'Un job batch contiene fino a 50.000 indirizzi. Una chiave API standard può creare 30 job batch ogni 15 minuti, cioè fino a 1,5 milioni di indirizzi in ogni finestra.',
    },
    {
      title: 'Limiti API più alti su richiesta',
      body: 'Il limite generale è di 300 richieste ogni 15 minuti per account. Per gli account ad alto volume alziamo questo limite sul tuo account. Il tuo codice non cambia.',
    },
    {
      title: 'Verifica i dati prima di venderli',
      body: 'I fornitori di dati possono verificare i record prima di ogni consegna o aggiornamento. I contatti catch-all e dietro gateway ricevono un risultato valido o non valido, così gli acquirenti non ricevono tante righe a rischio.',
    },
    {
      title: 'Verifica dentro il tuo prodotto',
      body: "Le piattaforme SaaS possono chiamare l'API di controllo email dal loro backend quando gli utenti importano contatti o si registrano. Ogni risultato arriva in JSON con uno stato, un punteggio e gli indicatori.",
    },
    {
      title: 'Prezzi a volume',
      body: 'Un pacchetto da 1.000.000 di crediti costa 680 $. Con il piano annuale, lo stesso volume mensile costa 408 $ al mese. Oltre 1 milione di crediti al mese ti proponiamo un prezzo personalizzato.',
    },
    {
      title: 'Rivendita e white label su accordo',
      body: 'I nostri termini di servizio non consentono di rivendere la verifica senza autorizzazione. Se vuoi rivenderla o offrirla con il tuo marchio, contattaci prima e concordiamo le condizioni.',
    },
  ],
  platformsNote: 'Ottieni prezzi a volume, limiti più alti e un pool di IP dedicato per la verifica nella pagina della [verifica email enterprise](/enterprise).',

  faqs: [
    {
      q: 'Esiste un\'API di verifica email gratuita?',
      a: 'Sì. Ogni nuovo account riceve subito 1.000 crediti gratuiti alla registrazione, senza carta di credito. Puoi generare una chiave API nella dashboard sviluppatore e iniziare subito a inviare richieste di verifica. I crediti gratuiti non scadono mai e danno accesso completo a tutti gli endpoint, compresi il controllo completo della casella e la risoluzione approfondita dei catch-all.',
    },
    {
      q: 'Come fa l\'API a controllare un indirizzo senza inviare un\'email?',
      a: 'L\'API controlla se la casella esiste. Esegue lookup DNS e MX, si collega al server di posta di destinazione e controlla se quella casella esiste e può ricevere posta. La connessione viene chiusa in modo pulito prima che venga trasmesso qualsiasi messaggio, quindi il destinatario non riceve mai un\'email.',
    },
    {
      q: 'Come vengono gestiti gli indirizzi catch-all?',
      a: 'Sui domini catch-all un server di posta standard dichiara accettabile ogni indirizzo, e per questo gli strumenti comuni restituiscono "a rischio" o "sconosciuta". Giggal controlla se la casella esiste e restituisce un risultato valido o non valido con un catch_all_score da 0 a 100, così non scarti contatti reali.',
    },
    {
      q: 'Cosa significa "sconosciuta" e mi viene addebitato?',
      a: 'Lo stato "sconosciuta" compare quando il server di posta di destinazione non dà una risposta chiara entro il nostro tempo limite, di solito per un greylisting aggressivo o per interruzioni temporanee del server. Non paghi mai le risposte non conclusive: i crediti usati per qualsiasi verifica con stato sconosciuto tornano in automatico sul saldo del tuo account.',
    },
    {
      q: 'Quante email posso verificare per richiesta?',
      a: 'Le richieste di verifica singola controllano un\'email per chiamata, in modo sincrono e con una risposta JSON diretta. Per le liste, il nostro endpoint in blocco accetta fino a 50.000 indirizzi email per job, in modo asincrono. Puoi seguire l\'avanzamento con il polling del job e recuperare i risultati paginati quando l\'elaborazione è finita.',
    },
    {
      q: "L'API di verifica email può gestire milioni di email?",
      a: "Sì. Inviale come job batch da massimo 50.000 indirizzi ciascuno. Una chiave API standard può creare 30 job batch ogni 15 minuti. Per volumi più grandi o costanti, alziamo il limite di richieste sul tuo account e ti proponiamo prezzi a volume.",
    },
    {
      q: 'Posso verificare le email da Claude, ChatGPT o Cursor?',
      a: 'Sì. Giggal.ai gestisce un server MCP (Model Context Protocol) remoto ufficiale su https://mcp.giggal.ai/mcp. Claude e ChatGPT si collegano al server tramite OAuth, senza chiave API. Per i flussi di sviluppo locali in Cursor, VS Code e altri client, puoi configurare il server locale giggal-mcp con la tua chiave API e verificare gli indirizzi direttamente dal tuo editor.',
    },
    {
      q: 'Che differenza c\'è tra un\'API di verifica email e un\'API di validazione email?',
      a: 'Un\'API di verifica email controlla se una casella esiste davvero: comunica direttamente con i server di posta di destinazione, controlla i record DNS e risolve gli indirizzi catch-all in liste commerciali e database di clienti. Un\'API di validazione email si concentra sui controlli in tempo reale nei moduli di iscrizione: verifica il formato, riconosce i domini usa e getta e blocca gli account falsi all\'invio del modulo. Se devi proteggere dei moduli, scopri la nostra API di validazione email.',
    },
    {
      q: 'Cosa cercare in un\'API di verifica email?',
      a: 'Cerca tre cose: una vera risoluzione dei catch-all, per non perdere fino al 30% dei tuoi contatti B2B nel gruppo "a rischio"; regole di addebito chiare, con rimborso automatico dei risultati sconosciuti; e un prezzo chiaro per verifica, senza costi ricorrenti nascosti né minimi mensili.',
    },
  ],
}
