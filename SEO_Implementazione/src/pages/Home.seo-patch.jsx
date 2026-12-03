/**
 * PATCH SEO per src/pages/Home.jsx
 * ──────────────────────────────────────────────────────────────────────────
 * 1. Aggiungi questo import in cima al file:
 *
 *    import SEOHead from '../components/SEOHead';
 *
 * 2. Aggiungi <SEOHead /> come PRIMO elemento nel return, prima di qualsiasi div:
 *
 *    return (
 *      <>
 *        <SEOHead
 *          title="Fondi Interprofessionali | Consulenza Formazione Finanziata"
 *          description="Accedi ai fondi interprofessionali e finanzia la formazione aziendale al 100%. MB Consulting gestisce tutto: adesione, piano formativo e rendicontazione. Contattaci."
 *          canonical="https://www.mariobruzzese.it/"
 *          schema={homeSchema}
 *        />
 *        ... resto del JSX ...
 *      </>
 *    );
 *
 * 3. Aggiungi questa costante PRIMA del componente (fuori dalla funzione):
 */

const homeSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Fondi Interprofessionali | Consulenza Formazione Finanziata — MB Consulting",
  "description": "Consulenza specializzata nell'accesso ai fondi interprofessionali per la formazione aziendale finanziata al 100%.",
  "url": "https://www.mariobruzzese.it/",
  "mainEntity": {
    "@type": "ProfessionalService",
    "name": "MB Consulting — Mario Bruzzese",
    "serviceType": "Consulenza Fondi Interprofessionali"
  }
});

/**
 * 4. MODIFICA L'H1 principale della pagina.
 *    Trova il tuo H1 attuale e sostituiscilo con:
 *
 *    <h1>Fondi Interprofessionali: Finanzia la Formazione Aziendale al 100%</h1>
 *
 * 5. AGGIUNGI subito sotto l'H1 un paragrafo introduttivo SEO:
 */

// Incolla questo JSX subito dopo l'H1:
const introParagraph = `
<p>
  I <strong>fondi interprofessionali</strong> ti permettono di finanziare
  la formazione dei tuoi dipendenti sfruttando lo 0,30% dei contributi
  già versati all'INPS — senza costi aggiuntivi per l'azienda.
  MB Consulting ti guida in ogni fase: dalla scelta del fondo più adatto,
  alla progettazione del <strong>piano formativo aziendale</strong>,
  fino alla rendicontazione finale.
  Scopri come ottenere <strong>formazione finanziata</strong> al 100% anche per la tua impresa.
</p>
`;

export { homeSchema, introParagraph };
