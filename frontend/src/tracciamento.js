/**
 * tracciamento.js — eventi per Google Tag Manager (formato e-commerce GA4).
 *
 * Il sito scrive gli eventi nel dataLayer: è solo un elenco nella pagina, non
 * invia nulla a nessuno. I dati partono solo se il visitatore ha accettato i
 * cookie e Tag Manager è stato caricato (vedi googleAds.js): allora i tag
 * configurati nel pannello (Google Ads, TradeTracker, …) leggono questi eventi.
 *
 * Eventi:
 *   begin_checkout  apertura del modulo di iscrizione a un corso
 *   purchase        ordine registrato (bonifico) o pagato con carta
 *   generate_lead   richiesta di formazione finanziata o messaggio dal modulo contatti
 *
 * Gli importi sono quelli pagati dal cliente, già scontati. MB Consulting è in
 * regime forfettario: non c'è IVA da scorporare. I costi dei corsi non passano mai di qui.
 */

// ID del contenitore Google Tag Manager (es. 'GTM-ABC1234'). Vuoto = Tag Manager spento.
export const GTM_ID = 'GTM-PDBK2SB4';

const dataLayer = () => {
  if (typeof window === 'undefined') return null;
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
};

const euro = (n) => Math.round((Number(n) || 0) * 100) / 100;

/** Riga e-commerce per un corso. */
export const articolo = (corso, { prezzo = corso.prezzo, quantita = 1 } = {}) => ({
  item_id: corso.id,
  item_name: corso.titolo,
  item_category: corso.categoria || '',
  item_brand: 'MB Consulting',
  price: euro(prezzo),
  quantity: quantita,
});

/** Raggruppa i partecipanti per corso: un articolo per corso, con il numero di iscritti. */
export function articoliDaPartecipanti(partecipanti, corsoDi, prezzoDi) {
  const perCorso = new Map();
  partecipanti.forEach((p) => {
    const c = corsoDi(p);
    const voce = perCorso.get(c.id);
    if (voce) voce.quantity += 1;
    else perCorso.set(c.id, articolo(c, { prezzo: prezzoDi(p), quantita: 1 }));
  });
  return [...perCorso.values()];
}

function invia(evento, dati) {
  const dl = dataLayer();
  if (!dl) return;
  if (dati.ecommerce) dl.push({ ecommerce: null }); // azzera l'evento e-commerce precedente
  dl.push({ event: evento, ...dati });
}

export function eventoInizioIscrizione(articoli) {
  invia('begin_checkout', {
    ecommerce: { currency: 'EUR', value: euro(articoli.reduce((s, a) => s + a.price * a.quantity, 0)), items: articoli },
  });
}

const CHIAVE_INVIATI = 'mb-acquisti-tracciati';

/** Ordine concluso: una sola volta per numero d'ordine, anche se la pagina viene ricaricata. */
export function eventoAcquisto({ riferimento, valore, articoli, coupon, metodo }) {
  try {
    const inviati = JSON.parse(window.sessionStorage.getItem(CHIAVE_INVIATI) || '[]');
    if (riferimento && inviati.includes(riferimento)) return;
    if (riferimento) window.sessionStorage.setItem(CHIAVE_INVIATI, JSON.stringify([...inviati, riferimento].slice(-20)));
  } catch (e) { /* niente */ }
  invia('purchase', {
    metodo_pagamento: metodo || '',
    ecommerce: {
      transaction_id: riferimento || '',
      value: euro(valore),
      currency: 'EUR',
      coupon: coupon || undefined,
      items: articoli || [],
    },
  });
}

/** Contatto ricevuto: tipo = 'formazione_finanziata' | 'contatto' | 'professionisti'. */
export function eventoContatto(tipo, extra = {}) {
  invia('generate_lead', { tipo_contatto: tipo, ...extra });
}
