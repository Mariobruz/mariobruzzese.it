/**
 * faqCatalogo.js — domande frequenti della pagina /corsi-sicurezza.
 *
 * Usato dalla pagina (React) e da scripts/prerender.js per i dati strutturati
 * FAQPage. Niente import: il prerender lo carica così com'è.
 * I fatti vengono dalla tabella delle durate (modalitaErogazione.js) e dal
 * catalogo: se cambiano lì, vanno riallineati qui.
 */

/** Le tre domande che la pagina mostrava già nella sezione «Modalità e attestati». */
export const DOMANDE_MODALITA = [
  { domanda: 'Come si svolgono i corsi?', risposta: 'In e-learning asincrono: si seguono da computer, tablet o telefono, negli orari che decidi tu, senza aula e senza trasferte. Puoi iscrivere in una volta sola tutti i dipendenti da formare.' },
  { domanda: 'L’attestato ha validità?', risposta: 'Sì. I corsi sono realizzati in convenzione con O.P.N. Italia Lavoro, in conformità al D.Lgs. 81/2008 e all’Accordo Stato-Regioni del 17 aprile 2025. L’attestato indica come soggetto formatore O.P.N. Italia Lavoro – CNL – EBAFoS ed è verificabile tramite QR code sul sito opnitalialavoro.it.' },
  { domanda: 'È previsto un aggiornamento?', risposta: 'Sì: la formazione va aggiornata periodicamente e in catalogo trovi i corsi di aggiornamento per ogni figura. Nella pagina «Durate e scadenze» c’è la periodicità di ciascun corso secondo l’Accordo Stato-Regioni 2025.' },
];

/** Fascia di prezzo del catalogo, calcolata dai corsi in vendita. */
export const fasciaPrezzi = (corsi) => {
  const prezzi = corsi.map((c) => c.prezzo).filter((p) => typeof p === 'number');
  return { min: Math.min(...prezzi), max: Math.max(...prezzi) };
};

/** Le domande sui corsi di sicurezza sul lavoro in generale (prezzi dal catalogo). */
export const domandeCorsiSicurezza = (corsi) => {
  const { min, max } = fasciaPrezzi(corsi);
  return [
    {
      domanda: 'Quali corsi di sicurezza sul lavoro sono obbligatori?',
      risposta: 'Ogni lavoratore deve seguire la formazione generale (4 ore) e la formazione specifica, che dura 4, 8 o 12 ore secondo il livello di rischio dell’attività. Hanno poi un corso proprio preposti, dirigenti, datore di lavoro, RSPP e ASPP, RLS e addetti alle emergenze (antincendio e primo soccorso).',
    },
    {
      domanda: 'Quanto costa un corso di sicurezza sul lavoro online?',
      risposta: `Nel nostro catalogo i corsi online vanno da ${min} € a ${max} € a partecipante, prezzo finale. Il prezzo di ogni corso è indicato nella sua scheda e si paga online al momento dell’iscrizione.`,
    },
    {
      domanda: 'Un corso di sicurezza sul lavoro online è valido?',
      risposta: 'Sì, per i corsi che l’Accordo Stato-Regioni 2025 consente in e-learning: formazione generale, formazione specifica a rischio basso, aggiornamento dei lavoratori, dirigenti, datore di lavoro, modulo A di RSPP e ASPP e i rispettivi aggiornamenti. Per l’RLS decide il contratto collettivo. I preposti seguono il corso in aula o in videoconferenza; antincendio e primo soccorso si fanno in presenza (per l’antincendio solo la parte teorica può essere in videoconferenza).',
    },
    {
      domanda: 'Ogni quanto vanno rinnovati i corsi di sicurezza?',
      risposta: 'La formazione generale dei lavoratori non scade. La formazione specifica si aggiorna con 6 ore ogni 5 anni, come quella di dirigenti e datore di lavoro; i preposti fanno 6 ore ogni 2 anni e l’RLS si aggiorna ogni anno. Le scadenze di tutti i corsi sono nella pagina «Durate e scadenze».',
    },
  ];
};
