import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, HardHat, Handshake } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import EmailProtetta from '../components/EmailProtetta';
import { linkWhatsApp } from '../components/WhatsApp';
import { BTN_VERDE } from '../components/stile';

/**
 * Chi siamo: chi c'è dietro il sito, cosa fa MB Consulting e cosa non è.
 * Serve anche a Google e ai lettori per capire chi firma le guide.
 */
const ATTIVITA = [
  {
    icona: GraduationCap,
    titolo: 'Formazione finanziata',
    testo: 'Dal 2016 aiutiamo le aziende a usare i fondi interprofessionali: verifica del fondo, piano formativo, organizzazione dei corsi e rendicontazione. I piani sono presentati e gestiti con enti di formazione che hanno i requisiti richiesti dal fondo.',
    link: '/formazione-finanziata', azione: 'Per le aziende',
  },
  {
    icona: HardHat,
    titolo: 'Corsi di sicurezza sul lavoro',
    testo: 'Corsi in e-learning secondo il D.Lgs. 81/2008 e l’Accordo Stato-Regioni 2025, in convenzione con O.P.N. Italia Lavoro. I corsi che non si possono fare online li organizziamo in presenza presso l’azienda, con docenti qualificati.',
    link: '/corsi-sicurezza', azione: 'E-learning 81/08',
  },
  {
    icona: Handshake,
    titolo: 'Per i professionisti',
    testo: 'Consulenti, studi e agenzie che vogliono inserire la formazione finanziata nei loro preventivi trovano in noi un partner per la parte formativa.',
    link: '/professionisti', azione: 'La formula win-win',
  },
];

export default function ChiSiamo() {
  return (
    <div className="bg-white">
      <SEOHead
        title="Chi siamo"
        description="MB Consulting di Mario Bruzzese: formazione finanziata con i fondi interprofessionali dal 2016 e corsi di sicurezza sul lavoro online e in presenza."
        canonical="https://www.mariobruzzese.it/chi-siamo"
      />

      <section className="pt-[88px] bg-[#0f2742] text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1]">Chi siamo</h1>
          <p className="mt-5 max-w-3xl text-lg sm:text-xl text-gray-100 leading-relaxed">
            MB Consulting è l’impresa di Mario Bruzzese, consulente per la formazione aziendale. Dal 2016 seguiamo le
            aziende nella formazione finanziata dai fondi interprofessionali e oggi offriamo anche i corsi obbligatori
            sulla sicurezza sul lavoro, online e in presenza.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Cosa facciamo</h2>
        <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ATTIVITA.map((a) => (
            <div key={a.titolo} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e3f7ec] text-[#0b7a5e]"><a.icona className="w-7 h-7" /></span>
              <h3 className="mt-4 text-2xl font-bold text-gray-900 leading-tight">{a.titolo}</h3>
              <p className="mt-2 flex-1 text-gray-700 leading-relaxed">{a.testo}</p>
              <Link to={a.link} className="mt-4 inline-flex items-center gap-1.5 font-bold text-[#0b7a5e] underline underline-offset-4 hover:text-[#09634c]">
                {a.azione} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#eef8f2] py-14">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Il nostro ruolo, con chiarezza</h2>
            <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
            <div className="mt-5 space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Per i corsi di sicurezza MB Consulting è <strong>soggetto attuatore in convenzione con O.P.N. Italia Lavoro</strong>
                {' '}(Convenzione n. CFAL.1866): cura iscrizioni, tutoraggio e assistenza.
              </p>
              <p>
                <strong>Non siamo un ente accreditato né un Organismo Paritetico.</strong> Gli attestati li rilascia il soggetto
                formatore, O.P.N. Italia Lavoro – CNL – EBAFoS, e sono verificabili tramite QR code.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Come scriviamo le guide</h2>
            <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
            <div className="mt-5 space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Le <Link to="/guide" className="font-semibold text-[#0b7a5e] underline underline-offset-4">guide del sito</Link> le
                firma Mario Bruzzese. I dati vengono dal testo vigente delle norme e dai documenti ufficiali (Ispettorato del Lavoro, INAIL, INPS,
                fondi interprofessionali) e, per le indicazioni operative, da fonti di settore: tutte citate in fondo a ogni guida,
                con la data dell’ultimo controllo.
              </p>
              <p>Quando le regole cambiano, aggiorniamo le guide e i corsi collegati.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Dati dell’impresa e contatti</h2>
        <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 text-lg">
          <div>
            <dt className="text-gray-500">Impresa</dt>
            <dd className="font-semibold text-gray-900">MB Consulting di Mario Bruzzese, impresa individuale dal 2016</dd>
          </div>
          <div>
            <dt className="text-gray-500">Partita IVA</dt>
            <dd className="font-semibold text-gray-900">03504290796</dd>
          </div>
          <div>
            <dt className="text-gray-500">Email</dt>
            <dd className="font-semibold"><EmailProtetta utente="info" className="text-[#0b7a5e] underline underline-offset-4 break-all" /></dd>
          </div>
          <div>
            <dt className="text-gray-500">Sede e dati completi</dt>
            <dd className="font-semibold"><Link to="/condizioni-vendita" className="text-[#0b7a5e] underline underline-offset-4">Condizioni di vendita</Link></dd>
          </div>
        </dl>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={linkWhatsApp('Ciao, vorrei informazioni su MB Consulting.')} target="_blank" rel="noopener noreferrer" className={`${BTN_VERDE} text-lg px-7 py-3.5`}>Scrivici su WhatsApp</a>
          <Link to="/guide" className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0b7a5e] px-6 py-3 text-lg font-bold text-[#0b5e48] hover:bg-[#e3f7ec]">
            <BookOpen className="w-5 h-5" /> Leggi le guide
          </Link>
        </div>
      </section>
    </div>
  );
}
