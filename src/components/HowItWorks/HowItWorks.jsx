// =====================================================================
//COMO FUNCIONA O ACOMPANHAMENTO
// =====================================================================

import { processSteps } from '../../data/process';
import SectionHeading from '../UI/SectionHeading';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './HowItWorks.scss';

function TimelineStep({ step, isLast }) {
  const revealRef = useScrollReveal();

  return (
    <li ref={revealRef} className="how-it-works__step reveal">
      <div className="how-it-works__marker">
        <span>{String(step.id).padStart(2, '0')}</span>
        {!isLast && <div className="how-it-works__connector" aria-hidden="true" />}
      </div>
      <div className="how-it-works__content">
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
    </li>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="how-it-works section--alt">
      <div className="how-it-works__container">
        <SectionHeading
          eyebrow="Processo"
          title="Como funciona o acompanhamento"
          subtitle="Um caminho simples e transparente, do primeiro contato até o desenvolvimento contínuo."
        />

        <ol className="how-it-works__list">
          {processSteps.map((step, index) => (
            <TimelineStep key={step.id} step={step} isLast={index === processSteps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;
