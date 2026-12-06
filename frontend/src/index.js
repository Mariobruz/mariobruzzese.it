import { HelmetProvider } from 'react-helmet-async';
import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/index.css";
import App from "@/App";
import { avviaStatistiche } from "@/statistiche";
import { avviaGoogleAds } from "@/googleAds";
import { registraProvenienza } from "@/provenienza";
import { registraCodiceDaLink } from "@/codiceSconto";

const rootElement = document.getElementById("root");

const app = (
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);

// Le pagine pubbliche arrivano con l'HTML già generato al build (scripts/prerender.js):
// React lo aggancia con hydrateRoot. Lo fa solo se l'HTML è stato generato per
// l'indirizzo aperto: un indirizzo sconosciuto passa da 404.html e arriva su
// index.html, che contiene la Home; in quel caso si riparte da zero.
const normalizza = (p) => (p || '/').replace(/\/+$/, '') || '/';
const generatoPer = rootElement.getAttribute('data-prerender');
if (generatoPer && normalizza(generatoPer) === normalizza(window.location.pathname)) {
  hydrateRoot(rootElement, app);
} else {
  rootElement.textContent = '';
  createRoot(rootElement).render(app);
}

registraProvenienza();
registraCodiceDaLink();
avviaStatistiche();
avviaGoogleAds();
