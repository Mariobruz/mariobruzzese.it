/**
 * guide.js — contenuti delle guide (formazione finanziata e sicurezza sul lavoro).
 *
 * tema: 'fondi' o 'sicurezza' (decide sezione dell'indice e colonna laterale);
 * corsi: id dei corsi E-learning collegati (solo guide sulla sicurezza);
 * preventivo: testo del messaggio WhatsApp quando il corso si fa solo in presenza.
 * Blocco { prezzi: [id corsi] }: tabella con ore e prezzo letti dal catalogo.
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
    tema: 'fondi',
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
    tema: 'fondi',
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
    tema: 'fondi',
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

  // ------------------------------------------------------------ SICUREZZA SUL LAVORO
  {
    slug: 'rls-rappresentante-lavoratori-sicurezza',
    tema: 'sicurezza',
    titolo: 'RLS: chi è il rappresentante dei lavoratori per la sicurezza e che formazione deve fare',
    breve: 'Chi è l’RLS, come si elegge, quanti ne servono, cosa fa e quante ore di formazione e aggiornamento sono obbligatorie.',
    titoloSeo: 'RLS: Chi è, Cosa Fa e Formazione Obbligatoria (32 ore)',
    descrizione:
      'RLS spiegato semplice: chi è, come si elegge, quanti ne servono, cosa fa, corso di 32 ore e aggiornamento annuale secondo il D.Lgs. 81/2008.',
    intro:
      'In ogni azienda con dipendenti c’è, o dovrebbe esserci, un rappresentante dei lavoratori per la sicurezza. Ecco chi è, come viene scelto, cosa può fare e quale formazione gli serve, secondo il testo vigente del D.Lgs. 81/2008.',
    inBreve: [
      'L’RLS è il lavoratore **eletto o designato** per rappresentare i colleghi su salute e sicurezza.',
      'Va eletto o designato **in tutte le aziende**; se nessuno viene eletto, le funzioni passano all’**RLS territoriale**.',
      'Formazione iniziale di **32 ore**, di cui 12 sui rischi dell’azienda, e aggiornamento **ogni anno**: almeno 4 ore da 15 a 50 lavoratori, 8 ore oltre 50.',
      'Non può essere anche **RSPP o ASPP**.',
      'Quando viene eletto o designato un nuovo RLS, il datore di lavoro lo **comunica all’INAIL**.',
    ],
    sezioni: [
      {
        titolo: 'Chi è l’RLS',
        blocchi: [
          'Il rappresentante dei lavoratori per la sicurezza (RLS) è la persona eletta o designata per rappresentare i lavoratori su tutto ciò che riguarda la salute e la sicurezza durante il lavoro. È un lavoratore dell’azienda, non un consulente esterno: fa da tramite tra i colleghi e il datore di lavoro e viene consultato sulle scelte di prevenzione.',
          'Il D.Lgs. 81/2008 lo prevede a tre livelli: **aziendale**, **territoriale o di comparto** (RLST) e **di sito produttivo** (porti, grandi cantieri, impianti siderurgici e contesti con più aziende e oltre 500 addetti).',
        ],
      },
      {
        titolo: 'Come si elegge e quanti RLS servono',
        blocchi: [
          'L’RLS va eletto o designato **in tutte le aziende o unità produttive** (art. 47).',
          {
            ul: [
              '**Fino a 15 lavoratori**: di norma lo eleggono direttamente i lavoratori al loro interno, oppure si fa riferimento all’RLS territoriale.',
              '**Oltre 15 lavoratori**: è eletto o designato dai lavoratori nell’ambito delle rappresentanze sindacali aziendali; se non ci sono, lo eleggono i lavoratori al loro interno.',
            ],
          },
          'Il numero minimo è fissato dalla legge:',
          {
            ul: [
              '**1 RLS** fino a 200 lavoratori;',
              '**3 RLS** da 201 a 1.000 lavoratori;',
              '**6 RLS** oltre 1.000 lavoratori, aumentabili dagli accordi collettivi.',
            ],
          },
          'Modalità di elezione, tempo retribuito per l’incarico e strumenti sono stabiliti dalla contrattazione collettiva. Di norma l’elezione si tiene in corrispondenza della giornata nazionale per la salute e sicurezza sul lavoro.',
        ],
      },
      {
        titolo: 'Se nessuno viene eletto: l’RLS territoriale',
        blocchi: [
          'Se i lavoratori non eleggono un rappresentante, le funzioni sono svolte dall’**RLS territoriale** o di comparto (o da quello di sito produttivo), salvo diverse intese tra le parti sociali. L’RLST segue tutte le aziende del territorio o del settore che non hanno un RLS interno; il suo nominativo lo comunica alle aziende l’organismo paritetico.',
          'Le aziende senza RLS interno partecipano al Fondo previsto dall’art. 52, salvo i settori in cui gli accordi interconfederali prevedono sistemi di rappresentanza o pariteticità a cui l’azienda aderisce.',
        ],
      },
      {
        titolo: 'Cosa fa l’RLS',
        blocchi: [
          'Le sue attribuzioni principali sono indicate dall’art. 50. L’RLS:',
          {
            ul: [
              'accede ai luoghi di lavoro;',
              'è **consultato** prima e in modo tempestivo sulla valutazione dei rischi, sulla nomina di RSPP, addetti alle emergenze e medico competente e sull’organizzazione della formazione;',
              'riceve le informazioni e i documenti sui rischi e sulle misure di prevenzione e, su richiesta, **copia del documento di valutazione dei rischi** (DVR);',
              'partecipa alla **riunione periodica** sulla sicurezza;',
              'fa proposte, segnala i rischi al datore di lavoro e può rivolgersi alle autorità se ritiene inadeguate le misure adottate.',
            ],
          },
          'Deve avere il tempo necessario per l’incarico **senza perdita di retribuzione**, i mezzi e gli spazi per svolgerlo, e non può subire pregiudizi per la sua attività. È tenuto alla riservatezza sui dati e sui processi produttivi di cui viene a conoscenza.',
          'Il ruolo di RLS è **incompatibile** con quello di responsabile o addetto del servizio di prevenzione e protezione (RSPP o ASPP).',
        ],
      },
      {
        titolo: 'La formazione obbligatoria dell’RLS',
        blocchi: [
          'L’RLS ha diritto a una formazione specifica sui rischi presenti negli ambiti in cui rappresenta i colleghi (art. 37, commi 10 e 11). Modalità, durata e contenuti sono stabiliti dalla contrattazione collettiva nazionale, ma la legge fissa i minimi:',
          {
            ul: [
              '**32 ore iniziali**, di cui **12 sui rischi specifici** dell’azienda e sulle misure adottate, con verifica di apprendimento;',
              '**aggiornamento annuale** di almeno **4 ore** nelle imprese da 15 a 50 lavoratori e di almeno **8 ore** in quelle oltre 50;',
              'nelle imprese **sotto i 15 lavoratori** l’aggiornamento lo disciplina il contratto collettivo nazionale, in proporzione alla dimensione e al livello di rischio (regola introdotta alla fine del 2025).',
            ],
          },
          'I contenuti minimi comprendono principi giuridici, legislazione sulla sicurezza, soggetti e obblighi, fattori di rischio e valutazione dei rischi, misure di prevenzione, aspetti normativi della rappresentanza e tecniche di comunicazione. La formazione si svolge **durante l’orario di lavoro** e senza costi per il lavoratore.',
          '**Si può fare online?** La formazione dell’RLS non è regolata dall’Accordo Stato-Regioni ma dalla contrattazione collettiva: è il **CCNL** applicato in azienda a stabilire se è ammesso l’e-learning. Prima di iscriverti verificalo, oppure scrivici e lo controlliamo noi.',
          'Trovi il [corso RLS di 32 ore](/corsi-sicurezza/rls-32h) e gli aggiornamenti per le aziende [fino a 50 lavoratori](/corsi-sicurezza/aggiornamento-rls-fino-50-4h) e [oltre 50](/corsi-sicurezza/aggiornamento-rls-oltre-50-8h).',
        ],
      },
      {
        titolo: 'Cosa rischia l’azienda',
        blocchi: [
          {
            ul: [
              '**Formazione dell’RLS mancante**: arresto da due a quattro mesi o ammenda da 1.708,61 a 7.403,96 euro per il datore di lavoro e il dirigente (art. 55, comma 5, lettera c).',
              '**Nuovo RLS non comunicato all’INAIL**: sanzione amministrativa da 71,19 a 427,16 euro (art. 55, comma 5, lettera l).',
            ],
          },
          'Come e quando fare la comunicazione lo trovi nella [guida alla comunicazione dell’RLS all’INAIL](/guide/comunicazione-rls-inail).',
        ],
      },
    ],
    faq: [
      { d: 'L’RLS è obbligatorio in tutte le aziende?', r: 'La legge prevede che in tutte le aziende o unità produttive l’RLS sia eletto o designato. Se i lavoratori non lo eleggono, le sue funzioni sono svolte dall’RLS territoriale o di sito produttivo.' },
      { d: 'Quante ore dura il corso RLS?', r: 'Almeno 32 ore iniziali, di cui 12 sui rischi specifici dell’azienda, con verifica finale. Poi serve un aggiornamento ogni anno: almeno 4 ore da 15 a 50 lavoratori e 8 ore oltre 50.' },
      { d: 'Il corso RLS si può fare online?', r: 'Dipende dal contratto collettivo applicato in azienda: è il CCNL a stabilire se la formazione dell’RLS può essere svolta in e-learning.' },
      { d: 'L’RLS può essere anche RSPP?', r: 'No. Il ruolo di RLS è incompatibile con la nomina a responsabile o addetto del servizio di prevenzione e protezione.' },
      { d: 'Il nominativo dell’RLS va comunicato all’INAIL?', r: 'Sì, in caso di nuova elezione o designazione. La comunicazione si fa online e spetta al datore di lavoro, che può farla anche tramite il consulente del lavoro.' },
    ],
    fonti: [
      { nome: 'Ispettorato Nazionale del Lavoro — Testo unico D.Lgs. 81/2008, edizione ottobre 2026 (artt. 37, 47-50, 55)', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
    ],
    correlati: ['comunicazione-rls-inail'],
    corsi: ['rls-32h', 'aggiornamento-rls-fino-50-4h', 'aggiornamento-rls-oltre-50-8h'],
  },

  {
    slug: 'comunicazione-rls-inail',
    tema: 'sicurezza',
    titolo: 'Comunicazione dell’RLS all’INAIL: quando va fatta e come si fa',
    breve: 'Chi deve comunicare il nominativo dell’RLS, entro quando, i passaggi del servizio online INAIL e la sanzione se manca.',
    titoloSeo: 'Comunicazione RLS INAIL: Quando e Come si Fa',
    descrizione:
      'Comunicazione del nominativo RLS all’INAIL: quando è obbligatoria, scadenza del 31 marzo, passaggi del servizio Dichiarazione RLS e sanzioni.',
    intro:
      'Quando in azienda viene eletto o designato un nuovo rappresentante dei lavoratori per la sicurezza, il datore di lavoro deve comunicarne il nominativo all’INAIL. È un adempimento online di pochi minuti, ma se manca è sanzionato. Ecco quando va fatto e come.',
    inBreve: [
      'L’obbligo è del **datore di lavoro** (art. 18, comma 1, lettera aa, D.Lgs. 81/2008).',
      'Va fatta solo in caso di **nuova elezione o designazione**: se l’RLS è lo stesso, non si rinvia nulla.',
      'La scadenza indicata ogni anno è il **31 marzo**, per le nomine dell’anno precedente.',
      'Si fa online con il servizio INAIL **“Dichiarazione RLS”**, anche tramite il consulente del lavoro.',
      'Se manca: sanzione amministrativa da **71,19 a 427,16 euro**.',
    ],
    sezioni: [
      {
        titolo: 'Cosa dice la legge',
        blocchi: [
          'L’art. 18, comma 1, lettera aa) del D.Lgs. 81/2008 obbliga il datore di lavoro a comunicare **in via telematica all’INAIL**, in caso di **nuova elezione o designazione**, i nominativi dei rappresentanti dei lavoratori per la sicurezza. L’INAIL li trasmette al sistema informativo nazionale per la prevenzione.',
          'Chi ha già comunicato il proprio RLS non deve ripetere la comunicazione ogni anno: serve solo quando arriva un nuovo rappresentante o cambiano i suoi dati.',
        ],
      },
      {
        titolo: 'Entro quando',
        blocchi: [
          'Le indicazioni operative diffuse ogni anno fissano la scadenza al **31 marzo**: entro quella data si comunicano le elezioni o designazioni avvenute nell’anno precedente. Per esempio, entro il 31 marzo 2027 vanno comunicati gli RLS eletti o designati nel corso del 2026.',
          'La comunicazione va fatta **per ogni unità produttiva**: un’azienda con più sedi associa a ciascuna il proprio RLS.',
        ],
      },
      {
        titolo: 'Chi può farla',
        blocchi: [
          'L’obbligo è del datore di lavoro. Il servizio INAIL è utilizzabile dai titolari delle posizioni assicurative e anche dai **consulenti del lavoro** e dalle associazioni di categoria che gestiscono l’azienda. Le aziende non assicurate INAIL possono registrarsi come utenti generici e censire la propria ditta.',
        ],
      },
      {
        titolo: 'Come si fa, passo per passo',
        blocchi: [
          {
            ol: [
              'Accedi a inail.it con **“Accedi ai servizi online”** usando le tue credenziali.',
              'Nel menu a sinistra scegli **“RLS”** e poi **“Dichiarazione RLS”**.',
              'Seleziona la ditta e l’**unità produttiva** a cui associare il rappresentante.',
              'Premi **“Inserisci rappresentante”** e compila codice fiscale, cognome, nome e la **data da cui svolge la funzione**.',
              'Dal menu scegli **“Inoltra”** e conferma: il sistema mostra l’esito e gli estremi della pratica.',
              'Conserva la **ricevuta** in PDF: la trovi con “Stampa” o nello “Storico pratiche”.',
            ],
          },
          'Per aziende con molte sedi c’è anche il caricamento massivo tramite un file Excel scaricabile dal servizio.',
        ],
      },
      {
        titolo: 'Sostituzioni e correzioni',
        blocchi: [
          'Se cambia l’RLS o va corretto un dato, si apre la pratica già inoltrata dallo “Storico pratiche”, si sceglie **“Modifica”**, si aggiorna il rappresentante e si inoltra di nuovo. Le modifiche valgono solo dopo il nuovo inoltro.',
        ],
      },
      {
        titolo: 'Casi particolari',
        blocchi: [
          {
            ul: [
              '**Nessun RLS eletto**: la legge chiede la comunicazione solo quando c’è una nuova elezione o designazione. In questo caso le funzioni sono svolte dall’RLS territoriale, il cui nominativo viene comunicato all’azienda dall’organismo paritetico.',
              '**RLS confermato alla scadenza del mandato**: se il rappresentante resta lo stesso non serve un nuovo invio, salvo variazioni dei dati.',
              '**Più sedi**: una comunicazione per ogni unità produttiva, ciascuna con il proprio RLS.',
            ],
          },
        ],
      },
      {
        titolo: 'E la formazione del nuovo RLS?',
        blocchi: [
          'Ogni nuovo rappresentante deve seguire il corso di **32 ore** e poi l’aggiornamento annuale. Chi è, cosa fa e che formazione serve lo trovi nella [guida all’RLS](/guide/rls-rappresentante-lavoratori-sicurezza); il corso è nella pagina [Formazione RLS 32 ore](/corsi-sicurezza/rls-32h).',
        ],
      },
    ],
    faq: [
      { d: 'La comunicazione dell’RLS all’INAIL va fatta ogni anno?', r: 'No. Va fatta solo in caso di nuova elezione o designazione dell’RLS, o se cambiano i suoi dati. Se il rappresentante è lo stesso non si rinvia nulla.' },
      { d: 'Qual è la scadenza?', r: 'Le indicazioni operative fissano il 31 marzo di ogni anno per le elezioni o designazioni avvenute nell’anno precedente.' },
      { d: 'Può farla il consulente del lavoro?', r: 'Sì. Il servizio Dichiarazione RLS dell’INAIL è utilizzabile anche dai consulenti del lavoro e dalle associazioni di categoria per conto dell’azienda.' },
      { d: 'Cosa si rischia se non si comunica?', r: 'Una sanzione amministrativa da 71,19 a 427,16 euro per il datore di lavoro o il dirigente (art. 55, comma 5, lettera l, D.Lgs. 81/2008).' },
    ],
    fonti: [
      { nome: 'Ispettorato Nazionale del Lavoro — Testo unico D.Lgs. 81/2008, edizione ottobre 2026 (artt. 18, 48, 55)', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
      { nome: 'INAIL — Guida applicativa Dichiarazione RLS per le aziende (versione 6.0)', url: 'https://www.inail.it/content/dam/inail-hub-site/documenti/modulistica-prevenzione/2025/01/Dichiarazione%20RLS%20guida%20applicativa%20azienda.pdf' },
      { nome: 'Assolombarda — Comunicazione all’INAIL del nominativo RLS', url: 'https://www.assolombarda.it/servizi/salute-e-sicurezza-sul-lavoro/informazioni/comunicazione-allinail-del-nominativo-rls' },
      { nome: 'PuntoSicuro — RLS, comunicazione entro il 31 marzo 2026', url: 'https://www.puntosicuro.it/archivio-news-brevi/rls-comunicazione-entro-il-31-marzo-2026-iNews1-2733.php' },
    ],
    correlati: ['rls-rappresentante-lavoratori-sicurezza'],
    corsi: ['rls-32h', 'aggiornamento-rls-fino-50-4h', 'aggiornamento-rls-oltre-50-8h'],
  },
  {
    slug: 'corsi-obbligatori-sicurezza-lavoro',
    tema: 'sicurezza',
    titolo: 'Quali sono i corsi obbligatori sulla sicurezza sul lavoro',
    breve: 'Chi deve fare quale corso, quando va fatto, quante ore servono e cosa rischia l’azienda se manca la formazione.',
    titoloSeo: 'Corsi Obbligatori Sicurezza sul Lavoro: Quali Sono e Chi Deve Farli',
    descrizione:
      'Quali corsi di sicurezza sul lavoro sono obbligatori per lavoratori, preposti, dirigenti, datore di lavoro, RSPP, RLS e addetti emergenze, e quando farli.',
    intro:
      'Ogni azienda con almeno un lavoratore deve formarlo sulla sicurezza, e alcune figure hanno un corso tutto loro. Ecco quali sono i corsi obbligatori, quando vanno fatti e cosa rischia chi non li fa, secondo il D.Lgs. 81/2008 e l’Accordo Stato-Regioni 2025.',
    inBreve: [
      'Ogni **lavoratore** fa la formazione generale (4 ore) e quella specifica: 4, 8 o 12 ore secondo il rischio.',
      'Hanno un corso proprio **preposti, dirigenti, datore di lavoro, RSPP e ASPP, RLS** e **addetti alle emergenze**.',
      'La formazione va fatta all’**assunzione**, al **cambio di mansione** e con **nuove attrezzature** o sostanze, durante l’orario di lavoro e senza costi per il lavoratore.',
      'Quasi tutti i corsi hanno un **aggiornamento periodico**: ogni 5 anni per i lavoratori, ogni 2 per i preposti, ogni anno per l’RLS.',
      'Senza formazione il datore di lavoro rischia l’arresto o un’ammenda, **raddoppiata** oltre i 5 lavoratori e **triplicata** oltre i 10.',
    ],
    sezioni: [
      {
        titolo: 'Da dove nasce l’obbligo',
        blocchi: [
          'L’art. 37 del D.Lgs. 81/2008 obbliga il datore di lavoro a garantire a **ciascun lavoratore** una formazione sufficiente e adeguata su salute e sicurezza: concetti generali (rischio, danno, prevenzione, diritti e doveri) e rischi specifici della mansione e del settore. Durata, contenuti e modalità li fissa l’**Accordo Stato-Regioni del 17 aprile 2025**, che dal 24 maggio 2026 si applica senza più periodo transitorio.',
          'Lo stesso articolo prevede una formazione specifica per **datore di lavoro, dirigenti e preposti** (comma 7), per gli **addetti alle emergenze** (comma 9) e per l’**RLS** (commi 10 e 11).',
        ],
      },
      {
        titolo: 'I corsi obbligatori, figura per figura',
        blocchi: [
          {
            ul: [
              '**Lavoratori**: formazione generale di 4 ore, che non scade, più formazione specifica di 4 ore (rischio basso), 8 (medio) o 12 (alto). Aggiornamento di 6 ore ogni 5 anni. Il livello di rischio dipende dal [codice ATECO](/codice-ateco-livello-di-rischio).',
              '**Preposti**: 12 ore, aggiornamento di 6 ore ogni 2 anni. Chi è e cosa fa lo trovi nella [guida al preposto](/guide/preposto-sicurezza-lavoro).',
              '**Dirigenti**: 12 ore (più 6 per i cantieri), aggiornamento di 6 ore ogni 5 anni.',
              '**Datore di lavoro**: 16 ore (più 6 per i cantieri), aggiornamento di 6 ore ogni 5 anni.',
              '**Datore di lavoro che fa da RSPP**: modulo comune di 8 ore più il modulo del settore, aggiornamento di 8 ore ogni 5 anni.',
              '**RSPP e ASPP**: modulo A di 28 ore, modulo B e, per l’RSPP, modulo C; aggiornamento di 40 ore (RSPP) o 20 (ASPP) ogni 5 anni.',
              '**RLS**: 32 ore, aggiornamento ogni anno di 4 ore (fino a 50 lavoratori) o 8 (oltre). Vedi la [guida all’RLS](/guide/rls-rappresentante-lavoratori-sicurezza).',
              '**Addetti antincendio**: 4, 8 o 16 ore secondo il livello, aggiornamento ogni 5 anni.',
              '**Addetti al primo soccorso**: 16 ore (aziende del gruppo A) o 12 (gruppi B e C), aggiornamento ogni 3 anni.',
            ],
          },
          'Ci sono poi i corsi legati a rischi o attrezzature particolari (carrelli, ponteggi, spazi confinati, lavori elettrici) e, per chi tocca alimenti, la formazione HACCP, regolata dalle Regioni. Ore, scadenze e modalità di tutti i percorsi sono nella pagina [durata e scadenza dei corsi](/durata-scadenza-corsi-sicurezza).',
        ],
      },
      {
        titolo: 'Quando va fatta la formazione',
        blocchi: [
          'La formazione e l’eventuale addestramento si fanno (art. 37, comma 4):',
          {
            ul: [
              'all’**assunzione**, o all’inizio della somministrazione di lavoro;',
              'quando il lavoratore viene **trasferito o cambia mansione**;',
              'nei periodi di **cassa integrazione**;',
              'quando arrivano **nuove attrezzature, tecnologie o sostanze** pericolose.',
            ],
          },
          'Nei bar, nei ristoranti e nelle imprese turistico-ricettive la formazione dei nuovi assunti va conclusa **entro 30 giorni** dall’inizio del rapporto (regola in vigore dal 31 dicembre 2025). In ogni caso la formazione si svolge durante l’orario di lavoro e non costa nulla al lavoratore.',
        ],
      },
      {
        titolo: 'Quali corsi si possono fare online',
        blocchi: [
          'L’Accordo Stato-Regioni 2025 ammette l’e-learning per la formazione generale, la specifica a rischio basso, l’aggiornamento dei lavoratori, dirigenti e datore di lavoro, il modulo A di RSPP e ASPP e i loro aggiornamenti. Per l’RLS decide il contratto collettivo. Preposti, antincendio e primo soccorso no: si fanno in presenza (per alcuni è ammessa la videoconferenza sincrona).',
          'Trovi tutti i [corsi di sicurezza sul lavoro online](/corsi-sicurezza), con prezzi e attestato verificabile tramite QR code.',
        ],
      },
      {
        titolo: 'Cosa rischia l’azienda',
        blocchi: [
          'Se un lavoratore, un preposto, un dirigente, un addetto alle emergenze o l’RLS non ha ricevuto la formazione obbligatoria, il datore di lavoro e il dirigente rischiano l’**arresto da due a quattro mesi** o un’**ammenda da 1.708,61 a 7.403,96 euro** (art. 55, comma 5, lettera c).',
          'Se la violazione riguarda **più di 5 lavoratori** gli importi raddoppiano, **oltre 10** triplicano (art. 55, comma 6-bis). In caso di infortunio, la mancata formazione pesa anche sulla responsabilità del datore di lavoro.',
        ],
      },
    ],
    faq: [
      { d: 'Quali sono i corsi di sicurezza obbligatori per tutti i dipendenti?', r: 'La formazione generale di 4 ore e la formazione specifica, che dura 4, 8 o 12 ore secondo il livello di rischio dell’attività. Poi l’aggiornamento di 6 ore ogni 5 anni.' },
      { d: 'Il datore di lavoro deve fare un corso?', r: 'Sì. L’Accordo Stato-Regioni 2025 prevede per il datore di lavoro un corso di 16 ore, con aggiornamento di 6 ore ogni 5 anni. Se fa anche da RSPP, serve il percorso specifico da RSPP.' },
      { d: 'Quando deve essere formato un nuovo assunto?', r: 'All’assunzione, come prevede l’art. 37 del D.Lgs. 81/2008. Nei pubblici esercizi e nelle imprese turistico-ricettive va conclusa entro 30 giorni dall’assunzione.' },
      { d: 'Chi paga i corsi di sicurezza?', r: 'Il datore di lavoro. La formazione si svolge durante l’orario di lavoro e non può comportare costi per il lavoratore.' },
      { d: 'Cosa succede se un dipendente non ha fatto il corso?', r: 'Il datore di lavoro rischia l’arresto da due a quattro mesi o un’ammenda da 1.708,61 a 7.403,96 euro, raddoppiata oltre i 5 lavoratori e triplicata oltre i 10.' },
    ],
    fonti: [
      { nome: 'Ispettorato Nazionale del Lavoro — Testo unico D.Lgs. 81/2008, edizione ottobre 2026 (artt. 37 e 55)', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
    ],
    correlati: ['preposto-sicurezza-lavoro', 'rls-rappresentante-lavoratori-sicurezza'],
    corsi: ['formazione-generale-lavoratori-4h', 'formazione-specifica-rischio-basso-4h', 'datore-di-lavoro-16h', 'dirigenti-12h'],
  },

  {
    slug: 'preposto-sicurezza-lavoro',
    tema: 'sicurezza',
    titolo: 'Il preposto: chi è, cosa fa e che formazione deve fare',
    breve: 'Chi è il preposto, perché il datore di lavoro deve individuarlo, quali sono i suoi obblighi e il corso di 12 ore in presenza.',
    titoloSeo: 'Preposto Sicurezza: Chi è, Obblighi e Corso Obbligatorio',
    descrizione:
      'Chi è il preposto per la sicurezza sul lavoro, l’obbligo di individuarlo, i compiti dell’art. 19 D.Lgs. 81/2008 e il corso di 12 ore in presenza.',
    intro:
      'Il preposto è la persona che, sul posto di lavoro, controlla che le regole di sicurezza vengano rispettate. Dal 2021 il datore di lavoro deve individuarlo per legge. Ecco chi è, cosa deve fare e quale formazione gli serve.',
    inBreve: [
      'Il preposto **sovrintende** al lavoro degli altri e **vigila** che rispettino le regole di sicurezza: per esempio un caposquadra, un capoturno, un responsabile di reparto.',
      'Il datore di lavoro **deve individuarlo** (art. 18, comma 1, lettera b-bis); i contratti collettivi possono prevedere un compenso.',
      'Se vede comportamenti pericolosi interviene e, se serve, **interrompe l’attività**.',
      'Corso di **12 ore** e aggiornamento di **6 ore ogni 2 anni**, **in presenza**: niente e-learning.',
    ],
    sezioni: [
      {
        titolo: 'Chi è il preposto',
        blocchi: [
          'Il D.Lgs. 81/2008 (art. 2) definisce preposto la persona che, per competenze professionali e nei limiti dei poteri ricevuti, **sovrintende** all’attività lavorativa, **garantisce** che le direttive vengano attuate, ne **controlla** la corretta esecuzione da parte dei lavoratori ed esercita un potere di iniziativa.',
          'Non serve un titolo: conta quello che la persona fa davvero. Caposquadra, capocantiere, capoturno, responsabile di reparto o di negozio sono preposti quando svolgono questi compiti.',
        ],
      },
      {
        titolo: 'L’obbligo di individuarlo',
        blocchi: [
          'Dalla legge 215 del 2021, il datore di lavoro e i dirigenti devono **individuare il preposto o i preposti** che svolgono la vigilanza prevista dall’art. 19 (art. 18, comma 1, lettera b-bis). I contratti e gli accordi collettivi possono stabilire un compenso per questo ruolo, e il preposto non può subire pregiudizi a causa della sua attività.',
          'Se il preposto non viene individuato, il datore di lavoro e il dirigente rischiano l’arresto da due a quattro mesi o un’ammenda da 1.500 a 6.000 euro (art. 55, comma 5, lettera d).',
        ],
      },
      {
        titolo: 'Cosa deve fare',
        blocchi: [
          'Gli obblighi principali sono nell’art. 19. Il preposto deve:',
          {
            ul: [
              '**vigilare** che ogni lavoratore rispetti obblighi di legge, disposizioni aziendali e uso dei dispositivi di protezione; se vede comportamenti non conformi, **intervenire** e, se l’inosservanza continua, **interrompere l’attività** del lavoratore e informare i superiori;',
              'fare in modo che solo chi ha ricevuto istruzioni adeguate entri nelle **zone a rischio grave**;',
              'chiedere il rispetto delle misure di **emergenza** e far abbandonare il posto in caso di pericolo grave e immediato;',
              'segnalare subito al datore di lavoro o al dirigente le **carenze** di mezzi, attrezzature e dispositivi di protezione e, se necessario, **sospendere** temporaneamente l’attività;',
              'frequentare i **corsi di formazione** previsti.',
            ],
          },
          'Il preposto che non rispetta questi obblighi rischia a sua volta l’arresto fino a due mesi o un’ammenda da 569,53 a 1.708,61 euro; fino a un mese o da 284,77 a 1.139,08 euro per gli obblighi delle lettere b), d) e g), tra cui la formazione (art. 56).',
        ],
      },
      {
        titolo: 'La formazione del preposto',
        blocchi: [
          {
            ul: [
              '**Corso di 12 ore**, previsto dall’Accordo Stato-Regioni 2025.',
              '**Aggiornamento di 6 ore ogni 2 anni**, e comunque ogni volta che cambiano o nascono nuovi rischi.',
              '**In presenza**: il D.Lgs. 81/2008 (art. 37, comma 7-ter) chiede che la formazione dei preposti si svolga interamente in presenza. Secondo il quadro dell’Accordo 2025 è ammessa la videoconferenza sincrona, non l’e-learning.',
            ],
          },
          'Se la formazione manca, il datore di lavoro e il dirigente rischiano l’arresto da due a quattro mesi o un’ammenda da 1.708,61 a 7.403,96 euro (art. 55, comma 5, lettera c).',
          'Il corso per preposti lo organizziamo in presenza presso la tua sede, con docenti qualificati: chiedi un preventivo con il pulsante in questa pagina. Gli altri obblighi formativi dell’azienda sono nella guida ai [corsi obbligatori sulla sicurezza](/guide/corsi-obbligatori-sicurezza-lavoro).',
        ],
      },
    ],
    faq: [
      { d: 'Chi è il preposto nella sicurezza sul lavoro?', r: 'È la persona che sovrintende al lavoro degli altri e vigila che rispettino le regole di sicurezza, con il potere di intervenire: per esempio il caposquadra, il capoturno o il responsabile di reparto.' },
      { d: 'Il preposto è obbligatorio?', r: 'Sì. Dalla legge 215 del 2021 il datore di lavoro deve individuare il preposto o i preposti che svolgono la vigilanza prevista dall’art. 19 del D.Lgs. 81/2008.' },
      { d: 'Quante ore dura il corso per preposti?', r: '12 ore, con aggiornamento di 6 ore ogni 2 anni, secondo l’Accordo Stato-Regioni 2025.' },
      { d: 'Il corso per preposti si può fare online?', r: 'No, non in e-learning. La legge chiede che la formazione dei preposti si svolga in presenza; l’Accordo 2025 ammette la videoconferenza sincrona.' },
    ],
    fonti: [
      { nome: 'Ispettorato Nazionale del Lavoro — Testo unico D.Lgs. 81/2008, edizione ottobre 2026 (artt. 2, 18, 19, 37, 55, 56)', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
    ],
    correlati: ['corsi-obbligatori-sicurezza-lavoro', 'rls-rappresentante-lavoratori-sicurezza'],
    corsi: [],
    preventivo: 'Ciao, vorrei un preventivo per il corso per preposti in presenza.',
  },
  {
    slug: 'corso-sicurezza-online-valido',
    tema: 'sicurezza',
    titolo: 'Corso di sicurezza sul lavoro online: è valido?',
    breve: 'Quali corsi di sicurezza si possono fare in e-learning secondo l’Accordo Stato-Regioni 2025 e come riconoscere un corso online valido.',
    titoloSeo: 'Corso Sicurezza sul Lavoro Online: è Valido? (Accordo 2025)',
    descrizione:
      'Quando un corso di sicurezza sul lavoro online è valido: corsi ammessi in e-learning dall’Accordo Stato-Regioni 2025, piattaforma e attestato.',
    intro:
      'Sì, un corso di sicurezza online può essere valido quanto uno in aula, ma non tutti i corsi si possono fare in e-learning e non tutte le piattaforme vanno bene. Ecco cosa prevede l’Accordo Stato-Regioni del 17 aprile 2025 e come riconoscere un corso online in regola.',
    inBreve: [
      'L’e-learning è ammesso solo per alcuni corsi: **formazione generale** dei lavoratori, **specifica a rischio basso**, **dirigenti**, **datore di lavoro**, **modulo A** di RSPP e ASPP e quasi tutti gli **aggiornamenti**.',
      'Non si possono fare online i corsi per **preposti**, la formazione del **datore di lavoro che fa da RSPP**, **spazi confinati** e **attrezzature** (carrelli, gru, piattaforme).',
      'La piattaforma deve **tracciare** ogni accesso e attività, con **tutor** e **verifica finale**.',
      'Il corso deve essere erogato da un **soggetto formatore** con i requisiti previsti e rilasciare un **attestato** verificabile.',
    ],
    sezioni: [
      {
        titolo: 'Cosa intende la legge per e-learning',
        blocchi: [
          'L’Accordo Stato-Regioni 2025 definisce l’e-learning come una formazione a distanza **prevalentemente asincrona**, cioè seguita quando si vuole, con forme di interazione tra discenti, docenti e tutor attraverso una piattaforma. È diversa dalla **videoconferenza sincrona**, una lezione in diretta che l’Accordo ammette per quasi tutti i corsi.',
          'Dal 24 maggio 2026, finito il periodo transitorio, valgono solo le regole del nuovo Accordo.',
        ],
      },
      {
        titolo: 'Quali corsi si possono fare online',
        blocchi: [
          'Il quadro dell’Accordo (punto 3.5) indica per ogni corso se l’e-learning è consentito.',
          {
            ul: [
              '**Lavoratori, formazione generale**: sì.',
              '**Lavoratori, formazione specifica**: solo per il **rischio basso**. Per medio e alto solo in progetti individuati dalle Regioni; e nelle aziende a rischio basso non vale per chi svolge mansioni a rischio medio o alto.',
              '**Preposti**: no, né per il corso né per l’aggiornamento.',
              '**Dirigenti** e **datore di lavoro**: sì, corso e aggiornamento.',
              '**Datore di lavoro che fa da RSPP**: no per il corso, sì per l’aggiornamento.',
              '**RSPP e ASPP**: solo il **modulo A**; l’aggiornamento sì.',
              '**Coordinatore per la sicurezza**: solo il modulo giuridico; l’aggiornamento sì.',
              '**Spazi confinati** e **conduzione di attrezzature** (carrelli, gru, piattaforme): no, né corso né aggiornamento.',
            ],
          },
          'Fuori dall’Accordo: per l’**RLS** decide il contratto collettivo; **antincendio** e **primo soccorso** hanno regole proprie e prove pratiche in presenza. Il quadro completo è nella pagina [durata e scadenza dei corsi](/durata-scadenza-corsi-sicurezza).',
        ],
      },
      {
        titolo: 'I requisiti di un corso e-learning valido',
        blocchi: [
          'Per l’Accordo (punto 3.3) chi eroga un corso online deve avere:',
          {
            ul: [
              'una **piattaforma (LMS)** che registra lo svolgimento e il completamento delle lezioni, la partecipazione attiva, la durata di ogni collegamento e l’esito delle verifiche;',
              'contenuti in formato **SCORM** o equivalente, per tracciare la fruizione di ogni unità didattica;',
              'un **responsabile del progetto formativo**, un **tutor di contenuto** esperto della materia e un **tutor di processo** che assiste i partecipanti;',
              'un **documento progettuale** con programma, docenti, modalità di verifica e tempi di fruizione, che il partecipante deve poter vedere al momento dell’iscrizione.',
            ],
          },
          'Ogni percorso si chiude con una **verifica finale** di apprendimento, obbligatoria per legge (art. 37, comma 2, D.Lgs. 81/2008).',
        ],
      },
      {
        titolo: 'Come riconoscere un corso online in regola',
        blocchi: [
          {
            ol: [
              'Controlla che **quel corso** sia tra quelli che l’Accordo consente in e-learning (sezione sopra).',
              'Verifica **chi è il soggetto formatore** indicato: è lui che firma l’attestato e risponde dei requisiti.',
              'Controlla che **ore e programma** corrispondano a quelli dell’Accordo per quella figura.',
              'Assicurati che ci sia una **verifica finale** e un tutor raggiungibile.',
              'Chiedi un **attestato verificabile**, con nome, codice fiscale, corso, ore, date e soggetto formatore.',
            ],
          },
          'Un corso molto più corto del previsto o senza verifica finale non mette in regola l’azienda, anche se rilascia un attestato.',
        ],
      },
      {
        titolo: 'I nostri corsi online',
        blocchi: [
          'I [corsi di sicurezza sul lavoro online](/corsi-sicurezza) che proponiamo sono erogati in convenzione con O.P.N. Italia Lavoro, solo per i percorsi che l’Accordo 2025 consente in e-learning. Si chiudono con il test finale e l’attestato è verificabile tramite QR code. I corsi che non si possono fare online li organizziamo in presenza, su preventivo.',
        ],
      },
    ],
    faq: [
      { d: 'Il corso di sicurezza online ha lo stesso valore di quello in aula?', r: 'Sì, per i corsi che l’Accordo Stato-Regioni 2025 consente in e-learning, se erogati da un soggetto formatore con piattaforma tracciata, tutor e verifica finale.' },
      { d: 'Il corso preposti si può fare online?', r: 'No. L’Accordo 2025 non consente l’e-learning per i preposti, né per il corso né per l’aggiornamento. È ammessa la videoconferenza sincrona.' },
      { d: 'La formazione specifica si può fare online?', r: 'Solo per le attività a rischio basso. Per rischio medio e alto serve aula o videoconferenza, salvo progetti individuati dalle Regioni.' },
      { d: 'Gli aggiornamenti si possono fare online?', r: 'Quasi tutti sì: lavoratori, dirigenti, datore di lavoro, datore di lavoro RSPP, RSPP e ASPP, coordinatori. Non quelli dei preposti, degli spazi confinati e delle attrezzature.' },
    ],
    fonti: [
      { nome: 'Accordo Stato-Regioni rep. atti n. 59/CSR del 17 aprile 2025, punti 3.3 e 3.5 — nel Testo unico D.Lgs. 81/2008 dell’Ispettorato, edizione ottobre 2026', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
    ],
    correlati: ['corsi-obbligatori-sicurezza-lavoro', 'rspp-datore-di-lavoro'],
    corsi: ['formazione-generale-lavoratori-4h', 'formazione-specifica-rischio-basso-4h', 'aggiornamento-lavoratori-tutti-rischi-6h', 'datore-di-lavoro-16h'],
  },

  {
    slug: 'rspp-datore-di-lavoro',
    tema: 'sicurezza',
    titolo: 'RSPP datore di lavoro: quando è possibile e che formazione serve con l’Accordo 2025',
    breve: 'In quali aziende il titolare può fare da RSPP, il nuovo percorso (16 ore + modulo comune + modulo di settore), l’aggiornamento e cosa vale dei vecchi corsi.',
    titoloSeo: 'RSPP Datore di Lavoro: Corso e Requisiti con l’Accordo 2025',
    descrizione:
      'RSPP datore di lavoro con l’Accordo 2025: in quali aziende è possibile, corso di 16 ore, modulo comune e di settore, aggiornamento e vecchi attestati.',
    intro:
      'Nelle aziende più piccole il titolare può fare da RSPP, cioè guidare lui stesso il servizio di prevenzione e protezione. Con l’Accordo Stato-Regioni del 17 aprile 2025 il percorso di formazione è cambiato. Ecco quando è possibile, cosa bisogna frequentare e cosa vale dei corsi fatti prima.',
    inBreve: [
      'Il datore di lavoro può fare da RSPP fino a **30 lavoratori** (artigiani, industria, agricoltura), **20** (pesca) o **200** (altre aziende), salvo le attività escluse.',
      'Il percorso è: corso **datore di lavoro di 16 ore**, poi **modulo comune di 8 ore**, più un **modulo di settore** per agricoltura, pesca, costruzioni e chimico.',
      'La formazione da RSPP **non si fa in e-learning**; l’**aggiornamento** di 8 ore ogni 5 anni sì.',
      'Il corso datore di lavoro di 16 ore va concluso **entro il 24 maggio 2027** da tutti i datori di lavoro.',
      'I vecchi corsi RSPP datore di lavoro (16, 32 o 48 ore) valgono come **credito** per il modulo comune e, con il codice ATECO giusto, per quello di settore.',
    ],
    sezioni: [
      {
        titolo: 'Quando il datore di lavoro può fare da RSPP',
        blocchi: [
          'L’art. 34 del D.Lgs. 81/2008 permette al datore di lavoro di svolgere direttamente i compiti del servizio di prevenzione e protezione, informando prima l’RLS, nei casi dell’Allegato II:',
          {
            ul: [
              '**aziende artigiane e industriali** fino a **30 lavoratori**;',
              '**aziende agricole e zootecniche** fino a **30 lavoratori**;',
              '**aziende della pesca** fino a **20 lavoratori**;',
              '**altre aziende** fino a **200 lavoratori**.',
            ],
          },
          'Sono escluse, tra le altre, le aziende a rischio di incidente rilevante, centrali termoelettriche, impianti nucleari, attività estrattive, fabbriche e depositi di esplosivi, strutture sanitarie di ricovero e cura. Se il datore di lavoro svolge anche primo soccorso e antincendio, deve fare i corsi specifici per quei ruoli.',
        ],
      },
      {
        titolo: 'Il nuovo percorso con l’Accordo 2025',
        blocchi: [
          {
            ol: [
              '**Corso per datore di lavoro, 16 ore**: obbligatorio per tutti i datori di lavoro ed è propedeutico, cioè va fatto prima.',
              '**Modulo comune, 8 ore**: valutazione dei rischi e redazione del DVR, fattori di rischio, misure di prevenzione e protezione, DPI, segnaletica, con un’esercitazione su un caso del proprio settore.',
              '**Modulo integrativo di settore**, solo per alcune attività: agricoltura, silvicoltura e zootecnia (16 ore), pesca (12 ore), costruzioni (16 ore), chimico e petrolchimico (16 ore).',
            ],
          },
          'La formazione da RSPP (modulo comune e moduli integrativi) si svolge **in presenza o in videoconferenza sincrona**: l’Accordo non consente l’e-learning. Il corso da datore di lavoro di 16 ore, invece, si può seguire anche [online](/corsi-sicurezza/datore-di-lavoro-16h).',
        ],
      },
      {
        titolo: 'La scadenza del 24 maggio 2027',
        blocchi: [
          'L’Accordo chiede che **tutti i datori di lavoro** concludano il corso di 16 ore **entro 24 mesi** dalla sua entrata in vigore, il giorno della pubblicazione in Gazzetta Ufficiale (24 maggio 2025): quindi entro il **24 maggio 2027**. Vale anche per chi non fa da RSPP.',
          'I corsi per datore di lavoro già fatti prima dell’Accordo sono riconosciuti se i contenuti sono conformi; l’aggiornamento parte dalla data di fine corso indicata nell’attestato.',
        ],
      },
      {
        titolo: 'L’aggiornamento',
        blocchi: [
          'Il datore di lavoro che fa da RSPP si aggiorna ogni **5 anni** con almeno **8 ore**, a partire dalla data di fine del modulo comune. Se ha frequentato un modulo di settore e ne ha ancora bisogno, l’aggiornamento comprende anche quei temi. L’aggiornamento si può fare in e-learning: trovi l’[aggiornamento RSPP datore di lavoro di 8 ore](/corsi-sicurezza/aggiornamento-rspp-datore-lavoro-8h).',
        ],
      },
      {
        titolo: 'Cosa vale dei vecchi corsi',
        blocchi: [
          'Chi ha frequentato il corso RSPP datore di lavoro con l’Accordo del 21 dicembre 2011 conserva un **credito totale per il modulo comune**:',
          {
            ul: [
              '**rischio basso (16 ore)**: credito per il modulo comune;',
              '**rischio medio (32 ore)**: anche per il modulo di agricoltura o pesca, se l’attestato riporta i codici ATECO A 01-03;',
              '**rischio alto (48 ore)**: anche per il modulo costruzioni (ATECO F) o chimico (ATECO C 19-20), se indicati nell’attestato.',
            ],
          },
          'Il corso per datore di lavoro di 16 ore non compare nella tabella dei crediti del vecchio percorso RSPP, e l’Accordo precisa che dove una formazione non è in tabella non c’è credito. Se hai un vecchio attestato RSPP e non sai se ti basta, [scrivici](/chi-siamo): lo verifichiamo insieme.',
        ],
      },
      {
        titolo: 'Cosa rischia chi fa da RSPP senza formazione',
        blocchi: [
          'Il datore di lavoro che svolge i compiti di RSPP senza aver frequentato la formazione prevista rischia l’**arresto da tre a sei mesi** o un’**ammenda da 3.559,60 a 9.112,57 euro** (art. 55, comma 1, lettera b, per la violazione dell’art. 34, comma 2).',
        ],
      },
    ],
    faq: [
      { d: 'Il datore di lavoro può fare da RSPP?', r: 'Sì, nelle aziende artigiane, industriali e agricole fino a 30 lavoratori, nella pesca fino a 20 e nelle altre aziende fino a 200, salvo le attività escluse dall’Allegato II del D.Lgs. 81/2008.' },
      { d: 'Quante ore dura il corso RSPP datore di lavoro?', r: 'Con l’Accordo 2025 servono il corso per datore di lavoro di 16 ore e il modulo comune di 8 ore, più un modulo di 12 o 16 ore per agricoltura, pesca, costruzioni e chimico.' },
      { d: 'Il corso RSPP datore di lavoro si può fare online?', r: 'Il modulo comune e i moduli di settore no: servono aula o videoconferenza sincrona. Il corso datore di lavoro di 16 ore e l’aggiornamento di 8 ore si possono fare in e-learning.' },
      { d: 'Entro quando il datore di lavoro deve fare il corso di 16 ore?', r: 'L’Accordo chiede di concluderlo entro 24 mesi dalla sua entrata in vigore, cioè entro il 24 maggio 2027.' },
      { d: 'Il vecchio corso RSPP datore di lavoro vale ancora?', r: 'Sì come credito per il modulo comune e, se l’attestato riporta il codice ATECO del settore, per il modulo integrativo. Il corso da datore di lavoro di 16 ore non è tra i crediti previsti.' },
    ],
    fonti: [
      { nome: 'Accordo Stato-Regioni rep. atti n. 59/CSR del 17 aprile 2025 (parte II punto 4, parte IV, parte VII) — nel Testo unico D.Lgs. 81/2008 dell’Ispettorato, edizione ottobre 2026', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
      { nome: 'D.Lgs. 81/2008, art. 34, art. 55 e Allegato II — stessa fonte', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
    ],
    correlati: ['corso-sicurezza-online-valido', 'corsi-obbligatori-sicurezza-lavoro'],
    corsi: ['datore-di-lavoro-16h', 'aggiornamento-rspp-datore-lavoro-8h', 'aggiornamento-datore-lavoro-6h'],
  },
  {
    slug: 'quanto-costa-corso-sicurezza-lavoro',
    tema: 'sicurezza',
    titolo: 'Quanto costa un corso di sicurezza sul lavoro',
    breve: 'Da cosa dipende il prezzo dei corsi di sicurezza, i prezzi dei nostri corsi online, chi paga e quanto costa non fare la formazione.',
    titoloSeo: 'Quanto Costa un Corso di Sicurezza sul Lavoro: Prezzi e Fattori',
    descrizione:
      'Quanto costa un corso di sicurezza sul lavoro: cosa fa variare il prezzo, prezzi dei corsi online, chi paga, finanziamenti e costo delle sanzioni.',
    intro:
      'Il prezzo di un corso di sicurezza sul lavoro cambia molto da un corso all’altro: dipende dalle ore, dalla modalità e da quante persone devi formare. Ecco cosa incide sul costo, quanto costano i nostri corsi online e quanto costa, invece, non fare la formazione.',
    inBreve: [
      'Il costo dipende da **ore**, **modalità** (online, videoconferenza o aula) e **numero di partecipanti**.',
      'Online si paga **a partecipante**; in aula conta il costo della **classe** (docente, sede, trasferte).',
      'Paga sempre il **datore di lavoro**: la formazione è in orario di lavoro e non costa nulla al lavoratore.',
      'Alcuni Avvisi dei **fondi interprofessionali** finanziano anche la formazione obbligatoria, a certe condizioni.',
      'Non fare la formazione costa di più: ammenda fino a **7.403,96 euro**, raddoppiata oltre i 5 lavoratori.',
    ],
    sezioni: [
      {
        titolo: 'Cosa fa variare il prezzo',
        blocchi: [
          {
            ul: [
              '**Durata**: un corso di 4 ore costa meno di uno di 16 o 32. Le ore minime le fissa l’Accordo Stato-Regioni 2025 per ogni figura.',
              '**Modalità**: l’e-learning ha un prezzo fisso a persona; in aula o in videoconferenza si pagano docente, sede e organizzazione, e il costo si divide tra i partecipanti.',
              '**Numero di partecipanti**: in aula una classe piena costa meno a testa; online il prezzo resta lo stesso per ogni iscritto.',
              '**Corso o aggiornamento**: l’aggiornamento è più breve e quindi costa meno del corso iniziale.',
              '**Soggetto formatore e attestato**: un corso economico ma non conforme all’Accordo non mette in regola l’azienda e va rifatto.',
            ],
          },
        ],
      },
      {
        titolo: 'I prezzi dei nostri corsi online',
        blocchi: [
          'I prezzi di alcuni dei nostri corsi e-learning, a partecipante, con pagamento online al momento dell’iscrizione:',
          { prezzi: ['formazione-generale-lavoratori-4h', 'formazione-specifica-rischio-basso-4h', 'aggiornamento-lavoratori-tutti-rischi-6h', 'datore-di-lavoro-16h', 'dirigenti-12h', 'rls-32h', 'aggiornamento-rspp-datore-lavoro-8h'] },
          'Tutti i corsi, con programma e attestato, sono nel catalogo dei [corsi di sicurezza sul lavoro online](/corsi-sicurezza). I corsi che non si possono fare online (preposti, antincendio, primo soccorso) li organizziamo in presenza, con un preventivo sulla base di sede e numero di partecipanti.',
        ],
      },
      {
        titolo: 'Chi paga e i costi che non si vedono',
        blocchi: [
          'La formazione è un obbligo del datore di lavoro: si svolge **durante l’orario di lavoro** e **non può costare nulla al lavoratore** (art. 37, comma 12, D.Lgs. 81/2008).',
          'Oltre al prezzo del corso, il datore di lavoro paga le ore di lavoro dedicate alla formazione e, per l’aula, eventuali trasferte e fermi. L’e-learning, dove è consentito, riduce questi costi perché ognuno lo segue quando il lavoro lo permette.',
        ],
      },
      {
        titolo: 'Si può farla finanziare?',
        blocchi: [
          'I **fondi interprofessionali** finanziano la formazione dei dipendenti con lo 0,30% che l’azienda versa già all’INPS. Per la formazione obbligatoria sulla sicurezza dipende dallo strumento: alcuni Avvisi la ammettono con condizioni precise (in orario di lavoro, con attestati conformi), altri la escludono. Come funziona lo trovi nella [guida ai fondi interprofessionali](/guide/fondi-interprofessionali) e in quella su [FonARCom](/guide/fonarcom).',
          'I nostri corsi online invece sono a pagamento e non passano dai fondi. Per un piano finanziato, [verifichiamo insieme le risorse della tua azienda](/formazione-finanziata).',
        ],
      },
      {
        titolo: 'Quanto costa non farla',
        blocchi: [
          'Se manca la formazione obbligatoria di lavoratori, preposti, dirigenti, addetti alle emergenze o RLS, il datore di lavoro e il dirigente rischiano l’**arresto da due a quattro mesi** o un’**ammenda da 1.708,61 a 7.403,96 euro** (art. 55, comma 5, lettera c). Gli importi **raddoppiano** se la violazione riguarda più di 5 lavoratori e **triplicano** oltre i 10.',
          'Quali corsi servono, figura per figura, lo trovi nella guida ai [corsi obbligatori sulla sicurezza](/guide/corsi-obbligatori-sicurezza-lavoro).',
        ],
      },
    ],
    faq: [
      { d: 'Quanto costa un corso di sicurezza per i lavoratori?', r: 'Dipende da ore e modalità. Online, i nostri corsi per lavoratori hanno un prezzo fisso a partecipante, indicato nella scheda di ogni corso; in aula il costo dipende da sede e numero di partecipanti.' },
      { d: 'Chi paga il corso di sicurezza?', r: 'Il datore di lavoro. La formazione si svolge durante l’orario di lavoro e non può comportare costi per il lavoratore.' },
      { d: 'Il corso online costa meno di quello in aula?', r: 'Di solito sì, perché non ci sono docente in aula, sede e trasferte, e ognuno lo segue quando può. Ma si può fare online solo per i corsi che l’Accordo Stato-Regioni 2025 consente in e-learning.' },
      { d: 'Si può pagare il corso con i fondi interprofessionali?', r: 'Per la formazione obbligatoria dipende dallo strumento del fondo: alcuni Avvisi la finanziano con condizioni, altri no. I corsi online a pagamento non passano dai fondi.' },
    ],
    fonti: [
      { nome: 'Ispettorato Nazionale del Lavoro — Testo unico D.Lgs. 81/2008, edizione ottobre 2026 (artt. 37 e 55)', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
      { nome: 'FonARCom — Avviso 04/2026 Voucher Azienda (formazione obbligatoria ammessa con condizioni)', url: 'https://www.fonarcom.it/wp-content/uploads/2026/06/AVVISO-04-2026-VOUCHER-AZIENDA.pdf' },
    ],
    correlati: ['corsi-obbligatori-sicurezza-lavoro', 'corso-sicurezza-online-valido'],
    corsi: ['formazione-generale-lavoratori-4h', 'aggiornamento-lavoratori-tutti-rischi-6h', 'datore-di-lavoro-16h'],
  },

  {
    slug: 'addetti-antincendio-primo-soccorso',
    tema: 'sicurezza',
    titolo: 'Addetti antincendio e primo soccorso: chi deve fare i corsi e quante ore',
    breve: 'Obbligo di designare gli addetti alle emergenze, livelli di rischio incendio, gruppi A, B e C del primo soccorso, ore dei corsi e aggiornamenti.',
    titoloSeo: 'Corso Antincendio e Primo Soccorso: Chi Deve Farlo e Quante Ore',
    descrizione:
      'Addetti antincendio e primo soccorso: obbligo di designazione, livelli 1-2-3 (DM 2 settembre 2021), gruppi A-B-C (DM 388/2003), ore dei corsi e aggiornamenti.',
    intro:
      'In ogni azienda qualcuno deve sapere cosa fare in caso di incendio o di malore. Sono gli addetti alle emergenze: il datore di lavoro li deve designare e formare. Ecco chi sono, come si calcolano le ore dei corsi e ogni quanto vanno aggiornati.',
    inBreve: [
      'Il datore di lavoro **designa** gli addetti antincendio e primo soccorso (art. 18, comma 1, lettera b); nelle aziende piccole può farlo **lui stesso**.',
      '**Antincendio**: corso di 4, 8 o 16 ore secondo il **livello di rischio** (1, 2 o 3), aggiornamento **almeno ogni 5 anni**.',
      '**Primo soccorso**: 16 ore nelle aziende del **gruppo A**, 12 nei **gruppi B e C**; aggiornamento **ogni 3 anni**.',
      'Entrambi hanno una **parte pratica in presenza**: non si possono fare in e-learning.',
    ],
    sezioni: [
      {
        titolo: 'L’obbligo di designare gli addetti',
        blocchi: [
          'L’art. 18, comma 1, lettera b) del D.Lgs. 81/2008 obbliga il datore di lavoro a **designare preventivamente** i lavoratori incaricati di prevenzione incendi e lotta antincendio, evacuazione, salvataggio, primo soccorso e gestione dell’emergenza. Il numero non è fisso: dipende dalla valutazione dei rischi, dalle dimensioni e dai turni.',
          'Nelle aziende dove può fare da RSPP (vedi la [guida all’RSPP datore di lavoro](/guide/rspp-datore-di-lavoro)) il datore di lavoro può svolgere anche questi compiti, frequentando gli stessi corsi (art. 34, comma 2-bis).',
          'Se gli addetti non sono formati, il datore di lavoro e il dirigente rischiano l’arresto da due a quattro mesi o un’ammenda da 1.708,61 a 7.403,96 euro (art. 55, comma 5, lettera c, per la violazione dell’art. 37, comma 9).',
        ],
      },
      {
        titolo: 'Antincendio: i tre livelli e le ore',
        blocchi: [
          'Il **D.M. 2 settembre 2021** collega il corso al livello di rischio incendio dell’attività:',
          {
            ul: [
              '**Livello 3 — corso di 16 ore**: attività a rischio elevato, per esempio stabilimenti a rischio di incidente rilevante, depositi al chiuso di materiali combustibili oltre 20.000 m², attività commerciali ed espositive aperte al pubblico oltre 10.000 m², alberghi con oltre 200 posti letto, ospedali e case di riposo, scuole e uffici con oltre 1.000 persone presenti.',
              '**Livello 2 — corso di 8 ore**: attività soggette ai controlli dei Vigili del Fuoco (allegato I del D.P.R. 151/2011) non di livello 3, e cantieri con sostanze infiammabili e fiamme libere, esclusi quelli interamente all’aperto.',
              '**Livello 1 — corso di 4 ore**: tutte le altre attività, dove le sostanze e le condizioni di lavoro rendono poco probabili incendi e propagazione delle fiamme.',
            ],
          },
          'L’aggiornamento va fatto **almeno ogni 5 anni**: 2, 5 o 8 ore secondo il livello. Solo la **parte teorica** può essere svolta a distanza in modalità **sincrona** (videoconferenza); le esercitazioni con gli estintori sono in presenza. Per alcune attività (allegato IV del decreto) gli addetti devono anche ottenere l’**attestato di idoneità tecnica** dei Vigili del Fuoco.',
          'Il **piano di emergenza** scritto, con i nomi degli addetti, è obbligatorio nei luoghi con almeno 10 lavoratori, in quelli aperti al pubblico con più di 50 persone presenti insieme e nelle attività soggette ai controlli dei Vigili del Fuoco.',
        ],
      },
      {
        titolo: 'Primo soccorso: gruppi A, B e C',
        blocchi: [
          'Il **D.M. 388/2003** classifica le aziende in tre gruppi:',
          {
            ul: [
              '**Gruppo A**: attività industriali a rischio di incidente rilevante, centrali termoelettriche, impianti nucleari, attività estrattive, lavori in sotterraneo, fabbriche di esplosivi; aziende con più di 5 lavoratori in settori con indice infortunistico INAIL di inabilità permanente superiore a 4; aziende agricole con più di 5 lavoratori a tempo indeterminato.',
              '**Gruppo B**: aziende con 3 o più lavoratori che non rientrano nel gruppo A.',
              '**Gruppo C**: aziende con meno di 3 lavoratori che non rientrano nel gruppo A.',
            ],
          },
          'Il corso dura **16 ore** nel gruppo A e **12 ore** nei gruppi B e C, con parte teorica e pratica tenuta da personale medico. La formazione va **ripetuta ogni 3 anni**, almeno per la parte pratica. Le aziende di gruppo A e B tengono la **cassetta di pronto soccorso**, quelle di gruppo C il **pacchetto di medicazione**; le aziende di gruppo A comunicano la propria classificazione all’ASL.',
        ],
      },
      {
        titolo: 'Come organizzare i corsi',
        blocchi: [
          'Antincendio e primo soccorso non si possono seguire in e-learning: li organizziamo **in presenza presso la tua sede**, con docenti qualificati e, per il primo soccorso, personale medico. Chiedi un preventivo con il pulsante in questa pagina indicando numero di addetti, livello di rischio incendio e gruppo dell’azienda.',
          'Gli altri obblighi formativi sono nella guida ai [corsi obbligatori sulla sicurezza](/guide/corsi-obbligatori-sicurezza-lavoro); ore e scadenze di tutti i corsi nella pagina [durata e scadenza dei corsi](/durata-scadenza-corsi-sicurezza).',
        ],
      },
    ],
    faq: [
      { d: 'Quanti addetti antincendio e primo soccorso servono?', r: 'La legge non fissa un numero: il datore di lavoro lo stabilisce con la valutazione dei rischi, tenendo conto di dimensioni, turni e presenza effettiva dei lavoratori.' },
      { d: 'Quante ore dura il corso antincendio?', r: '4 ore per le attività di livello 1, 8 per il livello 2 e 16 per il livello 3, secondo il D.M. 2 settembre 2021. L’aggiornamento è almeno ogni 5 anni.' },
      { d: 'Quante ore dura il corso di primo soccorso?', r: '16 ore per le aziende del gruppo A e 12 ore per i gruppi B e C (D.M. 388/2003). La formazione va ripetuta ogni 3 anni, almeno per la parte pratica.' },
      { d: 'Il corso antincendio si può fare online?', r: 'Solo la parte teorica, in videoconferenza sincrona. Le esercitazioni pratiche si fanno in presenza; l’e-learning asincrono non è ammesso.' },
      { d: 'Il datore di lavoro può fare da addetto antincendio e primo soccorso?', r: 'Sì, nelle aziende in cui può svolgere direttamente i compiti di RSPP, frequentando gli stessi corsi previsti per gli addetti.' },
    ],
    fonti: [
      { nome: 'Ispettorato Nazionale del Lavoro — Testo unico D.Lgs. 81/2008, edizione ottobre 2026 (artt. 18, 34, 37, 55; D.M. 388/2003; D.M. 2 settembre 2021)', url: 'https://www.ispettorato.gov.it/files/2026/10/TU-81-08-Ed.-Ottobre-2026.pdf' },
    ],
    correlati: ['corsi-obbligatori-sicurezza-lavoro', 'rspp-datore-di-lavoro'],
    corsi: [],
    preventivo: 'Ciao, vorrei un preventivo per i corsi antincendio e primo soccorso in presenza.',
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
  if (b.prezzi) return `<p><a href="${base}/corsi-sicurezza">Prezzi aggiornati nel catalogo dei corsi</a></p>`;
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
