# Implementazione SEO Quick Wins — mariobruzzese.it
## Istruzioni complete · Aprile 2026

---

## STEP 0 — Installa react-helmet-async (1 comando)

Apri il terminale nella cartella `frontend/` ed esegui:

```bash
npm install react-helmet-async
# oppure se usi yarn:
yarn add react-helmet-async
```

---

## STEP 1 — Sostituisci `public/index.html`

Copia il file `public/index.html` da questa cartella nella cartella:
```
frontend/public/index.html
```
**Sostituisce completamente il file esistente.**

Contiene: title ottimizzato, meta description, OG tags, Organization Schema JSON-LD, tag `<noscript>` con testo SEO.

---

## STEP 2 — Sostituisci `public/sitemap.xml`

Copia il file `public/sitemap.xml` da questa cartella in:
```
frontend/public/sitemap.xml
```
Se il file non esiste, crealo da zero con il contenuto fornito.

---

## STEP 3 — Aggiungi il componente SEOHead

Copia il file `src/components/SEOHead.jsx` in:
```
frontend/src/components/SEOHead.jsx
```

---

## STEP 4 — Modifica src/index.js

Apri `frontend/src/index.js` e:
1. Aggiungi l'import: `import { HelmetProvider } from 'react-helmet-async';`
2. Avvolgi `<App />` con `<HelmetProvider>...</HelmetProvider>`

Vedi le istruzioni dettagliate in `src/index.seo-patch.js`.

---

## STEP 5 — Applica le patch alle pagine

Per ogni pagina, apri il file `.jsx` corrispondente nella cartella `src/pages/`
e applica le modifiche indicate nel rispettivo file `.seo-patch.jsx`.

| File da modificare           | Patch da leggere                    |
|------------------------------|-------------------------------------|
| src/pages/Home.jsx           | src/pages/Home.seo-patch.jsx        |
| src/pages/FAQ.jsx            | src/pages/FAQ.seo-patch.jsx         |
| src/pages/Services.jsx       | src/pages/Services.seo-patch.jsx    |
| src/pages/HowItWorks.jsx     | src/pages/HowItWorks.seo-patch.jsx  |
| src/pages/WhyChooseUs.jsx    | src/pages/WhyChooseUs.seo-patch.jsx |
| src/pages/CaseStudies.jsx    | src/pages/CaseStudies.seo-patch.jsx |

Le operazioni per ogni pagina sono 2:
1. Aggiungere `import SEOHead from '../components/SEOHead';` in cima
2. Aggiungere `<SEOHead ... />` come primo elemento nel `return()`

---

## STEP 6 — Deploy su GitHub Pages

```bash
cd frontend/
npm run build
npm run deploy   # oppure: gh-pages -d build
```

Se non hai `gh-pages` configurato:
```bash
npm install --save-dev gh-pages
# aggiungi a package.json:
# "homepage": "https://www.mariobruzzese.it",
# "scripts": { "deploy": "gh-pages -d build" }
```

---

## STEP 7 — Verifica su Google Search Console

1. Vai su https://search.google.com/search-console
2. Aggiungi proprietà: `https://www.mariobruzzese.it`
3. Verifica con il metodo "Tag HTML" (incolla il meta tag in `public/index.html`)
4. Invia sitemap: `sitemap.xml`
5. Dopo 24-48 ore: controlla Copertura e Ispezione URL

---

## ⚠️ PROBLEMA JAVASCRIPT RENDERING

Il sito è una React SPA con client-side rendering.
Google riesce a renderizzare JavaScript, ma ci mette più tempo.

Per massimizzare la velocità di indicizzazione, considera:

**Opzione rapida:** Aggiungi prerendering con `react-snap`
```bash
npm install --save-dev react-snap
```
In `package.json` aggiungi:
```json
"postbuild": "react-snap"
```
In `src/index.js` cambia `ReactDOM.createRoot(...).render(...)` con:
```js
import { hydrateRoot, createRoot } from 'react-dom/client';
const rootElement = document.getElementById('root');
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, <HelmetProvider><App /></HelmetProvider>);
} else {
  createRoot(rootElement).render(<HelmetProvider><App /></HelmetProvider>);
}
```

**Opzione definitiva:** Migra a Next.js con SSR/SSG (richiede più lavoro ma è la soluzione SEO ottimale a lungo termine).

---

## Checklist finale

- [ ] `npm install react-helmet-async` eseguito
- [ ] `public/index.html` sostituito
- [ ] `public/sitemap.xml` aggiunto
- [ ] `src/components/SEOHead.jsx` aggiunto
- [ ] `src/index.js` modificato con HelmetProvider
- [ ] `Home.jsx` — SEOHead aggiunto
- [ ] `FAQ.jsx` — SEOHead + FAQ Schema aggiunto
- [ ] `Services.jsx` — SEOHead aggiunto
- [ ] `HowItWorks.jsx` — SEOHead + HowTo Schema aggiunto
- [ ] `WhyChooseUs.jsx` — SEOHead aggiunto
- [ ] `CaseStudies.jsx` — SEOHead aggiunto
- [ ] Build e deploy eseguiti
- [ ] Google Search Console verificato e sitemap inviata
