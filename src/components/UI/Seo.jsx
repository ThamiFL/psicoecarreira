// =====================================================================
// Seo.jsx
// -----------------------------------------------------------------------
// Componente responsável pelo SEO básico de cada página: título,
// meta description e Open Graph (compartilhamento em redes sociais).
// Usa react-helmet-async para injetar as tags na <head> do documento
// de forma declarativa, página por página.
// =====================================================================

import { Helmet } from 'react-helmet-async';
import PropTypes from 'prop-types';

const SITE_NAME = 'Psicologia & Carreira';
const DEFAULT_DESCRIPTION =
  'Psicologia clínica, mentoria de carreira e consultoria estratégica para pessoas e empresas que buscam desenvolvimento com propósito.';

function Seo({ title, description = DEFAULT_DESCRIPTION, path = '/' }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Desenvolvimento humano e carreira`;
  const url = `https://www.psicologiaecarreira.com.br${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph — controla como o link aparece ao ser compartilhado */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="pt_BR" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}

Seo.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  path: PropTypes.string,
};

export default Seo;
