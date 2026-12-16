import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import ContactModal from '../components/ContactModal';
import { BTN_VERDE } from '../components/stile';
import { linkWhatsApp } from '../components/WhatsApp';
import { AGGIORNATA, guide } from '../seo/guide';
import { corsiPubblicabili } from '../data/corsiSicurezza';

/**
 * Guida (/guide/:slug): formazione finanziata (tema 'fondi') o sicurezza sul lavoro (tema 'sicurezza'). I testi stanno in seo/guide.js,
 * la stessa sorgente da cui il prerender scrive l'HTML statico per Google.
 */

const LINK = 'font-semibold text-[#0b7a5e] underline underline-offset-4 hover:text-[#09634c]';

/** **grassetto** e [testo](/percorso) → elementi React. */
export function Testo({ s }) {
  const parti = String(s).split(/(\*\*.+?\*\*|\[.+?\]\(\/[^)]*\))/g).filter(Boolean);
  return parti.map((p, i) => {
    const b = p.match(/^\*\*(.+)\*\*$/);
    if (b) return <strong key={i} className="text-gray-900">{b[1]}</strong>;
    const l = p.match(/^\[(.+)\]\((\/[^)]*)\)$/);
    if (l) return <Link key={i} to={l[2]} className={LINK}>{l[1]}</Link>;
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
}

/** Prezzi letti dal catalogo, così la guida non resta indietro quando cambiano. */
function Prezzi({ ids }) {
  const catalogo = corsiPubblicabili();
  const righe = ids.map((id) => catalogo.find((c) => c.id === id)).filter(Boolean);
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200">
      <ul className="divide-y divide-gray-200">
        {righe.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
            <Link to={`/corsi-sicurezza/${c.id}`} className="font-semibold text-[#0f2742] hover:text-[#0b7a5e]">
              {c.titolo} <span className="font-normal text-gray-500">· {c.ore} ore</span>
            </Link>
            <span className="shrink-0 font-bold text-[#0b7a5e]">{c.prezzo} €</span>
          </li>
        ))}
      </ul>
      <p className="bg-[#eef8f2] px-4 py-2 text-sm text-gray-600 sm:px-5">Prezzi a partecipante, IVA compresa.</p>
    </div>
  );
}

function Blocco({ b }) {
  if (typeof b === 'string') return <p><Testo s={b} /></p>;
  if (b.ul) return <ul className="list-disc pl-6 space-y-2 marker:text-[#0b7a5e]">{b.ul.map((x) => <li key={x}><Testo s={x} /></li>)}</ul>;
  if (b.ol) return <ol className="list-decimal pl-6 space-y-2 marker:font-bold marker:text-[#0b7a5e]">{b.ol.map((x) => <li key={x}><Testo s={x} /></li>)}</ol>;
  if (b.prezzi) return <Prezzi ids={b.prezzi} />;
  return null;
}

export default function GuidaPagina() {
  const { slug } = useParams();
  const [contattoAperto, setContattoAperto] = useState(false);
  const g = guide.find((x) => x.slug === slug);
  if (!g) return <Navigate to="/guide" replace />;
  const correlate = g.correlati.map((s) => guide.find((x) => x.slug === s)).filter(Boolean);
  const sicurezza = g.tema === 'sicurezza';
  const catalogo = sicurezza ? corsiPubblicabili() : [];
  const corsi = (g.corsi || []).map((id) => catalogo.find((c) => c.id === id)).filter(Boolean);

  return (
    <div className="bg-white">
      <SEOHead title={g.titoloSeo} description={g.descrizione} canonical={`https://www.mariobruzzese.it/guide/${g.slug}`} />

      {/* ------------------------------------------------ apertura */}
      <section className="pt-[88px] bg-[#0f2742] text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
          <nav aria-label="Percorso" className="text-sm text-gray-300">
            <Link to="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to="/guide" className="hover:text-white">Guide</Link>
          </nav>
          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl font-bold leading-[1.1]">{g.titolo}</h1>
          <p className="mt-5 max-w-3xl text-lg sm:text-xl text-gray-100 leading-relaxed">{g.intro}</p>
          <p className="mt-5 text-sm text-gray-300">
            Di <Link to="/chi-siamo" className="font-semibold text-white underline underline-offset-4 hover:text-[#86efb4]">Mario Bruzzese</Link>
            {' '}· <span className="text-[#86efb4]">Aggiornata a {AGGIORNATA}</span>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ contenuto */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0 max-w-3xl">
          <div className="rounded-2xl bg-[#eef8f2] p-6">
            <h2 className="text-2xl font-bold text-gray-900">In breve</h2>
            <ul className="mt-4 space-y-3">
              {g.inBreve.map((x) => (
                <li key={x} className="flex gap-3 text-gray-700 leading-relaxed">
                  <CheckCircle2 className="mt-1 w-5 h-5 shrink-0 text-[#0b7a5e]" aria-hidden="true" />
                  <span><Testo s={x} /></span>
                </li>
              ))}
            </ul>
          </div>

          {g.sezioni.map((s) => (
            <section key={s.titolo} className="mt-12">
              <h2 className="text-3xl font-bold text-gray-900">{s.titolo}</h2>
              <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
              <div className="mt-5 space-y-4 text-lg text-gray-700 leading-relaxed">
                {s.blocchi.map((b, i) => <Blocco key={i} b={b} />)}
              </div>
            </section>
          ))}

          <section className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900">Domande frequenti</h2>
            <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
            <div className="mt-5 divide-y divide-gray-200 rounded-2xl border border-gray-200">
              {g.faq.map((f) => (
                <details key={f.d} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-gray-900">
                    {f.d}
                    <ChevronDown className="w-5 h-5 shrink-0 text-[#0b7a5e] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-gray-700 leading-relaxed"><Testo s={f.r} /></p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12 text-sm text-gray-600">
            <h2 className="text-lg font-bold text-gray-900">Fonti</h2>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              {g.fonti.map((f, i) => (
                <li key={`${i}-${f.url}`}><a href={f.url} target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2 hover:text-[#0b7a5e]">{f.nome}</a></li>
              ))}
            </ul>
            <p className="mt-3">Le regole dei fondi cambiano nel tempo: prima di decidere verifica sempre i documenti in vigore.</p>
          </section>
        </article>

        {/* ------------------------------------------------ colonna laterale */}
        <aside className="space-y-6 lg:sticky lg:top-[112px] lg:self-start">
          {sicurezza ? (
            <div className="rounded-2xl bg-[#0f2742] p-6 text-white">
              {g.preventivo && corsi.length === 0 ? (
                <>
                  <p className="text-xl font-bold">Corso in presenza</p>
                  <p className="mt-2 text-gray-100">Lo organizziamo presso la tua sede, con docenti qualificati.</p>
                  <a href={linkWhatsApp(g.preventivo)} target="_blank" rel="noopener noreferrer" className={`${BTN_VERDE} mt-4 w-full px-5 py-3`}>Chiedi un preventivo</a>
                </>
              ) : (
                <>
                  <p className="text-xl font-bold">Corsi collegati</p>
                  <p className="mt-2 text-gray-100">E-learning con attestato verificabile tramite QR code.</p>
                </>
              )}
              <ul className="mt-4 space-y-3">
                {corsi.map((c) => (
                  <li key={c.id}>
                    <Link to={`/corsi-sicurezza/${c.id}`} className="group flex items-start justify-between gap-3 font-semibold text-white hover:text-[#86efb4]">
                      <span>{c.titolo} <span className="font-normal text-gray-300">· {c.ore} ore</span></span>
                      <ArrowRight className="mt-1 w-4 h-4 shrink-0 text-[#86efb4]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/corsi-sicurezza" className={`${BTN_VERDE} mt-5 w-full px-5 py-3`}>Tutti i corsi di sicurezza sul lavoro</Link>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#0f2742] p-6 text-white">
              <p className="text-xl font-bold">Quante risorse ha la tua azienda?</p>
              <p className="mt-2 text-gray-100">Verifichiamo fondo, risorse disponibili e strumenti che puoi usare.</p>
              <button type="button" onClick={() => setContattoAperto(true)} className={`${BTN_VERDE} mt-4 w-full px-5 py-3`}>
                Verifica le opportunità
              </button>
            </div>
          )}
          <div className="rounded-2xl border border-gray-200 p-6">
            <p className="font-bold text-gray-900">Leggi anche</p>
            <ul className="mt-3 space-y-3">
              {correlate.map((c) => (
                <li key={c.slug}>
                  <Link to={`/guide/${c.slug}`} className="group flex gap-2 font-semibold text-gray-900 hover:text-[#0b7a5e]">
                    <BookOpen className="mt-0.5 w-5 h-5 shrink-0 text-[#0b7a5e]" aria-hidden="true" /> {c.titolo}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={sicurezza ? '/durata-scadenza-corsi-sicurezza' : '/formazione-finanziata'} className="group flex gap-2 font-semibold text-gray-900 hover:text-[#0b7a5e]">
                  <ArrowRight className="mt-0.5 w-5 h-5 shrink-0 text-[#0b7a5e]" aria-hidden="true" />
                  {sicurezza ? 'Durata e scadenza di tutti i corsi' : 'Catalogo dei corsi finanziabili'}
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* ------------------------------------------------ chiusura */}
      <section className="bg-[#0f2742] text-white">
        <div className="max-w-6xl mx-auto px-6 py-14 text-center">
          {sicurezza ? (
            <>
              <h2 className="text-3xl sm:text-4xl font-bold">Ti serve il corso?</h2>
              {g.preventivo && corsi.length === 0 ? (
                <>
                  <p className="mt-3 text-lg text-gray-100">Lo organizziamo in presenza presso la tua sede, con docenti qualificati.</p>
                  <a href={linkWhatsApp(g.preventivo)} target="_blank" rel="noopener noreferrer" className={`${BTN_VERDE} mt-6 text-lg px-8 py-3.5`}>Chiedi un preventivo</a>
                </>
              ) : (
                <>
                  <p className="mt-3 text-lg text-gray-100">Lo segui online quando vuoi, con attestato scaricabile dalla piattaforma.</p>
                  <Link to={corsi[0] ? `/corsi-sicurezza/${corsi[0].id}` : '/corsi-sicurezza'} className={`${BTN_VERDE} mt-6 text-lg px-8 py-3.5`}>
                    {corsi[0] ? `Vai al corso ${corsi[0].titolo}` : 'Vedi i corsi'}
                  </Link>
                </>
              )}
            </>
          ) : (
            <>
              <h2 className="text-3xl sm:text-4xl font-bold">Vuoi usare i fondi per formare il tuo personale?</h2>
              <button type="button" onClick={() => setContattoAperto(true)} className={`${BTN_VERDE} mt-6 text-lg px-8 py-3.5`}>
                Parliamo del tuo progetto
              </button>
            </>
          )}
        </div>
      </section>

      <ContactModal isOpen={contattoAperto} onClose={() => setContattoAperto(false)} source={`guida-${g.slug}`} />
    </div>
  );
}
