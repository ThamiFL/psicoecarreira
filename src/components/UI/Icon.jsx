// =====================================================================
// Icon.jsx
// -----------------------------------------------------------------------
// Componente central de ícones do projeto. Todos os ícones abaixo são
// desenhos SVG originais, em estilo "outline" minimalista (stroke
// fino, sem preenchimento), criados especificamente para este site —
// nenhum ícone foi copiado de bibliotecas de terceiros ou de outros
// projetos.
//
// Uso: <Icon name="sofa" size={24} />
// =====================================================================

import PropTypes from 'prop-types';

// Cada entrada do mapa é uma função que recebe props comuns de SVG
// (stroke, strokeWidth) e retorna os elementos internos do ícone.
// Manter os paths em um mapa só facilita adicionar novos ícones sem
// criar um arquivo por ícone.
const ICON_PATHS = {
  sofa: (
    <>
      <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
      <path d="M3 11h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4Z" />
      <path d="M4 17v2M20 17v2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.5" fill="currentColor" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1" />
    </>
  ),
  map: (
    <>
      <path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 13.5c2.5 0 4.5 2.3 4.5 5.5" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3M9 21h6" />
    </>
  ),
  'heart-hand': (
    <>
      <path d="M12 8.5c-1-2-4-2.3-5.3-.4-1.3 1.9-.2 4 1.3 5.4l4 3.6 4-3.6c1.5-1.4 2.6-3.5 1.3-5.4-1.3-1.9-4.3-1.6-5.3.4Z" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12c0-3.5-2.5-6-7-6 0 3.8 2.6 6 7 6Z" />
      <path d="M12 9c0-3 2-5 6-5 0 3.2-2.2 5-6 5Z" />
    </>
  ),
  ear: (
    <>
      <path d="M8 13a4 4 0 0 1 4-4 3 3 0 0 0 3-3 4 4 0 0 0-8 0c0 1-1 1.5-1 3 0 4 2 6 2 8a3 3 0 0 0 6 0" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M7 17.5 4 20l1-3.5A8 8 0 1 1 7 17.5Z" />
      <path d="M8.5 9.5c0 3 2.5 5.5 5.5 5.5.5 0 1.3-.2 1.3-.8s-1-1.7-1.5-1.9c-.3-.1-.5 0-.7.2l-.4.5c-.8-.4-1.8-1.3-2.2-2.2l.5-.4c.2-.2.3-.4.2-.7-.2-.5-1.3-1.5-1.9-1.5-.6 0-.8.8-.8 1.3Z" fill="currentColor" stroke="none" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  chevronDown: (
    <>
      <path d="M6 9l6 6 6-6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <>
      <path d="M6 3h3l1.5 4.5L8.5 9a10 10 0 0 0 6.5 6.5l1.5-2 4.5 1.5V18a2 2 0 0 1-2 2C11 20 4 13 4 6a2 2 0 0 1 2-3Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  quote: (
    <>
      <path d="M7 7c-2 1-3 3-3 5.5S5.5 17 8 17v-3c-1 0-1.5-.7-1.5-1.5S7 11 8 11V7Zm9 0c-2 1-3 3-3 5.5s1.5 4.5 4 4.5v-3c-1 0-1.5-.7-1.5-1.5s.5-1.5 1.5-1.5V7Z" fill="currentColor" stroke="none" />
    </>
  ),
};

function Icon({ name, size = 24, strokeWidth = 1.6, className = '', title }) {
  const content = ICON_PATHS[name];

  if (!content) {
    // Em desenvolvimento, avisa no console caso um nome de ícone
    // inválido seja usado — ajuda a pegar erros de digitação cedo.
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn(`Icon: ícone "${name}" não encontrado.`);
    }
    return null;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon ${className}`}
      // Ícones decorativos ficam ocultos de leitores de tela por
      // padrão; quando `title` é passado, o ícone vira um elemento
      // com significado semântico próprio (acessibilidade).
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      {content}
    </svg>
  );
}

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(ICON_PATHS)).isRequired,
  size: PropTypes.number,
  strokeWidth: PropTypes.number,
  className: PropTypes.string,
  title: PropTypes.string,
};

export default Icon;
