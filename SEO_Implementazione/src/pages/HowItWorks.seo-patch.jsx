/**
 * PATCH SEO per src/pages/HowItWorks.jsx
 * ──────────────────────────────────────────────────────────────────────────
 * 1. Aggiungi questo import in cima al file:
 *
 *    import SEOHead from '../components/SEOHead';
 *
 * 2. Aggiungi <SEOHead /> come PRIMO elemento nel return:
 *
 *    return (
 *      <>
 *        <SEOHead
 *          title="Come Funzionano i Fondi Interprofessionali"
 *          description="Come funzionano i fondi interprofessionali? In 3 passi semplici puoi finanziare la formazione dei tuoi dipendenti al 100%. Scopri il metodo MB Consulting."
 *          canonical="https://www.mariobruzzese.it/come-funziona"
 *          schema={howItWorksSchema}
 *        />
 *        ... resto del JSX ...
 *      </>
 *    );
 *
 * 3. Aggiungi questa costante PRIMA del componente:
 */

const howItWorksSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Come accedere ai fondi interprofessionali",
  "description": "Guida passo-passo per accedere ai fondi interprofessionali e ottenere formazione aziendale finanziata al 100%.",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Scegli il fondo interprofessionale",
      "text": "Analizziamo la tua azienda e identifichiamo il fondo interprofessionale più adatto in base al settore, al CCNL e alla dimensione aziendale."
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Progettiamo il piano formativo",
      "text": "Definiamo gli obiettivi formativi, selezioniamo i corsi più adatti e predisponiamo tutta la documentazione per presentare il piano al fondo."
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Avviamo la formazione e gestiamo la rendicontazione",
      "text": "Coordiniamo l'erogazione della formazione e gestiamo tutta la rendicontazione finale verso il fondo, garantendo il rimborso completo."
    }
  ]
});

export { howItWorksSchema };
