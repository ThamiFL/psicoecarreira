// =====================================================================
// AppRoutes.jsx
// -----------------------------------------------------------------------
// Definição centralizada de todas as rotas do site usando React Router
// DOM v6. Manter as rotas em um arquivo próprio (em vez de dentro do
// App.jsx) facilita visualizar o "mapa do site" de uma vez só.
// =====================================================================

import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import BlogPage from '../pages/BlogPage';
import BlogPostPage from '../pages/BlogPostPage';
import ServicePage from '../pages/ServicePage';
import NotFoundPage from '../pages/NotFoundPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:postId" element={<BlogPostPage />} />
      <Route path="/servicos/:slug" element={<ServicePage />} />
      {/* Rota "coringa": qualquer URL não mapeada cai na página 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
