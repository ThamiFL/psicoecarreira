// =====================================================================
// CTA.jsx
// -----------------------------------------------------------------------
// Seção de chamada para ação de grande destaque, posicionada antes do
// rodapé para capturar quem rolou a página inteira mas ainda não
// converteu. Fundo sólido na cor de destaque para máximo contraste.
// =====================================================================

import { buildWhatsappLink } from '../../data/siteContent';
import Button from '../UI/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './CTA.scss';

function CTA() {
  const revealRef = useScrollReveal();

  return (
    <section className="cta">
      <div ref={revealRef} className="cta__container reveal">
        <h2 className="cta__title">
          Pronta para dar o próximo passo na sua carreira?
        </h2>
        <p className="cta__subtitle">
          Agende uma primeira conversa e descubra como um acompanhamento personalizado pode
          trazer clareza para a sua próxima decisão.
        </p>
        <Button
          href={buildWhatsappLink('Olá! Quero agendar minha primeira conversa.')}
          external
          variant="primary"
          icon="whatsapp"
          className="cta__button"
        >
          Agendar minha consulta
        </Button>
      </div>
    </section>
  );
}

export default CTA;
