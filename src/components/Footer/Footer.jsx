import { Link } from 'react-router-dom';
import { contact, socialLinks, buildWhatsappLink } from '../../data/siteContent';
import { services } from '../../data/services';
import Icon from '../UI/Icon';
import './Footer.scss';

function Footer() {

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          
          {/* Coluna institucional */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-mark">P&amp;C</span>
              <span>Psicologia &amp; Carreira</span>
            </Link>
            <p>
              Psicologia clínica, mentoria de carreira e desenvolvimento humano, com escuta
              qualificada e visão estratégica.
            </p>
          </div>

          {/* Links rápidos */}
          <div className="footer__column">
            <h3>Navegação</h3>
            <ul>
              <li><a href="/#sobre">Sobre</a></li>
              <li><a href="/#servicos">Serviços</a></li>
              <li><a href="/#depoimentos">Depoimentos</a></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><a href="/#contato">Contato</a></li>
            </ul>
          </div>

          {/* Serviços (primeiros 5) */}
          <div className="footer__column">
            <h3>Serviços</h3>
            <ul>
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link to={service.slug}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="footer__column">
            <h3>Contato</h3>
            <ul className="footer__contact-list">
              <li>
                <a href={buildWhatsappLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={16} /> {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" size={16} /> {contact.email}
                </a>
              </li>
            </ul>

            <div className="footer__social">
              {socialLinks.map((social) => (
                <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {currentYear} Psicologia &amp; Carreira. Todos os direitos reservados.</p>
          <p>Feito por Formiga Laranja</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
