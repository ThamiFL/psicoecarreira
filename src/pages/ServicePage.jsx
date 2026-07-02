// =====================================================================
// ServicePage.jsx
// -----------------------------------------------------------------------
// Página de detalhe de um serviço específico (rota /servicos/:slug).
// Reaproveita os dados de data/services.js. Mantida simples — em uma
// evolução futura, cada serviço poderia ter campos adicionais
// (preço, duração, FAQ específico) sem mudar a estrutura da rota.
// =====================================================================

import { useParams, Navigate, Link } from 'react-router-dom';
import { services } from '../data/services';
import { buildWhatsappLink } from '../data/siteContent';
import Seo from '../components/UI/Seo';
import Icon from '../components/UI/Icon';
import Button from '../components/UI/Button';
import './ServicePage.scss';

function ServicePage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === `/servicos/${slug}`);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Seo path={service.slug} title={service.title} description={service.description} />

      <section className="service-page">
        <div className="service-page__container">
          <Link to="/#servicos" className="service-page__back">
            <Icon name="arrowRight" size={16} className="service-page__back-icon" /> Voltar para serviços
          </Link>

          <div className="service-page__icon">
            <Icon name={service.icon} size={36} />
          </div>

          <h1>{service.title}</h1>
          <p className="service-page__description">{service.description}</p>

          <div className="service-page__cta">
            <Button
              href={buildWhatsappLink(`Olá! Tenho interesse em ${service.title}.`)}
              external
              variant="primary"
              icon="whatsapp"
            >
              Falar sobre este serviço
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicePage;
