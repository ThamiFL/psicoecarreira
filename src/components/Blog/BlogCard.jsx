// =====================================================================
// BlogCard.jsx
// -----------------------------------------------------------------------
// Card individual de post do blog: imagem de capa, título, resumo e
// link "Ler mais" que leva à página de detalhe do post (rota
// /blog/:postId — ver routes/AppRoutes.jsx e pages/BlogPostPage.jsx).
// =====================================================================

import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import LazyImage from '../UI/LazyImage';
import Icon from '../UI/Icon';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { formatDate } from '../../utils/formatDate';

function BlogCard({ post }) {
  const revealRef = useScrollReveal();

  return (
    <article ref={revealRef} className="blog-card reveal">
      <Link to={`/blog/${post.id}`} className="blog-card__media">
        <LazyImage src={post.cover} alt={post.title} className="blog-card__image" />
      </Link>

      <div className="blog-card__body">
        <div className="blog-card__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>•</span>
          <span>{post.readTime} de leitura</span>
        </div>

        <h3 className="blog-card__title">
          <Link to={`/blog/${post.id}`}>{post.title}</Link>
        </h3>

        <p className="blog-card__excerpt">{post.excerpt}</p>

        <Link to={`/blog/${post.id}`} className="blog-card__link">
          Ler mais <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </article>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    excerpt: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    readTime: PropTypes.string.isRequired,
    cover: PropTypes.string.isRequired,
  }).isRequired,
};

export default BlogCard;
