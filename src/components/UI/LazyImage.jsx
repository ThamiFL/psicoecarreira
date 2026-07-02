// =====================================================================
// LazyImage.jsx
// -----------------------------------------------------------------------
// Wrapper de <img> que centraliza as boas práticas de performance e
// acessibilidade pedidas no briefing:
// - loading="lazy" nativo do navegador (carrega só perto da viewport);
// - decoding="async" (não bloqueia a thread principal ao decodificar);
// - exige `alt` (acessibilidade / SEO de imagens);
// - aplica um fade suave assim que a imagem termina de carregar,
//   evitando o "pulo" brusco de conteúdo (sensação mais premium).
// =====================================================================

import { useState } from 'react';
import PropTypes from 'prop-types';
import './LazyImage.scss';

function LazyImage({ src, alt, width, height, className = '' }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={`lazy-image ${isLoaded ? 'is-loaded' : ''} ${className}`}
      onLoad={() => setIsLoaded(true)}
    />
  );
}

LazyImage.propTypes = {
  src: PropTypes.string.isRequired,
  // `alt` é obrigatório por padrão de acessibilidade; usar alt=""
  // explicitamente para imagens puramente decorativas.
  alt: PropTypes.string.isRequired,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  className: PropTypes.string,
};

export default LazyImage;
