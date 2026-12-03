/**
 * SEOHead.jsx — Componente riutilizzabile per il SEO di ogni pagina
 *
 * INSTALLAZIONE RICHIESTA (una volta sola):
 *   npm install react-helmet-async
 *   oppure: yarn add react-helmet-async
 *
 * SETUP in src/index.js — avvolgi <App /> con <HelmetProvider>:
 *   import { HelmetProvider } from 'react-helmet-async';
 *   root.render(
 *     <HelmetProvider>
 *       <App />
 *     </HelmetProvider>
 *   );
 *
 * USO in ogni pagina:
 *   import SEOHead from '../components/SEOHead';
 *   <SEOHead
 *     title="Titolo pagina"
 *     description="Meta description 150-160 caratteri"
 *     canonical="https://www.mariobruzzese.it/pagina"
 *   />
 */

import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'MB Consulting';
const BASE_URL  = 'https://www.mariobruzzese.it';
const OG_IMAGE  = `${BASE_URL}/og-image.png`;

export default function SEOHead({
  title,
  description,
  canonical,
  ogType    = 'website',
  noIndex   = false,
  schema    = null,   // JSON-LD schema opzionale (stringa JSON)
}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `Fondi Interprofessionali | Consulenza Formazione Finanziata — ${SITE_NAME}`;

  return (
    <Helmet>
      {/* ── Basics ─────────────────────────────────────── */}
      <html lang="it" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* ── Open Graph ─────────────────────────────────── */}
      <meta property="og:type"        content={ogType} />
      <meta property="og:locale"      content="it_IT" />
      <meta property="og:site_name"   content={SITE_NAME} />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image"       content={OG_IMAGE} />

      {/* ── JSON-LD Schema opzionale ────────────────────── */}
      {schema && (
        <script type="application/ld+json">{schema}</script>
      )}
    </Helmet>
  );
}
