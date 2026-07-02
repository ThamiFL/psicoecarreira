// =====================================================================
// BlogSection.jsx
// -----------------------------------------------------------------------
// Seção "Blog" exibida na home: mostra os 3 posts mais recentes, com
// imagem, resumo e botão "Ler mais". A listagem completa fica na
// página /blog (ver pages/BlogPage.jsx).
// =====================================================================

import { blogPosts } from '../../data/blog';
import SectionHeading from '../UI/SectionHeading';
import Button from '../UI/Button';
import BlogCard from './BlogCard';
import './Blog.scss';

function BlogSection() {
  // Mostra apenas os 3 posts mais recentes na home.
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="blog-section section--alt">
      <div className="blog-section__container">
        <SectionHeading
          eyebrow="Blog"
          title="Artigos sobre carreira e desenvolvimento"
          subtitle="Reflexões e conteúdos práticos sobre autoconhecimento, carreira e saúde mental no trabalho."
        />

        <div className="blog-section__grid">
          {recentPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="blog-section__footer">
          <Button href="/blog" variant="secondary" icon="arrowRight">
            Ver todos os artigos
          </Button>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
