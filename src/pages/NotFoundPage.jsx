// =====================================================================
// NotFoundPage.jsx
// -----------------------------------------------------------------------
// Página 404 — exibida quando nenhuma rota corresponde à URL acessada.
// =====================================================================

import Seo from '../components/UI/Seo';
import Button from '../components/UI/Button';
import './NotFoundPage.scss';

function NotFoundPage() {
  return (
    <>
      <Seo title="Página não encontrada" path="/404" />
      <section className="not-found">
        <div className="not-found__container">
          <span className="not-found__code">404</span>
          <h1>Página não encontrada</h1>
          <p>O conteúdo que você procura pode ter sido movido ou não existe mais.</p>
          <Button href="/" variant="primary" icon="arrowRight">
            Voltar para o início
          </Button>
        </div>
      </section>
    </>
  );
}

export default NotFoundPage;
