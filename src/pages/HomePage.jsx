// =====================================================================
// HomePage.jsx
// -----------------------------------------------------------------------
// Página inicial: organiza todas as seções do site na ordem definida
// no briefing (Hero, Sobre, Serviços, Diferenciais, Como Funciona,
// Depoimentos, Galeria, Vídeos, Blog, FAQ, CTA, Contato).
// Este componente é "burro" de propósito — só compõe seções, sem
// lógica própria, o que facilita reordenar ou remover seções.
// =====================================================================

import Seo from '../components/UI/Seo';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Differentials from '../components/Differentials/Differentials';
import HowItWorks from '../components/HowItWorks/HowItWorks';
import Testimonials from '../components/Testimonials/Testimonials';
import Gallery from '../components/Gallery/Gallery';
import Videos from '../components/Videos/Videos';
import BlogSection from '../components/Blog/BlogSection';
import FAQ from '../components/FAQ/FAQ';
import CTA from '../components/CTA/CTA';
import Contact from '../components/Contact/Contact';

function HomePage() {
  return (
    <>
      <Seo
        path="/"
        title="Psicologia Clínica e Mentoria de Carreira"
        description="Atendimento psicológico, mentoria de carreira e de negócios, consultoria estratégica e desenvolvimento humano com Michele Gonçalves."
      />
      <Hero />
      <About />
      <Services />
      <Differentials />
      <HowItWorks />
      <Testimonials />
      <Gallery />
      <Videos />
      <BlogSection />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}

export default HomePage;
