import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../UI/Icon';
import Button from '../UI/Button';
import { buildWhatsappLink } from '../../data/siteContent';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './Header.scss';

// Itens ga Header
const NAV_ITEMS = [
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Como Funciona', href: '/#como-funciona' },
  { label: 'Depoimentos', href: '/#depoimentos' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contato', href: '/#contato' },
];

function Header() {
  // Controla a abertura/fechamento do menu mobile.
  const [isMenuOpen, setIsMenuOpen] = useState(false);
   const isScrolled = useScrollPosition(24);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'; 
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu} aria-label="Psicologia & Carreira — página inicial">
          <span className="header__logo-mark">P&amp;C</span>
          <span className="header__logo-text">
            Psicologia <em>&amp; Carreira</em>
          </span>
        </Link>

        {/* Navegação principal — escondida em telas pequenas via CSS */}
        <nav className="header__nav" aria-label="Navegação principal">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <Button
            href={buildWhatsappLink()}
            external
            variant="primary"
            icon="whatsapp"
            className="header__cta"
            ariaLabel="Agendar consulta pelo WhatsApp"
          >
            Agendar Consulta
          </Button>

          {/* Botão hambúrguer — visível apenas em telas pequenas */}
          <button
            type="button"
            className="header__menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>

      {/* Painel de navegação mobile (renderizado condicionalmente) */}
      <nav
        id="mobile-nav"
        className={`header__mobile-nav ${isMenuOpen ? 'is-open' : ''}`}
        aria-label="Navegação mobile"
        aria-hidden={!isMenuOpen}
      >
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Button
          href={buildWhatsappLink()}
          external
          variant="primary"
          icon="whatsapp"
          ariaLabel="Agendar consulta pelo WhatsApp"
        >
          Agendar Consulta
        </Button>
      </nav>
    </header>
  );
}

export default Header;
