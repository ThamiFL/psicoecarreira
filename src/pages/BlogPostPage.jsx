// =====================================================================
// BlogPostPage.jsx
// -----------------------------------------------------------------------
// Página de detalhe de um post do blog (rota /blog/:postId). Usa o
// hook useParams do React Router para ler o id da URL e localizar o
// post correspondente em data/blog.js. Se o id não existir, redireciona
// para a página de "não encontrado".
// =====================================================================

import { useParams, Link, Navigate } from 'react-router-dom';
import { blogPosts } from '../data/blog';
import Seo from '../components/UI/Seo';
import Icon from '../components/UI/Icon';
import LazyImage from '../components/UI/LazyImage';
import { formatDate } from '../utils/formatDate';
import './BlogPostPage.scss';

function BlogPostPage() {
  const { postId } = useParams();
  const post = blogPosts.find((item) => item.id === postId);

  // Post não encontrado: redireciona para a home (poderia ser uma
  // página 404 dedicada — ver NotFoundPage para o caso de rotas
  // totalmente inexistentes).
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <>
      <Seo path={`/blog/${post.id}`} title={post.title} description={post.excerpt} />

      <article className="blog-post">
        <div className="blog-post__container">
          <Link to="/blog" className="blog-post__back">
            <Icon name="arrowRight" size={16} className="blog-post__back-icon" /> Voltar para o blog
          </Link>

          <header className="blog-post__header">
            <div className="blog-post__meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>•</span>
              <span>{post.readTime} de leitura</span>
            </div>
            <h1>{post.title}</h1>
          </header>

          <div className="blog-post__cover">
            <LazyImage src={post.cover} alt={post.title} />
          </div>

          <div className="blog-post__content">
            <p>{post.content}</p>
          </div>
        </div>
      </article>
    </>
  );
}

export default BlogPostPage;
