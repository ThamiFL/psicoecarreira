// =====================================================================
// App.jsx
// -----------------------------------------------------------------------
// Componente raiz da aplicação. Monta o layout persistente (Header e
// Footer, que aparecem em todas as páginas), o roteador e o botão
// flutuante de WhatsApp. Também inicializa a biblioteca AOS
// (Animate On Scroll) usada como reforço de algumas animações de
// entrada mais elaboradas (a maior parte das animações do site usa o
// hook próprio useScrollReveal, mais leve).
// =====================================================================

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import WhatsappFloat from './components/UI/WhatsappFloat';
import ScrollToTop from './routes/ScrollToTop';
import AppRoutes from './routes/AppRoutes';

function App() {
  // Inicializa o AOS uma única vez, na montagem do componente raiz.
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true, // anima apenas na primeira vez que o elemento aparece
      offset: 60,
    });
  }, []);

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}

export default App;
