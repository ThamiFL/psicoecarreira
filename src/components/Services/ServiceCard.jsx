// =====================================================================
// ServiceCard.jsx
// -----------------------------------------------------------------------
// Card individual de serviço: ícone, título, descrição e botão "Saiba
// mais". Recebe `index` apenas para escalonar (stagger) o delay da
// animação de entrada, criando um efeito de cascata visualmente
// agradável quando os cards entram na tela.
// =====================================================================

import PropTypes from 'prop-types';
import Icon from '../UI/Icon';
import Button from '../UI/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';

function ServiceCard({ service, index }) {
  const revealRef = useScrollReveal();
  // Delay escalonado: cada card seguinte aparece um pouco depois do
  // anterior, limitado a um máximo para não atrasar demais os últimos.
  const delay = Math.min(index * 0.08, 0.4);

  return (
    <article
      ref={revealRef}
      className="service-card reveal"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="service-card__icon">
        <Icon name={service.icon} size={26} />
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__description">{service.description}</p>
      <Button href={service.slug} variant="ghost" icon="arrowRight">
        Saiba mais
      </Button>
    </article>
  );
}

ServiceCard.propTypes = {
  service: PropTypes.shape({
    id: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default ServiceCard;
