/**
 * ssr-entry.jsx — entrata usata solo al build da scripts/prerender.js.
 *
 * esbuild la compila per Node (build/ssr non viene pubblicato); per ogni rotta
 * React genera l'HTML della pagina con lo stesso App del browser, che poi lo
 * aggancia con hydrateRoot (vedi src/index.js).
 */
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { HelmetProvider } from 'react-helmet-async';
import App from '@/App';

async function genera(percorso) {
  const app = (
    <React.StrictMode>
      <HelmetProvider context={{}}>
        <App percorso={percorso} />
      </HelmetProvider>
    </React.StrictMode>
  );
  const { prelude } = await prerenderToNodeStream(app, {
    // senza limite: ogni parte della pagina resta al suo posto nell'HTML
    // (con il valore predefinito React sposta in fondo, nascoste, le parti grandi)
    progressiveChunkSize: Infinity,
    onError(err) { throw err; },
  });
  let html = '';
  for await (const pezzo of prelude) html += pezzo;
  return html;
}

export async function renderPagina(percorso) {
  // prerender aspetta anche le pagine caricate con lazy()
  const html = await genera(percorso);
  if (/<template|\$RC|<!--\$\?-->/.test(html)) {
    throw new Error(`${percorso}: contenuto ancora in attesa nell'HTML generato`);
  }
  // React mette all'inizio i tag da spostare nel <head> (title, meta, canonical,
  // preload). Il <head> di ogni pagina lo scrive già prerender.js: qui teniamo
  // solo il corpo della pagina. Nel browser React rimette i suoi tag nel <head>.
  const inizio = html.indexOf('<div class="App"');
  const testa = html.slice(0, inizio);
  if (inizio < 0 || testa.replace(/<(title)[^>]*>[^<]*<\/title>|<(link|meta)\b[^>]*\/?>/g, '').trim()) {
    throw new Error(`${percorso}: struttura dell'HTML generato inattesa`);
  }
  return html.slice(inizio);
}
