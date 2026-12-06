/**
 * ssr-build.js — compila l'app React per Node, solo per il prerender.
 *
 * esbuild legge scripts/ssr-entry.jsx (che importa lo stesso src/App.js del
 * browser) e scrive un unico file CommonJS in node_modules/.cache, fuori da
 * build/: non viene pubblicato. Le variabili REACT_APP_* e PUBLIC_URL sono le
 * stesse che Create React App mette nel bundle del browser, così l'HTML
 * generato coincide con il primo render nel browser.
 */
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const FRONTEND = path.join(__dirname, '..');
const OUT = path.join(FRONTEND, 'node_modules', '.cache', 'prerender', 'ssr.cjs');

/** Stesse regole di CRA in produzione: .env.production prevale su .env, l'ambiente su entrambi. */
function variabiliAmbiente() {
  const leggi = (f) => {
    const file = path.join(FRONTEND, f);
    return fs.existsSync(file) ? dotenv.parse(fs.readFileSync(file)) : {};
  };
  const tutte = { ...leggi('.env'), ...leggi('.env.production'), ...process.env };
  const def = {
    'process.env.NODE_ENV': '"production"',
    // homepage = https://www.mariobruzzese.it → CRA usa PUBLIC_URL vuoto
    'process.env.PUBLIC_URL': JSON.stringify(''),
  };
  for (const [k, v] of Object.entries(tutte)) {
    if (k.startsWith('REACT_APP_')) def[`process.env.${k}`] = JSON.stringify(v);
  }
  return def;
}

async function costruisciRender() {
  const esbuild = require('esbuild');
  await esbuild.build({
    entryPoints: [path.join(__dirname, 'ssr-entry.jsx')],
    outfile: OUT,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    target: 'node20',
    jsx: 'automatic',
    loader: { '.js': 'jsx', '.css': 'empty', '.png': 'empty', '.jpg': 'empty', '.svg': 'empty', '.webp': 'empty' },
    alias: { '@': path.join(FRONTEND, 'src') },
    define: variabiliAmbiente(),
    logLevel: 'warning',
  });
  delete require.cache[OUT];
  return require(OUT).renderPagina;
}

module.exports = { costruisciRender };
