// =====================================================================
// main.jsx
// -----------------------------------------------------------------------
// Ponto de entrada da aplicação React. Aqui montamos os "providers"
// globais que envolvem toda a árvore de componentes:
// - StrictMode: ajuda a detectar problemas durante o desenvolvimento;
// - BrowserRouter: habilita o roteamento via React Router DOM;
// - HelmetProvider: habilita o gerenciamento de <head> (SEO) via
//   react-helmet-async em qualquer componente da árvore.
// =====================================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import './styles/main.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
