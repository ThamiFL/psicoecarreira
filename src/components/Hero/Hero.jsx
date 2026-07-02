import { profile, buildWhatsappLink } from '../../data/siteContent';
import Button from '../UI/Button';
import LazyImage from '../UI/LazyImage';
import './Hero.scss';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">


        {/* Coluna de texto */}
        <div className="hero__content">
          <span className="hero__eyebrow">Psicologia &amp; Desenvolvimento de Carreira</span>

          <h1 id="hero-title" className="hero__title">
            Clareza para crescer <em>com propósito</em>, na carreira e na vida.
          </h1>

          <p className="hero__subtitle">{profile.bioShort}</p>

          <div className="hero__actions">
            <Button href={buildWhatsappLink()} external variant="primary" icon="whatsapp">
              Falar no WhatsApp
            </Button>
            <Button href="#sobre" variant="secondary" icon="arrowRight">
              Saiba mais
            </Button>
          </div>
        </div>

        {/* Coluna de imagem */}
        <div className="hero__media">
          <div className="hero__media-frame">
            <LazyImage
              src="https://psicoecarreira.com.br/wp-content/uploads/2023/09/20230825120615__MG_7344.jpg"
              alt={`Retrato profissional de ${profile.name}, psicóloga e mentora de carreira`}
              className="hero__image"
            />
          </div>
                     </div>
      </div>

      {/* Indicador de rolagem  */}
      <a href="#sobre" className="hero__scroll-hint" aria-label="Rolar para a seção Sobre">
        <span />
      </a>
    </section>
  );
}

export default Hero;
