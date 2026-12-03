/**
 * guide.js — contenuti delle guide sulla formazione finanziata.
 *
 * Sorgente unica: la usano sia le pagine React (GuidaPagina, GuideIndice) sia
 * il prerender (pages.js), che mette tutto il testo nell'HTML statico.
 *
 * Formattazione minima nei testi: **grassetto** e [testo](/percorso).
 * Ogni dato riporta la fonte in fondo alla guida. Verificati a dicembre 2026.
 */

const AGGIORNATA = 'dicembre 2026';

const guide = [
  {
    slug: 'fondi-interprofessionali',
    titolo: 'Fondi interprofessionali: cosa sono, come si aderisce e come si usano',
    breve: 'Cosa sono i fondi, da dove arrivano le risorse, come si aderisce in UniEmens e quali strade ci sono per finanziare i corsi.',
    titoloSeo: 'Fondi Interprofessionali: Cosa Sono e Come Aderire (Guida 2026)',
    descrizione:
      'Fondi interprofessionali spiegati semplice: lo 0,30% che l’azienda versa già all’INPS, come si aderisce in UniEmens, Conto Formazione e Avvisi.',
    intro:
      'Ogni azienda con dipendenti versa già, insieme ai contributi, una quota destinata alla formazione continua. Aderendo a un fondo interprofessionale quella quota non va persa: torna disponibile per formare il personale. Ecco come funziona, passo per passo.',
    inBreve: [
      'La quota è lo **0,30% delle retribuzioni**: si paga comunque, che l’azienda aderisca a un fondo o no.',
      'Aderire **non costa nulla in più**: si indica il codice del fondo nella denuncia UniEmens.',
      'L’adesione resta valida **fino a revoca**, senza rinnovi.',
      'Le risorse si usano con il **Conto Formazione** o partecipando agli **Avvisi** del fondo.',
    ],
    sezioni: [
      {
        titolo: 'Cosa sono i fondi interprofessionali',
        blocchi: [
          'I fondi paritetici interprofessionali sono organismi nazionali previsti dall’**art. 118 della legge 388/2000**. Nascono da accordi tra organizzazioni dei datori di lavoro e sindacati, hanno organi composti in modo paritetico e finanziano la formazione continua dei lavoratori dipendenti delle aziende che vi aderiscono.',
          'Il Ministero del Lavoro autorizza i fondi, ne vigila la gestione e ne pubblica l’elenco: oggi sono una ventina, alcuni generalisti e altri dedicati a settori o ai dirigenti. Tra i più conosciuti ci sono FonARCom, Fondimpresa, For.Te., Fon.Coop e FondArtigianato.',
        ],
      },
      {
        titolo: 'Da dove arrivano i soldi: lo 0,30%',
        blocchi: [
          'Le risorse vengono dal **contributo integrativo dello 0,30%** sulle retribuzioni previsto dall’art. 25 della legge 845/1978. È compreso nel contributo per la disoccupazione involontaria che l’azienda versa già all’INPS ogni mese.',
          'Se l’azienda aderisce a un fondo, l’INPS gli trasferisce lo 0,30% versato e il fondo lo mette a disposizione per la formazione dei dipendenti. Se non aderisce, paga esattamente lo stesso importo, ma non può usarlo per formare il proprio personale.',
          'Per questo l’adesione è gratuita: non è un contributo nuovo, è la scelta di dove far andare una quota che si paga in ogni caso.',
        ],
      },
      {
        titolo: 'Come si aderisce',
        blocchi: [
          'L’adesione si fa nel flusso **UniEmens**, nella sezione “Fondi interprofessionali” della denuncia aziendale. Di solito se ne occupa il consulente del lavoro o l’ufficio paghe.',
          {
            ol: [
              'Si sceglie il fondo e si inserisce il suo codice: ad esempio **FARC** per FonARCom, FIMA per Fondimpresa, FITE per For.Te.',
              'Si indica il numero dei dipendenti interessati (operai, impiegati e quadri; i dirigenti hanno fondi e codici a parte).',
              'Se l’azienda ha più matricole INPS, la scelta va ripetuta su tutte le matricole attive.',
            ],
          },
          'L’adesione ha effetto dal periodo di paga in cui viene indicata e resta valida finché l’azienda non la revoca: non va rinnovata ogni anno.',
        ],
      },
      {
        titolo: 'Come si usano le risorse: Conto Formazione e Avvisi',
        blocchi: [
          'Ogni fondo ha regole proprie, ma quasi tutti prevedono due strade.',
          {
            ul: [
              '**Conto Formazione**: il fondo accantona su un conto intestato all’azienda una parte di quanto ha versato. L’azienda presenta un piano su misura quando le serve, entro i tempi di scadenza delle risorse. In diversi fondi è riservato alle aziende sopra una certa dimensione o si usa in forma aggregata con altre imprese.',
              '**Avvisi**: bandi periodici finanziati con le risorse comuni del fondo, aperti anche alle micro e piccole imprese. Hanno importi massimi per azienda, scadenze o sportelli e rientrano nella disciplina degli aiuti di Stato (spesso nel regime “de minimis”).',
            ],
          },
          'Come funzionano in concreto, con importi e scadenze, lo vedi nella [guida a FonARCom](/guide/fonarcom).',
        ],
      },
      {
        titolo: 'Chi può essere formato e con quali corsi',
        blocchi: [
          'I destinatari sono i dipendenti per cui l’azienda versa lo 0,30%: a tempo indeterminato e determinato, apprendisti, stagionali, lavoratori in cassa integrazione. Di norma restano esclusi titolari, amministratori, collaboratori, partite IVA e stagisti.',
          'I temi finanziabili sono ampi: competenze tecniche e digitali, lingue, qualità, gestione, sicurezza. La **formazione obbligatoria sulla sicurezza** dipende dal fondo e dal singolo strumento: alcuni Avvisi la ammettono con condizioni precise (ad esempio in orario di lavoro e con attestati conformi alla norma), altri la escludono.',
          'Trovi esempi di percorsi nel [catalogo dei corsi finanziabili](/formazione-finanziata).',
        ],
      },
      {
        titolo: 'Da dove partire',
        blocchi: [
          {
            ol: [
              'Verifica nella denuncia UniEmens se l’azienda aderisce già a un fondo e a quale.',
              'Se non aderisce, scegli il fondo più adatto al settore e alle dimensioni e comunica il codice al consulente del lavoro.',
              'Chiedi al fondo, o a chi ti segue, quante risorse hai maturato e quali Avvisi sono aperti.',
              'Definisci i fabbisogni formativi e progetta il piano.',
            ],
          },
          'Se vuoi, [la verifica la facciamo insieme](/formazione-finanziata): controlliamo fondo e risorse disponibili e ti proponiamo lo strumento più adatto. Il piano viene poi presentato e gestito con un ente di formazione che ha i requisiti richiesti dal fondo.',
        ],
      },
    ],
    faq: [
      {
        d: 'L’adesione a un fondo interprofessionale costa qualcosa?',
        r: 'No. Lo 0,30% si paga comunque all’INPS: aderendo, l’azienda sceglie solo di destinarlo a un fondo per formare i propri dipendenti.',
      },
      {
        d: 'Ogni quanto va rinnovata l’adesione?',
        r: 'Mai: l’adesione indicata in UniEmens resta valida fino a quando l’azienda non la revoca.',
      },
      {
        d: 'Anche una piccola azienda può usare i fondi?',
        r: 'Sì. Le micro e piccole imprese partecipano soprattutto agli Avvisi del fondo, che prevedono un contributo massimo per azienda in base al numero dei dipendenti.',
      },
      {
        d: 'Si può cambiare fondo?',
        r: 'Sì, in qualsiasi momento: si revoca il fondo attuale e si indica il nuovo nella stessa denuncia UniEmens. I dettagli sono nella guida sul cambio di fondo.',
      },
    ],
    fonti: [
      { nome: 'Ministero del Lavoro — Fondi paritetici interprofessionali per la formazione continua', url: 'https://www.lavoro.gov.it/temi-e-priorita/orientamento-e-formazione/focus/fondi-alle-imprese-la-formazione-continua/pagine' },
      { nome: 'INPS — circolare n. 107 del 1° ottobre 2009', url: 'https://servizi2.inps.it/CircolariZIP/Circolare%20numero%20107%20del%2001-10-2009.pdf' },
      { nome: 'INPS — circolare n. 130 del 28 dicembre 2009', url: 'https://servizi2.inps.it/CircolariZIP/Circolare%20numero%20130%20del%2028-12-2009.pdf' },
    ],
    correlati: ['fonarcom', 'cambiare-fondo-interprofessionale'],
  },

  {
    slug: 'fonarcom',
    titolo: 'FonARCom: come funziona, Conto Formazione e Avvisi',
    breve: 'Chi può attivare il Conto Formazione, quanto viene accantonato, quando scadono le risorse e come funzionano gli Avvisi per le piccole imprese.',
    titoloSeo: 'FonARCom: Conto Formazione, Avvisi e Come Funziona (2026)',
    descrizione:
      'Guida a FonARCom: come aderire (codice FARC), chi può attivare il Conto Formazione, scadenza delle risorse, Avvisi e voucher per micro e piccole imprese.',
    intro:
      'FonARCom è uno dei fondi interprofessionali più diffusi tra le piccole e medie imprese. Qui trovi, in breve, come si aderisce, come funziona il Conto Formazione e cosa offrono gli Avvisi, secondo i regolamenti in vigore.',
    inBreve: [
      'Per aderire si indica il codice **FARC** nella denuncia UniEmens.',
      'Il **Conto Formazione Aziendale** è riservato alle medie e grandi imprese; le piccole possono usarlo in forma aggregata.',
      'Sul conto viene accantonato il **90%** di quanto l’INPS trasferisce al fondo per l’azienda.',
      'Le risorse vanno impegnate entro il **31 dicembre del terzo anno** successivo al versamento.',
      'Le micro e piccole imprese accedono soprattutto agli **Avvisi**, come i voucher a catalogo.',
    ],
    sezioni: [
      {
        titolo: 'Come si aderisce a FonARCom',
        blocchi: [
          'Come per tutti i fondi interprofessionali, l’adesione si fa nella denuncia UniEmens, sezione “Fondi interprofessionali”, indicando il codice **FARC** e il numero dei dipendenti. Non ci sono costi aggiuntivi: al fondo va lo 0,30% che l’azienda versa già all’INPS. Se l’azienda aderisce a un altro fondo, va prima revocato quello (vedi la [guida al cambio di fondo](/guide/cambiare-fondo-interprofessionale)).',
          'Le regole generali sono spiegate nella [guida ai fondi interprofessionali](/guide/fondi-interprofessionali).',
        ],
      },
      {
        titolo: 'Il Conto Formazione: chi può usarlo',
        blocchi: [
          'FonARCom prevede tre forme di conto:',
          {
            ul: [
              '**Conto Formazione Aziendale (CFA)**: per la singola azienda. È riservato alle medie e grandi imprese secondo la definizione europea (Reg. UE 651/2014); per le aziende con più di 500 dipendenti viene attivato d’ufficio.',
              '**Conto Formazione Aggregato**: più aziende mettono insieme i propri conti con un accordo scritto. Una piccola impresa può attivare un conto solo per aggregarlo, purché nell’aggregazione ci sia almeno una media o grande impresa.',
              '**Conto Formazione di Rete**: per reti di imprese, consorzi o franchising che insieme contano almeno 500 dipendenti.',
            ],
          },
          'Sul conto viene accantonato il **90%** di quanto l’INPS versa al fondo per l’azienda, al netto dei prelievi di legge. Il contributo richiesto con un piano non può superare le risorse maturate più quelle stimate per i 12 mesi successivi: l’eventuale costo in eccesso resta a carico dell’azienda.',
        ],
      },
      {
        titolo: 'Come si attiva e come si presenta un piano',
        blocchi: [
          {
            ol: [
              'L’azienda invia via PEC la richiesta di attivazione, firmata dal legale rappresentante e con la visura camerale. Il fondo risponde entro 10 giorni lavorativi e fornisce le credenziali della piattaforma FARC Interattivo.',
              'Il piano formativo si può presentare in qualsiasi momento dell’anno, dopo aver verificato le risorse disponibili.',
              'Il piano viene condiviso con le parti sociali del fondo e poi presentato sulla piattaforma con la documentazione richiesta (tra cui visura e DURC).',
              'Il fondo approva e comunica l’esito via PEC. Le attività si svolgono entro 12 mesi dall’approvazione e il rendiconto, certificato da un revisore, si presenta entro 3 mesi dalla chiusura.',
            ],
          },
          'Secondo il regolamento del fondo, il Conto Formazione non rientra nella disciplina degli aiuti di Stato: è una redistribuzione delle risorse versate dall’azienda.',
        ],
      },
      {
        titolo: 'Quando scadono le risorse',
        blocchi: [
          'Le risorse del conto vanno utilizzate entro il **31 dicembre del terzo anno successivo** a quello in cui l’INPS le ha trasferite. Esempio del regolamento: i versamenti del 2022 scadevano il 31 dicembre 2025.',
          'Per non perderle basta presentare entro quella data un piano che le impegni. Le risorse non impegnate vengono spostate sugli Avvisi e non tornano più sul conto dell’azienda.',
        ],
      },
      {
        titolo: 'Gli Avvisi: la strada per micro e piccole imprese',
        blocchi: [
          'Gli Avvisi sono bandi finanziati con le risorse comuni del fondo. Ogni Avviso stabilisce chi può partecipare, i temi, i massimali e le scadenze. Due esempi del 2026:',
          {
            ul: [
              '**Avviso 04/2026 “Voucher Azienda”**: finanzia la partecipazione dei dipendenti a corsi a catalogo acquistati sul mercato. Dotazione di 800.000 euro, a sportello fino a esaurimento delle risorse, con invio dei piani entro il 28 maggio 2027. Il contributo massimo va da 1.200 euro (aziende da 1 a 9 dipendenti) e 1.500 euro (da 10 a 49) fino a 6.500 euro oltre i 500 dipendenti. Non sono finanziabili i corsi erogati dall’azienda stessa e il contributo rientra nel regime “de minimis”.',
              '**Avviso 01/2026 “Piani Quadro”**: piani presentati da enti di formazione accreditati, con massimali per azienda da 10.000 euro (microimpresa) a 25.000 euro (grande impresa). Le scadenze di questa edizione sono chiuse, ma dà l’idea di come funzionano gli Avvisi più ampi.',
            ],
          },
          'Prima di partire conviene sempre verificare sul sito del fondo che l’Avviso sia ancora aperto e che ci siano risorse.',
        ],
      },
      {
        titolo: 'Formazione sulla sicurezza con FonARCom',
        blocchi: [
          'La sicurezza e la prevenzione nei luoghi di lavoro sono tra le tematiche prioritarie del Conto Formazione. Per i corsi obbligatori il fondo chiede che il percorso rispetti la normativa, che ogni corso normato sia un progetto a sé (ad esempio antincendio e primo soccorso separati), che si svolga in orario di lavoro e che rilasci attestati conformi.',
          'Negli Avvisi dipende dal bando: l’Avviso 04/2026 ammette i percorsi normati con queste condizioni, mentre l’Avviso 01/2026 esclude la formazione per adeguamento alla normativa.',
          'I [corsi E-learning 81/08](/corsi-sicurezza) che vendiamo online sono invece a pagamento e non passano dai fondi.',
        ],
      },
      {
        titolo: 'Chi può partecipare ai corsi',
        blocchi: [
          'Possono partecipare i dipendenti per cui l’azienda versa lo 0,30%, compresi apprendisti, lavoratori stagionali e in cassa integrazione. Sono esclusi collaboratori, amministratori, titolari di partita IVA, stagisti e tirocinanti. L’azienda deve restare aderente al fondo per tutta la durata del piano.',
          'Vuoi sapere quante risorse hai su FonARCom e quale strada conviene? [Richiedi una verifica](/formazione-finanziata): ti rispondiamo con le opzioni concrete per la tua azienda.',
        ],
      },
    ],
    faq: [
      {
        d: 'Qual è il codice di FonARCom in UniEmens?',
        r: 'FARC. Si inserisce nella sezione “Fondi interprofessionali” della denuncia aziendale, con il numero dei dipendenti interessati.',
      },
      {
        d: 'Una piccola impresa può avere il Conto Formazione FonARCom?',
        r: 'Il Conto Formazione Aziendale è riservato alle medie e grandi imprese. Una piccola impresa può attivarlo solo per aggregarlo a un conto con almeno una media o grande impresa, oppure accedere agli Avvisi.',
      },
      {
        d: 'Quanto tempo ho per usare le risorse del Conto Formazione?',
        r: 'Fino al 31 dicembre del terzo anno successivo a quello del trasferimento dall’INPS. Le risorse non impegnate con un piano passano agli Avvisi.',
      },
      {
        d: 'FonARCom finanzia i corsi di sicurezza obbligatori?',
        r: 'Nel Conto Formazione la sicurezza è una tematica prioritaria, con condizioni precise (orario di lavoro, progetto separato per ogni corso normato, attestati conformi). Negli Avvisi dipende dal singolo bando.',
      },
    ],
    fonti: [
      { nome: 'FonARCom — Regolamento Conto Formazione (agg. CdA 24/01/2024)', url: 'https://www.fonarcom.it/wp-content/uploads/2024/01/Regolamento-Conto-Formazione_Agg_cda_24_01_2024.pdf' },
      { nome: 'FonARCom — Manuale di Gestione Conto Formazione 2024', url: 'https://fonarcom.it/wp-content/uploads/2024/12/MdG_Conto-Formazione-2024-Agg-CdA_14_11_24-1.pdf' },
      { nome: 'FonARCom — Avviso 04/2026 Voucher Azienda', url: 'https://www.fonarcom.it/wp-content/uploads/2026/06/AVVISO-04-2026-VOUCHER-AZIENDA.pdf' },
      { nome: 'FonARCom — Presentazione Avviso 01/2026 Piani Quadro', url: 'https://www.fonarcom.it/wp-content/uploads/2026/04/Presentazione-Avviso-01-2026-PIANI-QUADRO.pdf' },
    ],
    correlati: ['fondi-interprofessionali', 'cambiare-fondo-interprofessionale'],
  },

  {
    slug: 'cambiare-fondo-interprofessionale',
    titolo: 'Cambiare fondo interprofessionale: revoca, nuova adesione e portabilità',
    breve: 'Come si revoca un fondo e si aderisce a un altro in UniEmens, cosa succede alle risorse già versate e cosa controllare prima.',
    titoloSeo: 'Cambiare Fondo Interprofessionale: Revoca e Portabilità',
    descrizione:
      'Come cambiare fondo interprofessionale: revoca con codice REVO e nuova adesione in UniEmens, portabilità del 70% delle risorse e cosa verificare prima.',
    intro:
      'Un’azienda può cambiare fondo interprofessionale quando vuole, per esempio se il fondo attuale non offre strumenti adatti o se le risorse non vengono mai usate. La procedura è semplice, ma conviene fare alcune verifiche prima.',
    inBreve: [
      'Il cambio si fa in UniEmens: **revoca (REVO)** del fondo attuale e **codice del nuovo fondo** nella stessa denuncia.',
      'Ha effetto dal periodo di paga in cui viene indicato e si può fare in qualsiasi mese.',
      'Le medie e grandi imprese possono portare con sé il **70%** di quanto versato nel triennio precedente (minimo 3.000 euro).',
      'Le **micro e piccole imprese** non trasferiscono le risorse passate: cambiano fondo per i versamenti futuri.',
    ],
    sezioni: [
      {
        titolo: 'Come si cambia fondo',
        blocchi: [
          {
            ol: [
              'Nella denuncia UniEmens, sezione “Fondi interprofessionali”, si inserisce il codice di revoca **REVO** (per i dirigenti **REDI**).',
              'Nella stessa denuncia si inserisce il codice del nuovo fondo (ad esempio **FARC** per FonARCom) con il numero dei dipendenti.',
              'Se l’azienda ha più matricole INPS, l’operazione va fatta su tutte le matricole attive.',
            ],
          },
          'Revoca e nuova adesione devono essere contestuali. Se si indica solo la revoca, l’azienda risulta non aderente a nessun fondo e, nel frattempo, lo 0,30% versato non va a nessun fondo.',
          'La scelta ha effetto dal periodo di paga in cui viene indicata: da quel mese i versamenti vanno al nuovo fondo.',
        ],
      },
      {
        titolo: 'La portabilità delle risorse già versate',
        blocchi: [
          'L’**art. 19, comma 7-bis, della legge 2/2009** consente di chiedere al vecchio fondo di trasferire al nuovo una parte delle risorse versate in passato. Le condizioni sono queste:',
          {
            ul: [
              'si trasferisce il **70%** di quanto versato nel triennio precedente, al netto di quanto l’azienda ha già usato per i propri piani;',
              'l’importo da trasferire deve essere di almeno **3.000 euro**;',
              'sono escluse le aziende che in ciascuno dei tre anni precedenti erano **micro o piccole imprese** (meno di 50 addetti e fatturato o bilancio fino a 10 milioni di euro);',
              'il vecchio fondo deve trasferire le somme **entro 90 giorni** dalla richiesta, senza costi per l’azienda.',
            ],
          },
          'La procedura di richiesta è stabilita dai fondi: conviene concordarla con il nuovo fondo al momento dell’adesione.',
        ],
      },
      {
        titolo: 'Cosa controllare prima di cambiare',
        blocchi: [
          {
            ul: [
              '**Piani in corso**: molti fondi chiedono che l’azienda resti aderente fino alla chiusura e alla rendicontazione del piano. Revocare prima può far perdere il finanziamento.',
              '**Risorse sul conto**: verifica quanto hai accantonato e quando scade. Se sei una piccola impresa, le risorse non usate restano al vecchio fondo.',
              '**Strumenti del nuovo fondo**: controlla se offre un Conto Formazione adatto alle tue dimensioni o Avvisi aperti per il tuo settore.',
              '**Tempi**: alcuni Avvisi ammettono solo aziende aderenti da una certa data, oppure danno priorità alle nuove adesioni.',
            ],
          },
          'Per FonARCom trovi requisiti, Conto Formazione e Avvisi nella [guida dedicata](/guide/fonarcom).',
        ],
      },
      {
        titolo: 'Cambiare fondo o cambiare ente di formazione?',
        blocchi: [
          'Spesso il problema non è il fondo ma chi gestisce la formazione: corsi poco utili, risorse che scadono, nessuna proposta. In questi casi si può restare nello stesso fondo e affidarsi a un altro ente o consulente per progettare e gestire i piani, senza toccare l’adesione.',
          'Se non sai quale delle due strade ti conviene, [ne parliamo insieme](/formazione-finanziata): verifichiamo fondo, risorse e piani in corso prima di qualsiasi cambio.',
        ],
      },
    ],
    faq: [
      {
        d: 'Quando si può cambiare fondo interprofessionale?',
        r: 'In qualsiasi mese dell’anno. La scelta ha effetto dal periodo di paga in cui revoca e nuova adesione vengono indicate in UniEmens.',
      },
      {
        d: 'Cosa succede se indico solo la revoca?',
        r: 'L’azienda risulta non aderente a nessun fondo finché non indica una nuova adesione, e nel frattempo lo 0,30% versato non va a nessun fondo.',
      },
      {
        d: 'Una piccola impresa perde le risorse se cambia fondo?',
        r: 'Le risorse già versate non si trasferiscono, perché la portabilità esclude micro e piccole imprese. Dal mese del cambio, però, i nuovi versamenti vanno al nuovo fondo.',
      },
      {
        d: 'Il cambio di fondo ha un costo?',
        r: 'No. L’adesione non comporta contributi aggiuntivi e la norma sulla portabilità prevede il trasferimento senza oneri per l’azienda.',
      },
    ],
    fonti: [
      { nome: 'INPS — circolare n. 107 del 1° ottobre 2009 (testo dell’art. 19, c. 7-bis, L. 2/2009 in allegato)', url: 'https://servizi2.inps.it/CircolariZIP/Circolare%20numero%20107%20del%2001-10-2009.pdf' },
      { nome: 'INPS — circolare n. 130 del 28 dicembre 2009', url: 'https://servizi2.inps.it/CircolariZIP/Circolare%20numero%20130%20del%2028-12-2009.pdf' },
      { nome: 'Fon.Coop — Revocare per aderire (procedura UniEmens)', url: 'https://foncoop.coop/per-la-formazione-aderire-fcop/revocare-per-aderire-a-fon-coop/' },
    ],
    correlati: ['fondi-interprofessionali', 'fonarcom'],
  },
];

/** Strumenti già presenti sul sito, mostrati nell'indice delle guide. */
const strumenti = [
  { link: '/durata-scadenza-corsi-sicurezza', titolo: 'Durata e scadenza dei corsi di sicurezza', breve: 'Ore di ogni corso e ogni quanto va aggiornato, secondo l’Accordo Stato-Regioni 2025.' },
  { link: '/codice-ateco-livello-di-rischio', titolo: 'Codice ATECO e livello di rischio', breve: 'Cerca il tuo codice ATECO e scopri quante ore di formazione servono ai lavoratori.' },
];

/** Converte **grassetto** e [testo](/link) in HTML statico (per il prerender). */
function inlineHtml(s, base = '') {
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\((\/[^)]*)\)/g, (_, t, u) => `<a href="${base}${u}">${t}</a>`);
}

function bloccoHtml(b, base) {
  if (typeof b === 'string') return `<p>${inlineHtml(b, base)}</p>`;
  if (b.ul) return `<ul>${b.ul.map((x) => `<li>${inlineHtml(x, base)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol>${b.ol.map((x) => `<li>${inlineHtml(x, base)}</li>`).join('')}</ol>`;
  return '';
}

/** Testo completo della guida in HTML, per il <noscript> del prerender. */
function guidaHtml(g, base = '') {
  return [
    `<h1>${inlineHtml(g.titolo)}</h1>`,
    `<p>${inlineHtml(g.intro, base)}</p>`,
    `<h2>In breve</h2><ul>${g.inBreve.map((x) => `<li>${inlineHtml(x, base)}</li>`).join('')}</ul>`,
    ...g.sezioni.map((s) => `<h2>${inlineHtml(s.titolo)}</h2>${s.blocchi.map((b) => bloccoHtml(b, base)).join('')}`),
    `<h2>Domande frequenti</h2>${g.faq.map((f) => `<h3>${inlineHtml(f.d)}</h3><p>${inlineHtml(f.r, base)}</p>`).join('')}`,
    `<h2>Fonti</h2><ul>${g.fonti.map((f) => `<li><a href="${f.url}" rel="nofollow noopener">${inlineHtml(f.nome)}</a></li>`).join('')}</ul>`,
    `<p>Aggiornata a ${AGGIORNATA}. Le regole dei fondi cambiano: verifica sempre i documenti in vigore.</p>`,
  ].join('\n');
}

module.exports = { AGGIORNATA, guide, strumenti, inlineHtml, guidaHtml };
