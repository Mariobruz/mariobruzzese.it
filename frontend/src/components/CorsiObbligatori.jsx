import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { righeModalita } from '../data/modalitaErogazione';
import { domandeCorsiSicurezza, fasciaPrezzi } from '../data/faqCatalogo';
import { guide } from '../seo/guide';
import { linkWhatsApp } from './WhatsApp';

/**
 * Sezioni informative della pagina /corsi-sicurezza: quali corsi sono obbligatori,
 * quanto costano, quanto vale l'attestato, guide e domande frequenti.
 * Ore, aggiornamenti e modalità vengono dalla tabella delle durate del sito
 * (Accordo Stato-Regioni 2025); i prezzi dal catalogo.
 */

// figura → riga della tabella durate e corso del catalogo (se si vende online)
const FIGURE = [
  { figura: 'Lavoratori: formazione generale', riga: 'Lavoratori: formazione generale', corso: 'formazione-generale-lavoratori-4h' },
  { figura: 'Lavoratori: formazione specifica', riga: 'Formazione specifica — rischio basso, medio, alto', corso: 'formazione-specifica-rischio-basso-4h', nota: 'Online il rischio basso' },
  { figura: 'Preposti', riga: 'Preposti' },
  { figura: 'Dirigenti', riga: 'Dirigenti', corso: 'dirigenti-12h' },
  { figura: 'Datore di lavoro', riga: 'Datore di lavoro', corso: 'datore-di-lavoro-16h' },
  { figura: 'Datore di lavoro che fa da RSPP', riga: 'RSPP datore di lavoro', corso: 'aggiornamento-rspp-datore-lavoro-8h', nota: 'Online l’aggiornamento' },
  { figura: 'RSPP e ASPP', riga: 'RSPP / ASPP', corso: 'rspp-aspp-modulo-a-28h', nota: 'Online il modulo A' },
  { figura: 'RLS', riga: 'RLS', corso: 'rls-32h' },
  { figura: 'Addetti antincendio', riga: 'Addetti antincendio' },
  { figura: 'Addetti al primo soccorso', riga: 'Addetti al primo soccorso' },
  { figura: 'Alimentaristi (HACCP)', riga: 'Addetti al settore alimentare — HACCP', corso: 'osa-rischio-elevato-8h', nota: 'Corsi HACCP' },
];

const online = (v) => (v === 'Consentita' ? 'Sì' : v === 'Non consentita' ? 'No' : v);
const LINK = 'font-semibold text-[#0b5e48] underline underline-offset-4 hover:text-[#0b7a5e]';

function LinkCorso({ f, inVendita }) {
  if (f.corso && inVendita.has(f.corso)) {
    return <Link to={`/corsi-sicurezza/${f.corso}`} className={LINK}>{f.nota || 'Corso online'}</Link>;
  }
  return (
    <a href={linkWhatsApp(`Ciao, vorrei un preventivo per il corso ${f.figura.toLowerCase()} in presenza.`)} target="_blank" rel="noopener noreferrer" className={LINK}>
      In presenza, su preventivo
    </a>
  );
}

export default function CorsiObbligatori({ corsi }) {
  const { min, max } = fasciaPrezzi(corsi);
  const inVendita = new Set(corsi.map((c) => c.id));
  const righe = FIGURE.map((f) => ({ ...f, dati: righeModalita.find((r) => r.corso.startsWith(f.riga)) })).filter((f) => f.dati);
  const guideSicurezza = guide.filter((g) => g.tema === 'sicurezza');
  const domande = domandeCorsiSicurezza(corsi);

  return (
    <>
      {/* ------------------------------------------------ corsi obbligatori */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Quali corsi di sicurezza sul lavoro sono obbligatori</h2>
        <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
        <p className="mt-5 max-w-3xl text-lg text-gray-700 leading-relaxed">
          Il D.Lgs. 81/2008 e l’Accordo Stato-Regioni 2025 fissano un corso di sicurezza sul lavoro per ogni figura aziendale:
          ore minime, aggiornamento e modalità ammesse. Qui sotto i corsi obbligatori più comuni; quelli che non si possono
          seguire online li organizziamo in presenza, su preventivo.
        </p>
        {/* telefono: una scheda per figura */}
        <ul className="mt-8 space-y-3 md:hidden">
          {righe.map((f) => (
            <li key={f.figura} className="rounded-xl border border-gray-200 p-4 text-[15px] text-gray-700">
              <p className="text-lg font-bold text-gray-900">{f.figura}</p>
              <p className="mt-1"><span className="font-semibold text-gray-900">Durata:</span> {f.dati.durata}</p>
              <p className="mt-1"><span className="font-semibold text-gray-900">Aggiornamento:</span> {f.dati.validita}</p>
              <p className="mt-1"><span className="font-semibold text-gray-900">In e-learning:</span> {online(f.dati.elearning)}</p>
              <p className="mt-2"><LinkCorso f={f} inVendita={inVendita} /></p>
            </li>
          ))}
        </ul>
        {/* computer e tablet: tabella */}
        <div className="mt-8 hidden md:block overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <thead className="bg-[#eef8f2] text-gray-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">Figura</th>
                <th scope="col" className="px-4 py-3 font-bold">Durata</th>
                <th scope="col" className="px-4 py-3 font-bold">Aggiornamento</th>
                <th scope="col" className="px-4 py-3 font-bold">In e-learning</th>
                <th scope="col" className="px-4 py-3 font-bold">Corso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              {righe.map((f) => (
                <tr key={f.figura}>
                  <th scope="row" className="px-4 py-3 font-semibold text-gray-900">{f.figura}</th>
                  <td className="px-4 py-3">{f.dati.durata}</td>
                  <td className="px-4 py-3">{f.dati.validita}</td>
                  <td className="px-4 py-3">{online(f.dati.elearning)}</td>
                  <td className="px-4 py-3"><LinkCorso f={f} inVendita={inVendita} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-gray-500">
          Dati della tabella <Link to="/durata-scadenza-corsi-sicurezza" className="underline">Durata e scadenza dei corsi di sicurezza</Link>, dove trovi tutti i percorsi.
          Per l’RLS la modalità la stabilisce il contratto collettivo; per l’HACCP durata e rinnovo li stabilisce la Regione.
        </p>
      </section>

      {/* ------------------------------------------------ costi e attestato */}
      <section className="bg-[#eef8f2] py-14">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Quanto costa un corso di sicurezza sul lavoro</h2>
            <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
            <p className="mt-5 text-lg text-gray-700 leading-relaxed">
              I nostri corsi di sicurezza sul lavoro online costano <strong>da {min} € a {max} € a partecipante</strong>, prezzo finale.
              Il prezzo di ogni corso è nella sua scheda e si paga online al momento dell’iscrizione: con un solo ordine
              iscrivi tutti i dipendenti.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Quanto vale l’attestato e ogni quanto si rinnova</h2>
            <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
            <p className="mt-5 text-lg text-gray-700 leading-relaxed">
              L’attestato è verificabile tramite QR code. La formazione generale dei lavoratori non scade; gli altri corsi
              hanno un aggiornamento periodico, indicato nella tabella qui sopra. Scadenze di tutti i percorsi nella pagina{' '}
              <Link to="/durata-scadenza-corsi-sicurezza" className={LINK}>durata e scadenza dei corsi</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ guide e domande frequenti */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        {guideSicurezza.length > 0 && (
          <>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Guide sulla sicurezza sul lavoro</h2>
            <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {guideSicurezza.map((g) => (
                <li key={g.slug}>
                  <Link to={`/guide/${g.slug}`} className="group flex gap-3 rounded-xl border border-gray-200 p-4 font-semibold text-gray-900 hover:border-[#0b7a5e]">
                    <BookOpen className="mt-0.5 w-5 h-5 shrink-0 text-[#0b7a5e]" aria-hidden="true" />
                    <span className="flex-1">{g.titolo}</span>
                    <ArrowRight className="mt-0.5 w-4 h-4 shrink-0 text-[#0b7a5e]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-gray-900">Domande frequenti sui corsi di sicurezza sul lavoro</h2>
        <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
        <div className="mt-8 divide-y divide-gray-200 rounded-xl border border-gray-200">
          {domande.map((d) => (
            <details key={d.domanda} className="group px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold text-gray-900 [&::-webkit-details-marker]:hidden">
                {d.domanda}
                <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-5 text-gray-700 leading-relaxed">{d.risposta}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
