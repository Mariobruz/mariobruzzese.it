/**
 * PATCH SEO per src/pages/FAQ.jsx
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
 *          title="Domande Frequenti sui Fondi Interprofessionali"
 *          description="Tutte le risposte sui fondi interprofessionali: cosa sono, come funzionano, come aderire, differenza tra conto formazione e avviso. Guida completa MB Consulting."
 *          canonical="https://www.mariobruzzese.it/faq"
 *          schema={faqSchema}
 *        />
 *        ... resto del JSX ...
 *      </>
 *    );
 *
 * 3. Aggiungi questa costante PRIMA del componente (fuori dalla funzione).
 *    IMPORTANTE: adatta le domande e risposte a quelle realmente presenti
 *    nella tua pagina FAQ per coerenza con il contenuto visibile.
 */

const faqSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Cosa sono i fondi interprofessionali?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "I fondi interprofessionali sono organismi paritetici promossi da associazioni datoriali e sindacali, istituiti per finanziare la formazione continua dei lavoratori dipendenti. Le aziende vi aderiscono volontariamente e destinano lo 0,30% dei contributi INPS al fondo scelto, che restituisce quelle risorse sotto forma di piani formativi finanziati."
      }
    },
    {
      "@type": "Question",
      "name": "Come funzionano i fondi interprofessionali?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "I fondi raccolgono lo 0,30% dei contributi versati dai datori di lavoro all'INPS e li mettono a disposizione delle aziende aderenti per finanziare piani formativi. Le modalità principali sono il Conto Formazione (quota individuale per azienda) e gli Avvisi pubblici (bandi periodici aperti a tutte le aziende)."
      }
    },
    {
      "@type": "Question",
      "name": "Tutte le aziende possono aderire ai fondi interprofessionali?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sì, tutte le aziende private con almeno un dipendente possono aderire gratuitamente a uno dei fondi interprofessionali. L'adesione è volontaria, gratuita e revocabile in qualsiasi momento tramite il flusso UNIEMENS dell'INPS."
      }
    },
    {
      "@type": "Question",
      "name": "Quanto costa aderire a un fondo interprofessionale?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "L'adesione è completamente gratuita. Le risorse provengono dalla redistribuzione dello 0,30% già versato all'INPS come contributo obbligatorio: l'azienda non paga nulla in più rispetto a quanto già versa."
      }
    },
    {
      "@type": "Question",
      "name": "Qual è la differenza tra Conto Formazione e Avviso?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Il Conto Formazione è individuale: ogni azienda accumula le proprie quote e le utilizza presentando un piano formativo. L'Avviso è collettivo e mutualistico: il fondo pubblica bandi periodici cui tutte le aziende possono partecipare, anche le PMI con quote ridotte. Il Conto Formazione è ideale per le aziende più grandi; l'Avviso è la soluzione per le PMI."
      }
    },
    {
      "@type": "Question",
      "name": "Quale fondo interprofessionale conviene scegliere?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dipende dal settore di appartenenza, dal CCNL applicato, dalla dimensione aziendale e dal tipo di formazione desiderata. Tra i fondi principali: Fondimpresa (Confindustria), Fondo For.Te. (terziario), FonARCom, Fondirigenti (dirigenti). Un consulente specializzato come MB Consulting può guidarti nella scelta."
      }
    },
    {
      "@type": "Question",
      "name": "MB Consulting gestisce tutto il processo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sì. MB Consulting offre un servizio completo: dalla scelta del fondo più adatto alla tua azienda, alla progettazione del piano formativo, fino alla rendicontazione finale. Puoi delegare l'intero processo senza impegnare personale interno."
      }
    },
    {
      "@type": "Question",
      "name": "In quanto tempo si ottiene la formazione finanziata?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "I tempi variano in base al fondo e alla modalità di accesso. Con il Conto Formazione si può presentare un piano in qualsiasi momento. Con gli Avvisi bisogna attendere la pubblicazione del bando. In media dalla scelta del fondo all'avvio della formazione passano 2-6 mesi."
      }
    }
  ]
});

export { faqSchema };
