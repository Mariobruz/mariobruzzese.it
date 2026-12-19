#!/usr/bin/env node
/**
 * prerender.js — generato dopo `craco build`.
 *
 * Problema risolto: GitHub Pages serve solo file statici. Con una SPA, ogni URL
 * diverso da "/" restituiva HTTP 404 (il redirect in 404.html funziona solo lato
 * browser: Google e le anteprime social vedono un 404 e non indicizzano nulla).
 *
 * Questo script prende build/index.html e ne scrive una copia per ogni rotta, con
 * <title>, meta description, canonical, Open Graph, JSON-LD e contenuto <noscript>
 * specifici della pagina. Scrive sia <slug>.html sia <slug>/index.html, così
 * GitHub Pages risponde 200 sia su /servizi sia su /servizi/.
 *
 * Nessuna dipendenza esterna, nessun browser headless: non può fallire in CI.
 */
const fs = require('fs');
const path = require('path');
const { BASE, OG_IMG, pages } = require('../src/seo/pages');
const { costruisciRender } = require('./ssr-build');

const BUILD = path.join(__dirname, '..', 'build');
const ok = (m) => console.log(`  \x1b[32m✓\x1b[0m ${m}`);

const shellPath = path.join(BUILD, 'index.html');
if (!fs.existsSync(shellPath)) {
  console.error('✗ build/index.html non trovato: esegui prima `yarn build`.');
  process.exit(1);
}
const shell = fs.readFileSync(shellPath, 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function render(page, contenuto = '') {
  const url = page.canonical || (page.slug ? `${BASE}/${page.slug}` : `${BASE}/`);
  let html = shell;

  // <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(page.title)}</title>`);

  // meta description
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${esc(page.description)}"/>`
  );

  // Open Graph
  html = html
    .replace(/<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${esc(page.title)}"/>`)
    .replace(
      /<meta\s+property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${esc(page.description)}"/>`
    )
    .replace(/<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${url}"/>`)
    .replace(/<meta\s+property="og:image"[^>]*>/i, `<meta property="og:image" content="${page.image || OG_IMG}"/>`);

  // canonical + twitter card (inseriti prima di </head>)
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  if (page.noindex) html = html.replace(/<meta\s+name="robots"[^>]*>/gi, '');
  const head = [
    `<link rel="canonical" href="${url}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${esc(page.title)}"/>`,
    `<meta name="twitter:description" content="${esc(page.description)}"/>`,
    `<meta name="twitter:image" content="${page.image || OG_IMG}"/>`,
    page.noindex ? `<meta name="robots" content="noindex,follow"/>` : '',
  ].join('');
  html = html.replace(/<\/head>/i, `${head}</head>`);

  // JSON-LD: sostituisce tutti i blocchi esistenti con quelli della pagina
  html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
  const ld = (page.schema || [])
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('');
  html = html.replace(/<\/head>/i, `${ld}</head>`);

  // la pagina vera, generata da React, dentro #root (vuoto per le pagine dinamiche).
  // data-prerender dice al browser per quale percorso è stato generato l'HTML:
  // src/index.js fa hydrate solo se coincide con l'indirizzo aperto.
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/gi, '');
  const percorso = page.slug ? `/${page.slug}` : '/';
  const root = contenuto ? `<div id="root" data-prerender="${esc(percorso)}">${contenuto}</div>` : '<div id="root"></div>';
  html = html.replace(/<div id="root"><\/div>/, () => root);

  return html;
}

/**
 * Carica il catalogo corsi (moduli ES del frontend) senza bundler: incolla il
 * file dei programmi al posto dell'import e lo importa come data URL.
 */
async function caricaCorsi() {
  const dir = path.join(__dirname, '..', 'src', 'data');
  const programmi = fs
    .readFileSync(path.join(dir, 'programmiCorsi.js'), 'utf8')
    .replace('export const programmi', 'const programmi');
  const sorgente = fs
    .readFileSync(path.join(dir, 'corsiSicurezza.js'), 'utf8')
    .replace(/^import \{ programmi \} from '\.\/programmiCorsi';$/m, programmi);
  const modulo = await import('data:text/javascript;base64,' + Buffer.from(sorgente).toString('base64'));
  const lista = modulo.corsiPubblicabili();
  lista.categorie = modulo.categorie;
  return lista;
}

let SCADENZE = {};

async function caricaAteco() {
  const sorgente = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'rischioAteco.js'), 'utf8');
  return import('data:text/javascript;base64,' + Buffer.from(sorgente).toString('base64'));
}

async function caricaFaq() {
  const sorgente = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'faqCorsi.js'), 'utf8');
  return import('data:text/javascript;base64,' + Buffer.from(sorgente).toString('base64'));
}
let FAQ = null;

async function caricaFaqCatalogo() {
  const sorgente = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'faqCatalogo.js'), 'utf8');
  return import('data:text/javascript;base64,' + Buffer.from(sorgente).toString('base64'));
}

/**
 * Data dell'ultima modifica di una pagina per la sitemap: l'ultimo commit git che ha
 * toccato i suoi file sorgente. Senza storia git (copia senza .git o clone parziale)
 * la data non è affidabile e <lastmod> viene omesso: meglio nessuna data che una falsa.
 */
const { execFileSync } = require('child_process');
const FRONTEND = path.join(__dirname, '..');
let gitAffidabile = null;
function dataModifica(file) {
  if (gitAffidabile === null) {
    try {
      const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: FRONTEND, encoding: 'utf8' }).trim();
      gitAffidabile = shallow === 'false';
    } catch (e) { gitAffidabile = false; }
    if (!gitAffidabile) console.log('  (sitemap senza <lastmod>: storia git non disponibile)');
  }
  if (!gitAffidabile) return null;
  const date = file.map((f) => {
    try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', f], { cwd: FRONTEND, encoding: 'utf8' }).trim(); } catch (e) { return ''; }
  }).filter(Boolean).sort();
  return date.length ? date[date.length - 1] : null;
}
const P = (n) => `src/pages/${n}`, D = (n) => `src/data/${n}`;
const SORGENTI = {
  '': [P('Home.jsx')],
  'corsi-sicurezza': [P('CorsiSicurezza.jsx'), 'src/components/CorsiObbligatori.jsx', D('corsiSicurezza.js'), D('faqCatalogo.js'), D('modalitaErogazione.js')],
  servizi: [P('Services.jsx')],
  professionisti: [P('CaseStudies.jsx')],
  faq: [P('FAQ.jsx'), 'src/mock.js'],
  'condizioni-vendita': [P('CondizioniVendita.jsx')],
  'corsi-sicurezza-calabria': [P('CorsiCalabria.jsx'), D('corsiSicurezza.js')],
  'formazione-finanziata': [P('FormazioneFinanziata.jsx'), D('catalogoFinanziato.js')],
  privacy: [P('Privacy.jsx')],
  'durata-scadenza-corsi-sicurezza': [P('ScadenzeCorsi.jsx'), D('modalitaErogazione.js')],
  'codice-ateco-livello-di-rischio': [P('RischioAteco.jsx'), D('rischioAteco.js')],
  guide: [P('GuideIndice.jsx'), 'src/seo/guide.js'],
  'chi-siamo': [P('ChiSiamo.jsx')],
};
const sorgentiDi = (slug) => SORGENTI[slug]
  || (slug.startsWith('guide/') ? [P('GuidaPagina.jsx'), 'src/seo/guide.js'] : null)
  || (slug.startsWith('corsi-sicurezza/') ? [P('CorsiSicurezza.jsx'), D('corsiSicurezza.js'), D('programmiCorsi.js'), D('faqCorsi.js'), D('modalitaErogazione.js')] : null);

async function caricaModalita() {
  const sorgente = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'modalitaErogazione.js'), 'utf8');
  return import('data:text/javascript;base64,' + Buffer.from(sorgente).toString('base64'));
}

function paginaCorso(c) {
  const url = `${BASE}/corsi-sicurezza/${c.id}`;
  const descr = c.seoDescrizione;
  // tutto il programma, non solo le righe a elenco: è il contenuto più ricco della pagina
  const programma = (c.programma || [])
    .map((r) => (r.startsWith('- ') ? `<li>${esc(r.slice(2))}</li>` : `<p>${esc(r)}</p>`))
    .join('')
    .replace(/((?:<li>.*?<\/li>)+)/g, '<ul>$1</ul>');
  const faq = FAQ ? FAQ.faqCorso(c, SCADENZE[c.id]) : [];
  const faqHtml = faq.map((x) => `<h3>${esc(x.d)}</h3><p>${esc(x.r)}</p>`).join('');
  const correlati = (c.correlati || [])
    .map((x) => `<li><a href="${BASE}/corsi-sicurezza/${x.id}">${esc(x.titolo)} — ${x.ore} ore, ${x.prezzo} €</a></li>`)
    .join('');
  return {
    slug: `corsi-sicurezza/${c.id}`,
    title: `${c.seoTitolo} | MB Consulting`,
    description: descr,
    image: `${BASE}${c.immagine}`,
    priority: '0.8',
    changefreq: 'monthly',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: c.titolo,
        description: descr,
        url,
        inLanguage: c.id.endsWith('-eng') ? 'en' : 'it',
        educationalCredentialAwarded: 'Attestato di frequenza con verifica finale',
        image: `${BASE}${c.immagine}`,
        provider: { '@type': 'Organization', name: 'O.P.N. Italia Lavoro – CNL – EBAFoS', sameAs: 'https://www.opnitalialavoro.it' },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: `PT${c.ore}H` },
        offers: {
          '@type': 'Offer', price: c.prezzo, priceCurrency: 'EUR', availability: 'https://schema.org/InStock',
          url, category: 'Paid',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Corsi sicurezza', item: `${BASE}/corsi-sicurezza` },
          { '@type': 'ListItem', position: 3, name: c.titolo, item: url },
        ],
      },
      ...(faq.length ? [FAQ.schemaFaq(faq)] : []),
    ],
    noscript: `
      <h1>${esc(c.seoTitolo)}</h1>
      <p><strong>Durata:</strong> ${c.ore} ore in e-learning asincrono. <strong>Destinatari:</strong> ${esc(c.destinatari)}. <strong>Riferimento:</strong> ${esc(c.normativa)}.</p>
      <p><strong>Prezzo:</strong> ${c.prezzo} € a partecipante, IVA compresa. Corso a pagamento, non coperto dai fondi interprofessionali.</p>
      ${SCADENZE[c.id] ? `<p><strong>Validità dell'attestato:</strong> ${esc(SCADENZE[c.id].validita)}. <a href="${BASE}/durata-scadenza-corsi-sicurezza">Durate e scadenze di tutti i corsi</a></p>` : ''}
      ${c.avviso ? `<p>${esc(c.avviso)}</p>` : ''}
      <p>Soggetto formatore: O.P.N. Italia Lavoro – CNL – EBAFoS. Soggetto attuatore: MB Consulting di Mario Bruzzese, in convenzione con O.P.N. Italia Lavoro (Convenzione n. CFAL.1866). Superato il test finale si riceve l'attestato, verificabile tramite QR code sul sito opnitalialavoro.it.</p>
      ${programma ? `<h2>Programma del corso</h2>${programma}` : ''}
      ${faqHtml ? `<h2>Domande frequenti</h2>${faqHtml}` : ''}
      <p><a href="${url}/iscrizione">Iscriviti al corso</a></p>
      ${correlati ? `<h2>Altri corsi della stessa area</h2><ul>${correlati}</ul>` : ''}
      <p><a href="${BASE}/corsi-sicurezza">Tutti i corsi di sicurezza sul lavoro online</a></p>
    `,
  };
}

async function main() {
const corsi = await caricaCorsi();
const { colonneModalita, righeModalita, noteModalita, scadenzeCorsi } = await caricaModalita();
SCADENZE = scadenzeCorsi;
FAQ = await caricaFaq();
const schede = corsi.map(paginaCorso);

// Catalogo: elenco dei corsi generato dal catalogo vero (niente prezzi scritti a mano).
// Formato "pagina riepilogo" di Google: solo posizione e indirizzo di ogni scheda.
const faqCatalogo = await caricaFaqCatalogo();
const catalogo = pages.find((p) => p.slug === 'corsi-sicurezza');
if (catalogo) {
  catalogo.schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Corsi di sicurezza sul lavoro online',
      numberOfItems: corsi.length,
      itemListElement: corsi.map((c, i) => ({
        '@type': 'ListItem', position: i + 1, url: `${BASE}/corsi-sicurezza/${c.id}`,
      })),
    },
    ...catalogo.schema.filter((x) => x['@type'] !== 'ItemList' && x['@type'] !== 'FAQPage'),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [...faqCatalogo.domandeCorsiSicurezza(corsi), ...faqCatalogo.DOMANDE_MODALITA].map((d) => ({
        '@type': 'Question', name: d.domanda, acceptedAnswer: { '@type': 'Answer', text: d.risposta },
      })),
    },
  ];
  // collegamenti a tutte le schede anche nella versione senza JavaScript
  // elenco per categoria generato dal catalogo: prezzi e corsi sempre allineati al sito
  catalogo.noscript += (corsi.categorie || [])
    .map((cat) => {
      const delGruppo = corsi.filter((c) => c.categoria === cat.id);
      if (!delGruppo.length) return '';
      return `<h2>${esc(cat.nome)}</h2><p>${esc(cat.descrizione)}</p><ul>${delGruppo
        .map((c) => `<li><a href="${BASE}/corsi-sicurezza/${c.id}"><strong>${esc(c.titolo)}</strong></a> — ${c.ore} ore, ${c.prezzo} € a partecipante. ${esc(c.destinatari || '')}</li>`)
        .join('')}</ul>`;
    })
    .join('');
}
// Durate e scadenze: il prospetto va anche nell'HTML servito a Google, non solo nella pagina React
const scadenze = pages.find((p) => p.slug === 'durata-scadenza-corsi-sicurezza');
if (scadenze) {
  const intestazioni = colonneModalita.map((c) => `<th>${esc(c.testo)}</th>`).join('');
  const corpo = righeModalita
    .map((r) => `<tr>${colonneModalita.map((c) => `<td>${esc(r[c.id])}</td>`).join('')}</tr>`)
    .join('');
  scadenze.noscript += `<table border="1" cellpadding="6" cellspacing="0"><thead><tr>${intestazioni}</tr></thead><tbody>${corpo}</tbody></table>`;
  scadenze.noscript += `<ul>${noteModalita.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`;
  scadenze.noscript += `<p><a href="${BASE}/corsi-sicurezza">Vedi i corsi di sicurezza sul lavoro online</a></p>`;
}

// Codice ATECO e livello di rischio: anche qui il contenuto deve stare nell'HTML
const { divisioni, livelli, sezioni, noteAteco } = await caricaAteco();
const ateco = pages.find((p) => p.slug === 'codice-ateco-livello-di-rischio');
if (ateco) {
  for (const liv of ['basso', 'medio', 'alto']) {
    const l = livelli[liv];
    const righe = divisioni
      .filter((d) => d[3] === liv)
      .map((d) => `<tr><td>${esc(d[0])}</td><td>${esc(d[2])}</td><td>${esc(d[1])} — ${esc(sezioni[d[1]])}</td></tr>`)
      .join('');
    ateco.noscript += `<h2>${esc(l.nome)} — ${l.totale} ore di formazione (${l.generale} generale + ${l.specifica} specifica)</h2>`;
    ateco.noscript += `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>Codice ATECO</th><th>Settore</th><th>Sezione</th></tr></thead><tbody>${righe}</tbody></table>`;
  }
  ateco.noscript += `<ul>${noteAteco.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`;
  ateco.noscript += `<p><a href="${BASE}/corsi-sicurezza">Corsi di sicurezza sul lavoro online</a> — <a href="${BASE}/durata-scadenza-corsi-sicurezza">durata e scadenza di ogni corso</a></p>`;
}

// Formazione finanziata: l'elenco dei corsi anche nell'HTML servito a Google
const finanziata = pages.find((p) => p.slug === 'formazione-finanziata');
if (finanziata) {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'catalogoFinanziato.js'), 'utf8');
  const m = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));
  finanziata.noscript += m.TEMI_FINANZIATI.map((t) => `<h2>${esc(t.nome)}</h2><ul>${m.CORSI_FINANZIATI
    .filter((c) => c.tema === t.id).map((c) => `<li>${esc(c.titolo)} — ${c.ore} ore (${esc(c.area)})</li>`).join('')}</ul>`).join('');
}

const iscrizioni = schede.map((p) => ({
  ...p, slug: `${p.slug}/iscrizione`, canonical: `${BASE}/${p.slug}`, noindex: true,
  title: `Iscrizione — ${p.title}`,
}));

// Pagine pubbliche (quelle della sitemap): HTML completo generato da React al build.
// Le altre (iscrizione, area consulenti) restano dinamiche, con #root vuoto.
console.log('\n\x1b[1mRender React delle pagine pubbliche\x1b[0m');
const renderPagina = await costruisciRender();
const contenuti = new Map();
for (const page of [...pages, ...schede].filter((p) => !p.noindex)) {
  const percorso = page.slug ? `/${page.slug}` : '/';
  const html = await renderPagina(percorso);
  if (!/<h1[\s>]/.test(html)) throw new Error(`${percorso}: nessun <h1> nell'HTML generato`);
  contenuti.set(page, html);
  ok(`${percorso} (${Math.round(html.length / 1024)} kB)`);
}

console.log('\n\x1b[1mPrerender delle rotte\x1b[0m');
for (const page of [...pages, ...schede, ...iscrizioni]) {
  const html = render(page, contenuti.get(page) || '');
  if (!page.slug) {
    fs.writeFileSync(shellPath, html, 'utf8');
    ok('/ → build/index.html');
    continue;
  }
  fs.writeFileSync(path.join(BUILD, `${page.slug}.html`), html, 'utf8');
  fs.mkdirSync(path.join(BUILD, page.slug), { recursive: true });
  fs.writeFileSync(path.join(BUILD, page.slug, 'index.html'), html, 'utf8');
  ok(`/${page.slug} → build/${page.slug}.html + build/${page.slug}/index.html`);
}

// Indirizzi spostati: pagina ponte che rimanda al nuovo indirizzo (GitHub Pages non fa redirect 301)
const SPOSTATE = { 'casi-studio': 'professionisti', 'come-funziona': 'servizi', 'perche-noi': 'servizi' };
for (const [vecchio, nuovo] of Object.entries(SPOSTATE)) {
  const url = `${BASE}/${nuovo}`;
  const ponte = `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Pagina spostata</title>` +
    `<link rel="canonical" href="${url}"><meta name="robots" content="noindex,follow">` +
    `<meta http-equiv="refresh" content="0; url=${url}">` +
    `<script>location.replace('/${nuovo}' + location.search + location.hash)</script></head>` +
    `<body><p>La pagina si è spostata: <a href="${url}">${url}</a></p></body></html>`;
  fs.writeFileSync(path.join(BUILD, `${vecchio}.html`), ponte, 'utf8');
  fs.mkdirSync(path.join(BUILD, vecchio), { recursive: true });
  fs.writeFileSync(path.join(BUILD, vecchio, 'index.html'), ponte, 'utf8');
  ok(`/${vecchio} → rimanda a /${nuovo}`);
}

// sitemap.xml sempre allineata alle rotte
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [...pages, ...schede]
    .filter((p) => !p.noindex)
    .map(
      (p) =>
        `  <url><loc>${p.slug ? `${BASE}/${p.slug}` : `${BASE}/`}</loc>${(() => { const s = sorgentiDi(p.slug); const d = s && dataModifica(s); return d ? `<lastmod>${d}</lastmod>` : ''; })()}<changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`
    )
    .join('\n') +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(BUILD, 'sitemap.xml'), sitemap, 'utf8');
ok('sitemap.xml rigenerata');

// feed-corsi.xml: catalogo per gli affiliati TradeTracker (feed prodotto).
// Struttura e nomi dei campi come da guida TradeTracker (cap. 7: productFeed, campi predefiniti).
// Si rigenera a ogni build dal catalogo, quindi prezzi e corsi sono sempre quelli del sito.
// Solo dati pubblici: niente costi dei corsi.
const nomeCategoria = Object.fromEntries((corsi.categorie || []).map((k) => [k.id, k.nome]));
const tag = (nome, valore) => `    <${nome}>${esc(String(valore))}</${nome}>`;
const feed =
  `<?xml version="1.0" encoding="utf-8"?>\n<productFeed>\n` +
  corsi
    .map((c) =>
      [
        '  <product>',
        tag('ID', c.id),
        tag('name', c.titolo),
        tag('description', c.seoDescrizione),
        tag('price', Number(c.prezzo).toFixed(2)),
        tag('currency', 'EUR'),
        tag('productURL', `${BASE}/corsi-sicurezza/${c.id}`),
        tag('imageURL', `${BASE}${c.immagine}`),
        `    <categories>\n      <category>${esc(nomeCategoria[c.categoria] || c.categoria)}</category>\n    </categories>`,
        tag('duration', `${c.ore} ore`),
        tag('extraInfo', `Destinatari: ${c.destinatari}`),
        tag('brand', 'MB Consulting'),
        '  </product>',
      ].join('\n')
    )
    .join('\n') +
  `\n</productFeed>\n`;
fs.writeFileSync(path.join(BUILD, 'feed-corsi.xml'), feed, 'utf8');
ok(`feed-corsi.xml rigenerato (${corsi.length} corsi)`);

console.log(`\n\x1b[32m✓\x1b[0m Prerender completato: ${pages.length} pagine + ${schede.length} schede corso (+ ${iscrizioni.length} iscrizioni).\n`);
}

main().catch((e) => {
  console.error('✗ Prerender fallito:', e);
  process.exit(1);
});
