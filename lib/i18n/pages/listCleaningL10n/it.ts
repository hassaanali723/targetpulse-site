import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Italian additions to the email list cleaning page (December 2026 update).
// Merged over the it block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the it block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Servizio di verifica per liste email di grandi dimensioni',
  largeParas: [
    'Ogni file che carichi può contenere fino a 50.000 indirizzi. Un account standard può mettere in coda 2 file alla volta, quindi una lista di 500.000 contatti si carica in 10 file. I risultati arrivano per singolo file e puoi scaricare ognuno in CSV, Excel o JSON.',
    "Per le liste che cambiano ogni giorno, usa l'API invece dei file. Un job batch contiene fino a 50.000 indirizzi, e una chiave API standard può avviare 30 job batch ogni 15 minuti.",
    'Con volumi alti il prezzo per indirizzo scende. Un pacchetto da 1.000.000 di crediti costa 680 $. Con il piano annuale, lo stesso volume mensile costa 408 $ al mese, cioè circa 0,41 $ ogni 1.000 email.',
    "Pulisci più di 1 milione di email al mese, o gestisci un'agenzia o un'azienda di dati? I nostri piani di [verifica email enterprise](/enterprise) aggiungono prezzi personalizzati per volume, limiti API più alti, più file alla volta e un pool di IP dedicato per la verifica.",
  ],

  chooseTitle: 'Come scegliere il miglior servizio di pulizia lista email',
  chooseIntro:
    "Ogni servizio di pulizia lista email dichiara un'alta precisione. Questi sette controlli mostrano le differenze reali. Prima di acquistare, prova due o tre servizi sullo stesso campione della tua lista.",
  chooseCols: ['Cosa controllare', 'Perché conta', 'Giggal.ai'],
  chooseRows: [
    ['Risultati sui catch-all', 'Nelle liste B2B molti indirizzi si trovano su domini catch-all. Un servizio che li segna come a rischio ti costringe a indovinare.', 'Valido o non valido su ogni indirizzo catch-all'],
    ['Risultati dietro i gateway di sicurezza', 'Proofpoint, Mimecast e gateway simili nascondono la casella. Molti servizi restituiscono "sconosciuta" per questi indirizzi.', 'Valido o non valido, con 15 gateway rilevati'],
    ['Prezzo per indirizzo al tuo volume', 'Confronta il costo per le dimensioni reali della tua lista, non per il pacchetto più piccolo.', 'Da 0,0017 $ fino a 0,0007 $ per credito'],
    ['Costo extra per gli indirizzi difficili', 'Alcuni servizi chiedono più crediti per i controlli catch-all.', '1 credito per ogni indirizzo'],
    ['Scadenza dei crediti', 'Se i crediti scadono, devi acquistarne di nuovi per la lista successiva.', 'I crediti non scadono mai'],
    ['Dimensione e formati dei file', "Le liste grandi richiedono file grandi o un'API.", "CSV o Excel fino a 50.000 indirizzi per file, più un'API"],
    ['Prova gratuita', 'Dovresti fare un test sui tuoi dati prima di pagare.', '1.000 crediti gratuiti, senza carta'],
  ],

  removesRows: [
    {
      result: 'Non valida',
      meaning: 'La casella o il dominio non esiste. Un invio a questo indirizzo causa un hard bounce.',
      action: 'Rimuovi',
    },
    {
      result: 'Usa e getta',
      meaning: 'Una casella temporanea di un servizio come Mailinator o 10MinuteMail. Presto non esisterà più.',
      action: 'Rimuovi',
    },
    {
      result: 'Di ruolo',
      meaning: 'Una casella condivisa come info@, vendite@ o supporto@. Raramente appartiene a chi prende le decisioni.',
      action: "Rimuovi per l'outreach, tieni per le liste di supporto",
    },
    {
      result: 'Duplicata',
      meaning: 'Lo stesso indirizzo compare più di una volta.',
      action: 'Tieni una copia',
    },
    {
      result: 'Catch-all, risolta',
      meaning: 'Il dominio accetta qualsiasi indirizzo. Giggal controlla la casella che c\'è dietro.',
      action: 'Tieni se valida, rimuovi se non valida',
    },
    {
      result: 'Webmail gratuita',
      meaning: 'Un indirizzo personale Gmail, Outlook o Yahoo, non un indirizzo di lavoro.',
      action: "Tieni per le liste B2C, rivedi per l'outreach B2B",
    },
  ],

  faqs: [
    {
      q: 'Cosa fa un servizio di pulizia lista email?',
      a: "Controlla ogni indirizzo della tua lista e rimuove quelli che rimbalzerebbero o danneggerebbero la consegna: indirizzi non validi, usa e getta, duplicati e di ruolo. Giggal risolve anche gli indirizzi catch-all come validi o non validi invece di segnarli come a rischio.",
    },
    {
      q: 'Quanto costa pulire una lista email?',
      a: 'Un credito per indirizzo, controlli catch-all inclusi. 10.000 indirizzi costano 9,90 $ e i primi 1.000 crediti sono gratuiti. I crediti non scadono mai.',
    },
    {
      q: 'Posso pulire la mia lista email gratis?',
      a: 'Sì, fino a 1.000 indirizzi. Ogni nuovo account riceve 1.000 crediti gratuiti, senza carta, e non scadono mai. Dopo, 10.000 indirizzi costano 9,90 $.',
    },
    {
      q: 'Quanto tempo richiede la pulizia di una lista email?',
      a: 'La maggior parte delle liste è pronta in pochi minuti.',
    },
    {
      q: "I miei contatti riceveranno un'email?",
      a: 'No. I controlli parlano con il server di posta di destinazione e si fermano prima che venga inviato qualsiasi messaggio. I tuoi contatti non vedono nulla.',
    },
    {
      q: 'Cosa succede agli indirizzi catch-all?',
      a: 'Ognuno viene controllato e restituito come valido o non valido, per lo stesso credito. Tieni i contatti reali e scarti quelli morti.',
    },
    {
      q: 'Quali file posso caricare?',
      a: 'CSV o Excel, fino a 50.000 indirizzi per file. Scarichi la lista pulita in formato CSV.',
    },
    {
      q: "L'email scrubbing è la stessa cosa della pulizia lista email?",
      a: "Sì. Email scrubbing, pulizia delle liste e igiene delle liste email descrivono lo stesso lavoro: rimuovere gli indirizzi che non riceveranno la tua posta.",
    },
    {
      q: 'Potete pulire una lista di 1 milione di email?',
      a: "Sì. Caricala in file da massimo 50.000 indirizzi, oppure inviala tramite l'API in job batch della stessa dimensione. Per più di 1 milione di email al mese, vedi i nostri piani enterprise per prezzi a volume e limiti più alti.",
    },
    {
      q: 'Qual è il miglior servizio di pulizia lista email?',
      a: 'Il migliore è quello che dà risultati chiari sulla tua lista a un prezzo adatto al tuo volume. Controlla come gestisce gli indirizzi catch-all e quelli dietro i gateway, se i crediti scadono e quanto costa per le dimensioni della tua lista. Poi prova due o tre servizi sullo stesso campione.',
    },
  ],
}
