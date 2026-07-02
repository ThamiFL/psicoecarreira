import { profile, stats } from '../../data/siteContent';
import LazyImage from '../UI/LazyImage';
import SectionHeading from '../UI/SectionHeading';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import StatItem from './StatItem';
import './About.scss';

function About() {
  const imageRevealRef = useScrollReveal();
  const textRevealRef = useScrollReveal();

  return (
    <section id="sobre" className="about">
      <div className="about__container">
        <SectionHeading eyebrow="Sobre" title="Uma trajetória dedicada a pessoas" align="left" />

        <div className="about__grid">
          {/* Foto */}
          <div ref={imageRevealRef} className="about__media reveal">
            <LazyImage
              src="https://psicoecarreira.com.br/wp-content/uploads/2023/09/20230825120615__MG_7344.jpg"
              alt={`${profile.name} em ambiente de atendimento`}
              className="about__image"
            />
          </div>

          {/* Texto institucional */}
          <div ref={textRevealRef} className="about__text reveal">
            <h3 className="about__name">{profile.name}</h3>
            <p className="about__credentials">{profile.credentials}</p>

            {profile.bioLong.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="about__paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about__mission">
              <h4>Missão</h4>
              <p>{profile.mission}</p>
            </div>

            <ul className="about__values" aria-label="Valores">
              {profile.values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </div>
        </div>

      
       
      </div>
    </section>
  );
}

export default About;
