// =====================================================================
// Differentials.jsx
// -----------------------------------------------------------------------
// Seção "Por que escolher": grid de benefícios/diferenciais, com
// ícone + título + descrição curta para cada item.
// =====================================================================

import { differentials } from '../../data/differentials';
import SectionHeading from '../UI/SectionHeading';
import Icon from '../UI/Icon';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Differentials.scss';

// Subcomponente local: cada item precisa de sua própria instância do
// hook de reveal, então não pode ficar dentro de um .map() no pai.
function DifferentialItem({ item, index }) {
  const revealRef = useScrollReveal();
  const delay = Math.min(index * 0.07, 0.35);

  return (
    <li ref={revealRef} className="differentials__item reveal" style={{ transitionDelay: `${delay}s` }}>
      <span className="differentials__icon">
        <Icon name={item.icon} size={22} />
      </span>
      <div>
        <h3 className="differentials__title">{item.title}</h3>
        <p className="differentials__description">{item.description}</p>
      </div>
    </li>
  );
}

function Differentials() {
  return (
    <section className="differentials">
      <div className="differentials__container">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Por que escolher esse acompanhamento"
          subtitle="Uma forma de trabalhar construída a partir de experiência real, tanto no consultório quanto dentro de empresas."
        />

        <ul className="differentials__grid">
          {differentials.map((item, index) => (
            <DifferentialItem key={item.id} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Differentials;
