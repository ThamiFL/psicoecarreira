import { blogPosts } from '../data/blog';
import Seo from '../components/UI/Seo';
import SectionHeading from '../components/UI/SectionHeading';
import BlogCard from '../components/Blog/BlogCard';
import '../components/Blog/Blog.scss';

function BlogPage() {
  return (
    <>
      <Seo
        path="/blog"
        title="Blog"
        description="Artigos sobre carreira, autoconhecimento e desenvolvimento humano."
      />

      <section className="blog-page">
        <div className="blog-section__container">
          <SectionHeading
            eyebrow="Blog"
            title="Todos os artigos"
            subtitle="Reflexões e conteúdos práticos sobre carreira, autoconhecimento e saúde mental no trabalho."
          />

          <div className="blog-section__grid">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogPage;
