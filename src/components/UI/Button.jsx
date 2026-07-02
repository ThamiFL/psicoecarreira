// =====================================================================
// Button.jsx
// -----------------------------------------------------------------------
// Botão reutilizável com 3 variantes visuais (primary, secondary,
// ghost) e suporte a renderizar como <a> (link) ou <button> nativo,
// dependendo se a prop `href` é informada. Centralizar essa lógica
// evita duplicar estilos de botão em cada componente que precisa de
// uma chamada para ação.
// =====================================================================

import PropTypes from 'prop-types';
import Icon from './Icon';
import './Button.scss';

function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  icon,
  type = 'button',
  external = false,
  className = '',
  ariaLabel,
}) {
  const classes = `btn btn--${variant} ${className}`.trim();

  // Conteúdo interno é compartilhado entre as duas renderizações
  // (link ou botão), garantindo que o ícone fique sempre alinhado.
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </>
  );

  // Quando `href` é passado, o componente renderiza um link semântico
  // <a> (importante para SEO e para abrir o WhatsApp/âncoras
  // corretamente), em vez de um <button> com onClick manual.
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {content}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  href: PropTypes.string,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
  icon: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  external: PropTypes.bool,
  className: PropTypes.string,
  ariaLabel: PropTypes.string,
};

export default Button;
