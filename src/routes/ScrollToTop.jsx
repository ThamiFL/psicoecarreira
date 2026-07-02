// =====================================================================
// ScrollToTop.jsx
// -----------------------------------------------------------------------
// Componente utilitário "invisível": sempre que a rota muda, rola a
// janela para o topo. Sem isso, o React Router mantém a posição de
// scroll da página anterior, o que é confuso ao navegar entre páginas
// (ex: ir da home para um post de blog no meio da página).
// =====================================================================

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Só rola para o topo quando não há um "#âncora" na URL — assim
    // não quebramos os links internos de navegação (ex: /#servicos).
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}

export default ScrollToTop;
