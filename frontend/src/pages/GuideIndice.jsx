import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Wrench } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { guide, strumenti } from '../seo/guide';

/** Indice delle guide: formazione finanziata e sicurezza sul lavoro (/guide). */
export default function GuideIndice() {
  const Scheda = ({ to, icona: Icona, titolo, breve, azione }) => (
    <Link to={to} className="group flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-[#0b7a5e] hover:shadow-md transition">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e3f7ec] text-[#0b7a5e]"><Icona className="w-7 h-7" /></span>
      <span>
        <h3 className="text-2xl font-bold text-gray-900 leading-tight">{titolo}</h3>
        <span className="mt-2 block text-gray-700">{breve}</span>
        <span className="mt-3 inline-flex items-center gap-1.5 font-bold text-[#0b7a5e] underline underline-offset-4 group-hover:text-[#09634c]">
          {azione} <ArrowRight className="w-4 h-4" />
        </span>
      </span>
    </Link>
  );

  return (
    <div className="bg-white">
      <SEOHead
        title="Guide su Formazione Finanziata e Sicurezza sul Lavoro"
        description="Guide pratiche su fondi interprofessionali, FonARCom, RLS e formazione obbligatoria sulla sicurezza: regole, scadenze e come muoversi."
        canonical="https://www.mariobruzzese.it/guide"
      />

      <section className="pt-[88px] bg-[#0f2742] text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1]">Guide su formazione finanziata e sicurezza</h1>
          <p className="mt-5 max-w-3xl text-lg sm:text-xl text-gray-100 leading-relaxed">
            Come usare i fondi interprofessionali per formare il personale e come mettersi in regola con la formazione
            obbligatoria sulla sicurezza. Spiegato in modo semplice, con le fonti ufficiali.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Fondi interprofessionali</h2>
        <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {guide.filter((g) => g.tema === 'fondi').map((g) => (
            <Scheda key={g.slug} to={`/guide/${g.slug}`} icona={BookOpen} titolo={g.titolo} breve={g.breve} azione="Leggi la guida" />
          ))}
        </div>
      </section>

      <section className="bg-[#eef8f2] py-14">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Sicurezza sul lavoro</h2>
          <div className="mt-2 h-1 w-14 rounded bg-[#0b7a5e]" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {guide.filter((g) => g.tema === 'sicurezza').map((g) => (
              <Scheda key={g.slug} to={`/guide/${g.slug}`} icona={BookOpen} titolo={g.titolo} breve={g.breve} azione="Leggi la guida" />
            ))}
            {strumenti.map((s) => (
              <Scheda key={s.link} to={s.link} icona={Wrench} titolo={s.titolo} breve={s.breve} azione="Apri" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
