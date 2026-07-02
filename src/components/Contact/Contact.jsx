// =====================================================================
// Contact.jsx
// -----------------------------------------------------------------------
// Seção de contato: informações diretas (WhatsApp, telefone, e-mail,
// redes sociais), mapa incorporado e formulário funcional. O
// formulário é "funcional" no sentido de ter validação client-side e
// gerenciar estado de envio — como não há backend definido neste
// projeto, o envio final está preparado para integrar com um serviço
// de e-mail (ex: Formspree, EmailJS) ou uma API própria; ver o
// comentário em handleSubmit.
// =====================================================================

import { contact, socialLinks, buildWhatsappLink } from '../../data/siteContent';
import Icon from '../UI/Icon';
import SectionHeading from '../UI/SectionHeading';
import ContactForm from './ContactForm';
import './Contact.scss';

function Contact() {
  return (
    <section id="contato" className="contact">
      <div className="contact__container">
        <SectionHeading eyebrow="Contato" title="Vamos conversar" align="left" />

        <div className="contact__grid">
          {/* Coluna de informações + mapa */}
          <div className="contact__info">
            <ul className="contact__list">
              <li>
                <a href={buildWhatsappLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={20} />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" size={20} />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <span className="contact__address">
                  <Icon name="pin" size={20} />
                  <span>{contact.addressLabel}</span>
                </span>
              </li>
            </ul>

            <div className="contact__social">
              {socialLinks.map((social) => (
                <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              ))}
            </div>

            <div className="contact__map">
              <iframe
                src={contact.mapEmbedSrc}
                title="Localização para atendimento presencial"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Coluna de formulário */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;
