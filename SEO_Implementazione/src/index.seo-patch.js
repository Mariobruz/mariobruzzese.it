/**
 * PATCH per src/index.js
 * ──────────────────────────────────────────────────────────────────────────
 * Dopo aver installato react-helmet-async, modifica src/index.js così:
 *
 * PRIMA (tipico file index.js di CRA):
 *
 *   import React from 'react';
 *   import ReactDOM from 'react-dom/client';
 *   import App from './App';
 *   ...
 *   const root = ReactDOM.createRoot(document.getElementById('root'));
 *   root.render(
 *     <React.StrictMode>
 *       <App />
 *     </React.StrictMode>
 *   );
 *
 * DOPO (aggiungi HelmetProvider):
 *
 *   import React from 'react';
 *   import ReactDOM from 'react-dom/client';
 *   import { HelmetProvider } from 'react-helmet-async';  // ← AGGIUNGI
 *   import App from './App';
 *   ...
 *   const root = ReactDOM.createRoot(document.getElementById('root'));
 *   root.render(
 *     <React.StrictMode>
 *       <HelmetProvider>                                   // ← AGGIUNGI
 *         <App />
 *       </HelmetProvider>                                  // ← AGGIUNGI
 *     </React.StrictMode>
 *   );
 *
 * ──────────────────────────────────────────────────────────────────────────
 * NOTA: Potrebbe essere necessario riavviare il server di sviluppo dopo
 * l'installazione del pacchetto (Ctrl+C poi npm start).
 */
