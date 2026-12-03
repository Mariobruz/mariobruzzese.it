# Comparazione strategica: ScannerISBN.it vs. competitor globali e italiani

**Obiettivo del documento**: definire la strategia per portare **scannerisbn.it** a essere la **#1 web app italiana per la catalogazione di libri**.

**Data analisi**: maggio 2026
**Prepared by**: MB Consulting

---

## 1. Executive Summary

Il mercato italiano della catalogazione libri è oggi **frammentato e sottoservito sul piano web nativo**. Tre evidenze guidano la nostra tesi:

1. **Non esiste oggi una "Goodreads italiana" vincente sul web**. aNobii ha 240k utenti attivi (dato 2016, oggi probabilmente eroso) ed è percepito come legacy; Bibliogram è verticale sulle scuole; Libib e LibraryThing sono in inglese; Calibre è desktop-only.
2. **L'angolo "scansione ISBN istantanea da camera" è poco difeso**: Libib lo offre solo via app mobile, StoryGraph non lo fa nativamente, LibraryThing è desktop-first, Bibliogram lo ha ma chiuso nel walled garden scolastico. ScannerISBN.it è già **PWA web-based**: questo è il **wedge competitivo**.
3. **Il gap italiano vero è B2C + IT-native + web + PWA con scansione istantanea e integrazione OPAC SBN**. Nessun player copre tutti e quattro i quadranti contemporaneamente.

### Tesi centrale

> ScannerISBN.it può diventare #1 in Italia se si posiziona come **"l'app web italiana per chi ha libri reali in casa"** — non un social di lettori (territorio aNobii/Goodreads), ma uno **strumento operativo** (catalogare, valutare, vendere, donare, prestare, condividere con la propria biblioteca). Il vantaggio è: **PWA web (no app store), italiano nativo, integrazione OPAC SBN, valutazione usato — quattro feature che nessun competitor copre insieme**.

### 5 takeaway azionabili

- **Localizzazione hardcore (OPAC SBN + IBS + Libraccio + Mondadori Store) è la vera moat**: i competitor globali non la faranno mai e Bibliogram non l'ha priorizzata.
- **Pricing attuale (€9.99/mese, €79/anno, €49 lifetime) è competitivo** ma il **Lifetime €49 una tantum è un'arma di acquisizione potentissima**: usalo come hook in tutte le campagne SEO/social.
- **Aggiungere "stima valore usato" e "vendi su Libraccio/Comprovendolibri"** trasforma scannerisbn.it da catalogazione passiva a **strumento di monetizzazione personale** → frequenza d'uso e willingness-to-pay esplodono.
- **Bookstagram/BookTok IT è canale di crescita primario**: aNobii lo sta cavalcando con Mondadori, ScannerISBN deve farsi vedere lì con creator-fit per "biblioteca personale visibile".
- **B2B leggero (parrocchie, condomini con biblioteca, librerie indipendenti, piccoli musei)** è il revenue layer mancante: Bibliogram lo presidia solo per le scuole, TinyCat è in inglese. Esiste una nicchia da occupare a €15-30/mese.

---

## 2. Tabella comparativa master

| Feature / Competitor | **ScannerISBN.it** | **Libib** | **StoryGraph** | **LibraryThing** | **Zotero** | **BookBuddy Pro** | **BookLore** | **Bibliogram** |
|---|---|---|---|---|---|---|---|---|
| **Origine** | Italia | USA | UK | USA | USA (nonprofit) | USA | Open-source community | Italia (Mamoka Srl) |
| **Web / Mobile / Desktop** | Web (PWA) | Web + iOS + Android | Web + iOS + Android | Web + app limitata | Desktop + mobile + web | iOS / macOS only | Self-hosted (Docker) | Web |
| **Lingua IT supportata?** | **Sì (nativa)** | No | No (EN/CS/FR/SV) | Parziale (UI tradotta, contenuti EN) | Parziale | No | No | **Sì (nativa)** |
| **Free tier** | Sì — 10 scan/giorno, PDF max 50 libri | Sì — 5.000 item, 100 collezioni | Sì — gran parte feature | Sì — illimitato (dal 2020) | Sì — 300 MB storage | Sì — max 50 libri | Sì (self-hosted) | Sì — max 250 libri |
| **Prezzo Pro** | €9.99/mese · €79/anno · **€49 lifetime** | $9/mese · $99/anno (Ultimate $900/anno) | $4.99/mese · $49.99/anno | Free (TinyCat B2B: $3-35/mese) | $20-$120/anno (storage) | IAP "unlimited" + $17.99 bundle | Free (self-hosted) | n.d. pubblicamente, B2B scuole |
| **Scansione ISBN camera** | **Sì (web PWA, no app)** | Sì (solo app mobile) | No nativa | Limitata (app) | No (manuale o BibTeX) | Sì (iOS) | No | Sì (web) |
| **Catalogazione (limite #)** | Illimitato in Pro | 5k free / illimitato Pro | Illimitato | Illimitato | Illimitato (storage-bound) | 50 free / illimitato Pro | Illimitato | 250 free / illimitato a pagamento |
| **Wishlist / Letture / Letti** | Parziale (mensole tematiche) | Sì | Sì (full) | Sì (full) | No (è bibliografia) | Sì | Limitata | Sì |
| **Recensioni & rating** | No / debole | Sì | Sì (granulare) | Sì (community) | No | Sì | Sì | Sì (scolastiche) |
| **Social / community** | No | Minima | **Forte** | **Forte (storica)** | No | No | No | Verticale scuole |
| **Stats di lettura** | Base (autori/editori/generi) | Base | **Best-in-class** (mood/pace/length) | Buone | n/a | Buone | Buone | Base |
| **Export dati (CSV/PDF/XLSX)** | **Sì (PDF/XLSX/CSV/JSON)** | Sì (CSV) | Sì (CSV) | Sì (CSV, multi) | Sì (BibTeX, CSV) | Sì (CSV) | Sì | Limitato |
| **Integrazione Goodreads** | No | Import CSV | Import CSV | Import CSV | No | Import CSV | No | No |
| **OPAC SBN / bibl. IT** | **Sì (sorgente)** | No | No | Parziale (Z39.50 generico) | Parziale | No | No | No (sorprendentemente) |
| **Audiobook tracking** | No | Sì (musica, no audiobook nativo) | Sì | Limitato | No | Limitato | Sì (via Audiobookshelf integ.) | No |
| **Mood / pace tagging** | No | No | **Sì (USP)** | No | No | No | No | No |
| **Stima valore usato** | **Sì (Pro)** | No | No | No | No | No | No | No |
| **API pubblica** | No (interna) | No | No | Sì (storica) | Sì (matura) | No | Sì (self-hosted) | No |
| **B2B / biblioteche** | No (ancora) | Sì (Ultimate $900) | No | Sì (TinyCat) | Università | No | No | **Sì (verticale scuole IT)** |
| **Punto di forza principale** | PWA web · italiano · OPAC SBN · scansione zero-friction · lifetime €49 | UX semplice · multi-media · 700k+ utenti | Stats mood/pace · 5M utenti · Goodreads-alternative narrative | Database 155M libri · community storica · gratis | Standard accademico · open source | Veterano iOS · offline · iCloud | Self-hosting · reader integrato | Italiano · verticale scuole presidiato |
| **Punto di debolezza principale** | Awareness bassa · no social · no audiobook · brand "scanner" (tecnico) | No IT · scanning fail ~42% (Libib) · niente OPAC | No IT · web UX datata · niente scansione nativa | UI 2008 · niente scansione web fluida | Curve di apprendimento · no consumer | iOS-only · niente cloud sync nativo open · costi nascosti | Tecnico (Docker) · niente B2C web · zero IT | Solo scuole · no B2C · no app mobile · no marketplace usato |

> **Stima qualitativa**: alcuni dati di numero utenti sono pubblici (StoryGraph 5M, LibraryThing 2.6M, Libib 700k+, aNobii 240k attivi nel 2016); Bibliogram e ScannerISBN non comunicano metriche.

---

## 3. Deep-dive per competitor

### 3.1 Libib (USA)

**Posizionamento**: "Library management app for everything" — libri, film, musica, videogiochi, board game. Generalista del personal collection management.
**Target**: hobbisti collezionisti USA + piccole biblioteche / scuole (piano Ultimate).
**USP**: facilità d'uso, batch scanning rapido tramite app, multi-media in un solo posto.
**Business model**: freemium classico ($0 → $9/mese → $900/anno multi-manager).
**Design/UX**: pulito, moderno, una delle migliori UX nel settore (riconoscimento Book Riot, Capterra).
**Mobile**: app iOS/Android mature; web pure.
**Community**: 700k+ utenti dichiarati ma **niente social vero** (no feed, no recensioni pubbliche aggregate).
**Differenzianti**: multi-media reale + Ultimate plan con SSO Google/Microsoft (raro a questo prezzo).
**Cosa rubare per ScannerISBN**:
- **Batch scan rapidissimo** (Libib qui è benchmark).
- Tier Ultimate B2B con SSO → applicabile a scuole/parrocchie/cooperative IT.
- Linguaggio marketing "your library, your way" — semplice e ownership-driven.

**Cosa evitare**: scanning fail rate ~42% segnalato in reviews → ScannerISBN deve **stra-comunicare** la qualità del riconoscimento (multi-database: ISBNdb + Google Books + Open Library + OPAC SBN già fa la differenza).

---

### 3.2 The StoryGraph (UK)

**Posizionamento**: "Alternativa Amazon-free a Goodreads, basata su dati, non socialmente tossica". Fondata 2019 da Nadia Odunayo.
**Target**: lettori voraci, ex-Goodreads disillusi, Millennials/Gen-Z anglofoni.
**USP**: **stats by mood, pace, length, genre** — feature unica nel mercato. Annual wrap-up alla Spotify.
**Business model**: freemium con **Plus a $4.99/mese o $49.99/anno** (prezzo accessibilissimo).
**Crescita**: **5M utenti a gennaio 2026** (+1M in 9 mesi). Post-elezioni USA 2024: +25k iscritti/giorno per ondata "anti-Amazon". Vincitore App Store Award 2025.
**Design/UX**: web moderno ma denso; app più curata.
**Community**: Buddy Reads, Book Clubs, Readalongs.
**Differenzianti**: **mood/pace tagging come nessun altro** + narrativa "etica" molto forte.

**Cosa rubare**:
- **Annual reading wrap-up** stile Spotify (PDF/immagine condivisibile) → engine virale + SEO bonus.
- **Tagging mood/pace** → adatta per il mercato IT come "ritmo" e "atmosfera".
- **Narrativa "alternativa etica e italiana"** — perfetta per ScannerISBN: "no Amazon-Goodreads, dati tuoi, server EU/IT, in italiano".

**Cosa evitare**: dipendenza eccessiva da un solo USP (le stats); pochi utenti pagano davvero il Plus. Non costruire intera value prop su stats.

---

### 3.3 LibraryThing (USA)

**Posizionamento**: catalogazione "seria" — librarian-grade. **155M libri catalogati**, 2.6M utenti.
**Target**: bibliofili intensi, collezionisti, mini-biblioteche (via TinyCat).
**USP**: **import da 2.000+ biblioteche via Z39.50** (incluso British Library, Library of Congress) — depth bibliografica imbattibile. **Gratis dal 2020**.
**Business model**: free B2C; **TinyCat $3-35/mese B2B** per piccole biblioteche (>3.500 clienti).
**Design/UX**: **datato, anno 2008** — è uno dei suoi punti deboli.
**Community**: forte ma matura/anziana.
**Lingua IT**: parziale (UI sì, contenuti no, scarsa attività italiana).

**Cosa rubare**:
- **TinyCat playbook**: piccola biblioteca = chiesa, museo, condominio, scuola materna, B&B con biblioteca. ScannerISBN può costruire un "TinyCat italiano" a €10-25/mese.
- **Z39.50 / OPAC import massivo** → estendi a OPAC SBN, BNCF, OPAC delle università IT.
- Tagging collaborativo e classificazione (Melvil Decimal System).

**Cosa evitare**: UI legacy. ScannerISBN ha già il vantaggio di partire mobile-first PWA — non comprometterlo.

---

### 3.4 Zotero (USA, nonprofit)

**Posizionamento**: bibliografia + citation manager per ricerca accademica. Non è un competitor diretto B2C lettori, ma **lo è per docenti universitari, dottorandi, ricercatori che catalogano libri**.
**Target**: accademici, studenti universitari, ricercatori.
**USP**: open source nonprofit + 9.000 stili citazione + integrazione Word/Google Docs.
**Business model**: free + storage paid ($20-$120/anno).
**Design/UX**: funzionale ma di nicchia accademica.
**API**: matura e ben documentata.

**Cosa rubare**:
- **Web Connector**: estensione browser che salva qualsiasi pagina libro (Amazon, IBS) come record bibliografico. ScannerISBN potrebbe avere un'estensione Chrome "salva ISBN da IBS/Libraccio/Mondadori Store con un click".
- **Open API + open data**: differenziatore di fiducia in un mercato che teme lock-in.

**Cosa evitare**: linguaggio accademico. Resta consumer-friendly.

---

### 3.5 BookBuddy Pro (USA — iOS-only)

**Posizionamento**: veterano iOS (dal 2010) per personal library tracking.
**Target**: utenti Apple, collezionisti home library.
**USP**: maturità, iCloud sync, supporto Bluetooth scanner.
**Business model**: free (50 libri) + IAP unlimited + bundle $17.99.
**Design/UX**: classico iOS, datato ma solido.

**Cosa rubare**:
- **Bluetooth handheld scanner support** per power user (librai indipendenti). Feature niche ma vendi-bene a librai usato.
- Categorie "Borrowed" / "Lent" → tracking **prestiti tra amici** (poco presidiato).

**Cosa evitare**: lock-in piattaforma. Restare web-PWA è già un vantaggio.

---

### 3.6 BookLore (open source, self-hosted)

**Posizionamento**: "Plex per i tuoi libri" — self-hosted, multi-user, con reader integrato per EPUB/PDF/comics.
**Target**: r/selfhosted, homelab community, anti-Amazon tech-savvy.
**USP**: completo self-hosting + reader + sync Kobo/KOReader + OPDS.
**Business model**: open source (GPL-3.0), 0 fatturato diretto.
**Lingua IT**: assente.

**Cosa rubare**:
- **BookDrop**: cartella sorvegliata in cui droppi file e il sistema fa auto-metadata. Per ScannerISBN: "uploada foto della libreria → AI riconosce le coste" (già presente come AI vision: spingilo molto di più).
- **Multi-user permission**: utile per la roadmap B2B leggero.

**Cosa evitare**: barriera Docker. ScannerISBN deve restare zero-friction.

---

### 3.7 Bibliogram.it (Italia — Mamoka Srl) — competitor IT diretto

**Trattamento speciale**: questo è **il competitor da spodestare** sul piano del posizionamento "italiano di catalogazione libri".

**Posizionamento**: cloud per **biblioteche scolastiche innovative** — verticale puro su scuole italiane (insegnanti, alunni, istituti comprensivi).
**Target**: scuole italiane (primarie e secondarie). NON B2C.
**USP**: italiano nativo + funzionalità engagement bimbi (recensioni con disegni!) + dashboard insegnante.
**Business model**: **freemium B2B school-based** (free fino a 250 libri, poi piani non pubblicati). Modello consultivo/istituzionale.
**Design/UX**: pulito, child-friendly. Apprezzato da insegnanti in case study sul loro blog.
**Mobile**: web-responsive, niente app native.
**Distribuzione**: SEO + LinkedIn B2B + presenza convegni educativi.
**Lingua**: solo italiano.
**OPAC SBN**: **sorprendentemente assente** dal materiale pubblico (analisi di maggio 2026).

**Debolezze chiave di Bibliogram (= opportunità per ScannerISBN)**:
1. **Zero B2C**: non parla a singoli lettori/collezionisti.
2. **Zero marketplace usato**: non gestisce vendita/donazione.
3. **Zero scansione mobile-native su iOS/Android dedicata** (solo web responsive).
4. **Zero integrazione SBN documentata**: shock, dato il target scuole.
5. **Zero presenza Bookstagram/BookTok**: il loro tono è istituzionale.
6. **Pricing non trasparente**: blocca il funnel inbound.

**Strategia anti-Bibliogram**:
- **Non sfidarlo sulle scuole**: territorio costoso (gare, MEPA, formazione docenti). Lascia loro le scuole o **assediare con piano "scuola lite"** a €0 per <500 libri come acquisition.
- **Vinci sul B2C** dove non c'è: lettori, collezionisti, piccoli librai, condomini con bookcrossing, B&B, chiese, gruppi di lettura. **Questo è il vero mercato non presidiato**.
- **Vinci sui channel social** che Bibliogram ignora: Bookstagram IT, TikTok, Reddit Italia.

---

### 3.8 aNobii (Italia, Ovolab dal 2019)

**Note**: non era nella lista esplicita ma è **il vero benchmark di "social libri italiano"** — va tenuto in considerazione.

**Posizionamento**: social network italiano dei lettori. **240k utenti attivi dichiarati nel 2016**, oggi probabilmente eroso ma con base storica forte.
**Target**: lettori italiani 30-55 anni, ex-power-user Goodreads.
**USP**: brand storico + database 7M titoli + community storica.
**Business model**: free, possibili B2B librerie (bookstores.anobii.com).
**Mobile**: app iOS/Android (rilanciate da Mondadori 2018 e mantenute).
**Debolezze**: UX legacy, manca scansione zero-friction, manca stima usato, percepito "vecchio".

**Cosa significa per ScannerISBN**: aNobii non è un competitor diretto sulla **catalogazione** (ScannerISBN è 10x più rapido a far entrare un libro nel catalogo), ma lo è sul **mindshare "tengo traccia dei miei libri in italiano"**. Posizionamento corretto: **ScannerISBN è lo strumento, aNobii è il social. Sono complementari, non sostituti.** → si potrebbe persino offrire export verso aNobii come feature.

---

## 4. Matrice di posizionamento 2x2

**Asse X**: Catalogazione profonda (sinistra) ↔ Scansione veloce / strumento operativo (destra)
**Asse Y**: Social / community (alto) ↔ Privato / tool personale (basso)

```
                 SOCIAL / COMMUNITY
                          ▲
                          │
   LibraryThing  ●        │        ● StoryGraph
   (catalog deep │        │        (stats deep
    + social     │        │        + social)
    legacy)      │        │
                 │        │
   aNobii  ●     │        │
   (IT social    │   ZONA LIBERA  ←── ScannerISBN
    legacy)      │   IT B2C       puo' presidiarla
                 │   scansione    espandendo verso
                 │   +social      l'alto-destra
   ──────────────┼────────────────────────────────►
   CATALOG       │                          OPERATIVO/
   PROFONDA      │                          SCANSIONE
                 │                          VELOCE
                 │        │
                 │        │              ● ScannerISBN
   Zotero ●      │        │              ● BookBuddy
   (research     │        │              ● Bibliogram (scuole)
   biblio)       │        │              ● Libib
                 │        │
                 │        │
   BookLore ●    │        │
   (self-hosted, │        │
   reader)       │        │
                          │
                          ▼
                 PRIVATO / TOOL PERSONALE
```

**Spazio libero**: il **quadrante in alto a destra** ("scansione veloce + social/community") è oggi **vuoto in Italia**. ScannerISBN parte in basso-destra; può scalare verso l'alto aggiungendo **feed leggero di "cosa sta leggendo la tua cerchia" + condivisione mensole pubbliche con URL pulito + recensioni private→pubbliche on demand**. Non serve diventare un social pieno (rischio aNobii-style) — basta una **layer sociale opzionale**.

---

## 5. Gap analysis: cosa manca a ScannerISBN.it

| Feature | Presente in | Assente in ScannerISBN | Priorità | Effort | Impatto atteso |
|---|---|---|---|---|---|
| Wishlist / Letti / In lettura (stati canonici) | Libib, StoryGraph, LibraryThing, aNobii, BookBuddy | Solo "mensole tematiche" generiche | **P0** | S | Alto — sblocca SEO "letture 2026", retention |
| Recensioni & rating | Tutti i social-oriented | Assente | **P0** | M | Alto — UGC = SEO + virality |
| Annual reading wrap-up (Spotify-style) | StoryGraph | Assente | **P0** | M | Altissimo — virale, SEO, branding |
| Stats mood / pace | StoryGraph | Assente | P1 | M | Medio — differenziante ma non vital IT |
| Audiobook tracking | StoryGraph, BookLore, Libib (musica) | Assente | P1 | M | Medio — mercato audiobook IT in crescita |
| API pubblica (read-only) | LibraryThing, Zotero | Assente | P1 | M | Medio — sblocca integrazioni terze |
| Estensione browser "salva ISBN da IBS/Amazon/Libraccio" | Zotero connector | Assente | P1 | M | Alto — power-user moat |
| Feed sociale leggero (chi segui, cosa legge) | StoryGraph, aNobii | Assente | P1 | L | Alto su retention |
| Multi-user collezioni condivise (famiglia, classe) | Libib Pro, LibraryThing, BookLore | Assente | P1 | M | Alto B2B-leggero |
| OPAC SBN come fonte (già presente) | — | Già presente | — | — | — già attivo, **comunicarlo MEGLIO** |
| MLOL integration (prestito digitale) | — | Assente | P2 | L | Medio — segnale qualitativo |
| Bookcrossing / location-based "libri vicino a te" | Nessuno | Assente | P2 | L | Alto se eseguito (USP italiano) |
| Marketplace usato (Libraccio/Comprovendolibri) | Nessuno | Assente (stima valore sì) | P1 | M | Alto — monetizzazione e frequenza |
| Bluetooth handheld scanner | BookBuddy | Assente | P2 | S | Basso ma chiude vendita librai indip. |
| Dewey/Melvil classificazione | LibraryThing | Assente | P2 | M | Medio (B2B biblioteche) |
| Tier B2B "piccola biblioteca" | TinyCat, Libib Ultimate, Bibliogram | Assente | P1 | M | Alto — nuovo revenue stream |
| Onboarding multilingua reale (>2) | Tutti i grandi | Solo IT + EN | P2 | S | Basso oggi, alto in espansione EU |
| Reader integrato (EPUB/PDF) | BookLore, Zotero | Assente | P2 | L | Basso — fuori focus |
| Goodreads CSV import | Tutti i social | Da verificare | **P0** | S | Alto — abbatte switching cost |
| Theme dark mode + accessibilità (WCAG AA) | Tutti | Da verificare | P1 | S | Alto su retention |

**Legenda priorità**: P0 = entro 90 giorni; P1 = entro 180 giorni; P2 = entro 365 giorni.
**Effort**: S < 2 settimane, M = 2-6 settimane, L > 6 settimane.

---

## 6. Strategia per diventare #1 in Italia

### Leva 1 — Prodotto: top 7 feature da spedire subito

1. **Stati canonici libro** (Wishlist · In lettura · Letto · Posseduto · Prestato · Donato · In vendita) con switch rapido dalla mensola → **abilita SEO "letture 2026" e funnel social**.
2. **Recensioni + rating 0-5 stelline private/pubbliche** → UGC = SEO + virality.
3. **Annual reading wrap-up condivisibile** (PNG + URL pubblico) → motore organico free; rilascia a dicembre per massimo effetto.
4. **Goodreads/aNobii CSV import** → demolisci switching cost per i power user.
5. **Stima valore usato + link "vendi su Libraccio/Comprovendolibri"** (già in roadmap se PRO ha "book valuation") → moltiplica retention.
6. **Estensione Chrome "Aggiungi a ScannerISBN" da IBS/Mondadori/Amazon.it/Libraccio** → power user moat e percepibile "professionalità".
7. **Multi-user condiviso (famiglia, classe, biblioteca parrocchiale)** con ruoli base (admin/membro) → apre il B2B leggero.

### Leva 2 — Localizzazione IT (la moat vera)

Cinque integrazioni che nessun competitor globale farà mai:

1. **OPAC SBN come sorgente prioritaria** (già attivo, **comunicalo nella homepage con badge esplicito**).
2. **MLOL — prestito digitale**: bottone "vedi se è prestabile nella tua biblioteca MLOL" su ogni scheda. Negozia partnership.
3. **Amazon.it + IBS + Libraccio + Mondadori Store + Hoepli**: scraper/affiliate links per prezzo nuovo/usato in tempo reale → revenue affiliate + value evidente.
4. **Comprovendolibri.it + Libreriadelleducazione**: vetrina rapida "vendi questo libro" con prefilled da catalogo.
5. **API ANS / ISTAT lettori**: pubblica annualmente report "Cosa legge l'italiano" basato su dati ScannerISBN aggregati → PR seeding annuale.

### Leva 3 — SEO & content (keyword cluster IT)

Cluster prioritari (volumi ricerca stimati qualitativamente — verificare con Ahrefs/Semrush):

**Cluster A — Bottom of funnel (alto intent)**
- "app per catalogare libri" / "programma per catalogare libri"
- "scanner ISBN online" / "scansiona ISBN"
- "catalogo libri online gratuito"
- "biblioteca personale online"
- "inventario libri Excel" / "alternativa Excel libri"
- "come catalogare libri di casa" (intent guida → conversione tool)

**Cluster B — Mid funnel (educativo)**
- "alternativa Goodreads italiano"
- "alternativa aNobii"
- "miglior app per leggere e tenere traccia"
- "app per librai indipendenti"
- "software biblioteca parrocchiale gratis"
- "catalogazione libri biblioteca privata"

**Cluster C — Top of funnel (informazionale)**
- "come si vende un libro usato"
- "quanto vale il mio libro usato"
- "OPAC SBN come funziona"
- "ISBN cos'è e a cosa serve"
- "biblioteca scolastica come organizzarla"

**Tactic**: ogni guida ha **CTA "Scansiona il tuo primo libro in 10 secondi"** + esempio reale, screenshot, video di 20s. Target: 60 articoli in 6 mesi.

**Inbound link strategy**: outreach a Aranzulla.it, Internetto.it, Salvatore Aranzulla, Pino Bruno blog, blog di librerie indipendenti, blog scolastici. Aranzulla in particolare è **menzionato dalla query del cliente** e la sua guida "Come catalogare i libri di casa" merita un pitch dedicato.

### Leva 4 — Community & partnership

- **Bookstagram IT**: top 30 creator italiani — outreach con codice lifetime €49 omaggio in cambio di reel "come catalogare la mia libreria in 5 minuti". Stima: €1.500 di lifetime gifted → 30 reel da 5-50k view = 500k+ view aggregate.
- **BookTok IT**: stessi 20 creator presenti al Book City 2025 (Andrea Collins Amadio, Valentina Ghetti, Martina Levato, Carmelo Romano). Format: "POV: catalogo la mia libreria in 60s".
- **Gruppi Facebook lettori IT**: "Lettori forti" (50k+), "Libri & Co.", "Bookcrossing Italia" — presence editoriale, no spam.
- **Reddit r/Libri**: AMA del founder; rilevante perché r/Libri ha audience tecnica e curiosa.
- **Salone del Libro Torino 2027**: stand piccolo o partnership con editore indipendente (Marsilio, Iperborea, NN). Budget €5-8k stimato.
- **Partnership librerie indipendenti**: 10 librerie selezionate a Roma/Milano/Torino → free B2B in cambio di volantino in cassa.
- **Scuole (lite, no Bibliogram-head-on)**: pacchetto "scuola lite" con co-marketing biblioteche di classe; <500 libri gratis, lascia che gli insegnanti scoprano. Tempo per maturare: 12-18 mesi.
- **aNobii / Mondadori**: explore partnership di **export/import** (no merge) → ScannerISBN come "front-end di scansione" per aNobii. Win-win.

### Leva 5 — Monetizzazione (raccomandazione)

**Modello target a 12 mesi**:

| Tier | Prezzo | Limiti | Target |
|---|---|---|---|
| **Free** | €0 | 10 scan/giorno, 100 libri, wrap-up anno con watermark, no valutazione | Acquisition |
| **Pro mensile** | €4.99/mese (giù da €9.99) | Illimitato + valutazione + export pulito + estensione browser | Lettori voraci |
| **Pro annuale** | €39/anno | come sopra | Best conversion |
| **Lifetime** | **€69 una tantum** (su da €49) | come sopra forever | Power user · acquisition arma |
| **Famiglia/Cerchia** | €69/anno | 5 utenti, mensole condivise | Coppie · famiglie · gruppi di lettura |
| **Small Library** | €15/mese | 3 manager, prestiti base, max 5k libri | Parrocchie · condomini · piccole org |
| **School / Pro library** | €39/mese | come Small + 10 manager, MARC export, SBN sync | Scuole piccole · librerie indip. |

**Razionale**:
- StoryGraph dimostra che **$4.99/mese converte meglio di $9.99/mese** sui consumer libri.
- Lifetime €69 (su da €49) — mantieni il "lifetime" come hook ma rialza marginalmente per migliorare LTV per i late adopter; promuovi €49 solo come "early-bird" con scadenza.
- Tier "Small Library" a €15/mese è il **gap di TinyCat in italiano** — pricing studiatamente sotto TinyCat ($3-35) per chi cerca soluzione IT.

---

## 7. Roadmap 90 / 180 / 365 giorni

### 0-90 giorni — "Fondamenta consumer e parity"

- Stati canonici libro (P0) + recensioni/rating (P0).
- Goodreads/aNobii CSV import (P0).
- Annual wrap-up MVP (rilascio agosto, campagna dicembre).
- Rilancio homepage con narrativa "L'app italiana per la tua biblioteca personale" + badge OPAC SBN evidente.
- Cluster SEO A (10 articoli bottom-funnel pubblicati).
- Outreach 30 Bookstagrammer IT con lifetime gifted.
- Setup analytics & funnel (Plausible o GA4 + Mixpanel/PostHog).
- Pricing tweak: lancia Pro mensile a €4.99 (test A/B vs €9.99).

### 91-180 giorni — "Differenziazione e prima monetizzazione seria"

- Estensione Chrome (P1).
- Stima valore usato + integrazioni Libraccio/Comprovendolibri (P1).
- Multi-user "Famiglia" (P1).
- API pubblica read-only beta.
- Cluster SEO B (15 articoli mid-funnel).
- PR seeding: pitch Aranzulla, Wired Italia, Il Post, La Stampa Tecnologia.
- Partnership 10 librerie indipendenti.
- Wrap-up 2026 lanciato a dicembre con campagna social: target 100k condivisioni.

### 181-365 giorni — "Spodestamento brand-leader IT"

- Tier "Small Library" lanciato (B2B leggero).
- Mood/pace tagging (P1).
- Audiobook tracking + Audible/Storytel integrazione (P1).
- Feed sociale leggero (P1).
- Salone del Libro Torino 2027: presenza.
- Cluster SEO C completo (35 articoli totali).
- Tentativo partnership con MLOL e aNobii/Ovolab.
- Espansione lingue: spagnolo + tedesco (entry EU).

**Milestone "diventare #1 IT"**: a fine giorno 365 puntiamo a:
- 50.000 utenti registrati italiani (free + paid).
- 3.500 paying users (conversion 7%).
- ARR €120k-€180k.
- Posizione #1 Google IT su 8/12 query del cluster A.
- Citazioni in 5 articoli editoriali maggiori IT (Aranzulla, Wired IT, Il Post, AIE, Internetto).
- 2.000+ recensioni utente nel catalogo (UGC).

---

## 8. KPI di successo

**Acquisition**
- Visitatori unici mensili (target M12: 200k).
- Signup rate landing → registered (target: 8%).
- CAC per canale (organic vs social vs paid).
- Posizionamento Google su 30 keyword target (top 5 = 70%).

**Activation**
- Time to first scan dopo signup (target: <60s).
- % utenti con >5 libri scansionati in 7gg (target: 55%).
- % che completa CSV import (per utenti che la iniziano).

**Retention**
- D1, D7, D30, D90 retention.
- Scan-per-user mensile (target M12: 12).
- DAU/MAU (target: 18%).

**Revenue**
- Free → Paid conversion (target: 5-7%).
- MRR / ARR.
- LTV / CAC (target: >3).
- Mix tier: Pro mensile / annuale / Lifetime / Famiglia / Library.
- Churn mensile Pro (target: <4%).

**Brand & community**
- Branded search "ScannerISBN" / "scanner isbn" volume mensile.
- Mentions su Bookstagram/TikTok IT (target M12: 200 organic posts).
- Net Promoter Score (target: >40).

**Strategic moats KPI**
- # libri da OPAC SBN matchati (vs Google Books/Open Library) → indicatore di superiority dati IT.
- # libri con prezzo usato live → indicatore valore monetario erogato.

---

## 9. Appendice — Fonti

- ScannerISBN.it — https://www.scannerisbn.it/ (homepage e pricing, maggio 2026)
- Libib — https://www.libib.com/ e https://www.libib.com/pricing
- The StoryGraph — https://app.thestorygraph.com/ + https://en.wikipedia.org/wiki/The_StoryGraph
- LibraryThing — https://www.librarything.com/home + https://en.wikipedia.org/wiki/LibraryThing
- LibraryThing free announcement — https://blog.librarything.com/2020/03/librarything-goes-free/
- TinyCat — https://www.capterra.com/p/268527/TinyCat/
- Zotero — https://www.zotero.org
- BookBuddy Pro — https://apps.apple.com/us/app/bookbuddy-pro-book-tracker/id395149950
- BookLore — https://github.com/booklore-app/booklore
- Bibliogram — https://bibliogram.it/ + LinkedIn Mamoka https://www.linkedin.com/products/mamoka-bibliogram/
- Anobii — https://en.wikipedia.org/wiki/Anobii + https://www.anobii.com/it + https://bookstores.anobii.com/
- Internetto.it — https://www.internetto.it/migliori-programmi-per-catalogare-libri/
- Aranzulla — https://www.aranzulla.it/come-catalogare-e-archiviare-libri-17448.html
- PowerBK — https://www.powerwolf.it/PowerBK.htm
- OPAC SBN — https://opac.sbn.it/en/ + https://www.iccu.sbn.it/it/SBN/il-catalogo-sbn-aperto-al-pubblico-opac/
- MLOL — https://www.medialibrary.it/pagine/pagina.aspx?id=585
- AIE Mercato libro 2025 — https://www.aie.it/Cosafacciamo/Studiericerche.aspx
- Book Riot — best book cataloging apps — https://bookriot.com/best-book-cataloging-apps/
- ISBNDB Blog — 21 Best Book Tracking Apps — https://isbndb.com/blog/book-tracking-apps-and-websites/
- The Bookseller — StoryGraph subscription growth — https://www.thebookseller.com/features/storygraph-enjoys-upwards-trajectory-and-prepares-premium-subscription-model-1234191
- ilLibraio — aNobii Mondadori — https://www.illibraio.it/news/ebook-e-digitale/anobii-mondadori-app-320501/
- macitynet — aNobii rilancio — https://www.macitynet.it/anobii-social-dei-libri/
- Pink Magazine — aNobii community 2019 — https://pinkmagazineitalia.it/feminist/42782/

**Note metodologiche**
- Dati utenti aNobii: ultimo dato pubblico 2016 (240k attivi IT); 2026 non comunicato.
- Bibliogram: pricing oltre 250 libri non pubblico — richiede contatto commerciale.
- Volumi keyword IT: stime qualitative, da validare con Ahrefs/Semrush prima di committarsi alla strategia SEO.
- Numeri TAM mercato libro: AIE 2025 ha registrato -3,6% varia, quindi mercato in lieve contrazione → ScannerISBN deve giocare su quota di mindshare, non su crescita del totale di mercato.
