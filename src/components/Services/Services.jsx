// =====================================================================
// Services.jsx
// -----------------------------------------------------------------------
// Seção "Serviços": grid de cards, um para cada serviço oferecido.
// Os dados vêm de data/services.js — adicionar um novo serviço não
// exige alterar este componente.
// =====================================================================

import { services } from '../../data/services';
import SectionHeading from '../UI/SectionHeading';
import ServiceCard from './ServiceCard';
import './Services.scss';

function Services() {
  return (
    <section id="servicos" className="services section--alt">
      <div className="services__container">
        <SectionHeading
          eyebrow="Serviços"
          title="Soluções para cada etapa da sua jornada"
          subtitle="Do atendimento clínico individual ao desenvolvimento de equipes inteiras, cada serviço é conduzido com a mesma base: escuta, ética e estratégia."
        />

        <div className="services__grid">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
