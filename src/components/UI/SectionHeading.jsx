// =====================================================================
// SectionHeading.jsx
// -----------------------------------------------------------------------
// Cabeçalho padrão de seção: eyebrow (rótulo pequeno) + título + 
// subtítulo opcional. Usado em quase todas as seções do site para
// manter consistência tipográfica e de espaçamento.
// =====================================================================

import PropTypes from 'prop-types';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './SectionHeading.scss';

function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef} className={`section-heading section-heading--${align} reveal`}>
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.node.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['left', 'center']),
};

export default SectionHeading;
