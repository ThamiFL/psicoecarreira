// =====================================================================
// useScrollReveal.js
// -----------------------------------------------------------------------
// Hook customizado que implementa o "efeito fade ao rolar a página"
// pedido no briefing, sem depender de bibliotecas pesadas de animação.
// Usa a API nativa IntersectionObserver do navegador: observa um
// elemento e adiciona a classe `is-visible` quando ele entra na tela,
// o que dispara a transição CSS definida no mixin `fade-in-up`.
//
// Por que um hook próprio em vez de AOS/Framer Motion para isso?
// - Zero dependência extra para uma animação simples e recorrente;
// - Controle total sobre performance (observer é desconectado após
//   revelar o elemento, evitando recálculos desnecessários);
// - Respeita automaticamente `prefers-reduced-motion` via CSS.
// =====================================================================

import { useEffect, useRef } from 'react';

/**
 * useScrollReveal
 * @param {Object} options - opções do IntersectionObserver
 * @param {number} options.threshold - % do elemento visível para disparar (0 a 1)
 * @param {string} options.rootMargin - margem extra de disparo antecipado
 * @returns {React.RefObject} ref a ser anexado ao elemento que deve animar
 */
export function useScrollReveal({ threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = {}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return undefined;

    // Cria o observer: quando o elemento cruza o threshold definido,
    // adiciona a classe que dispara a transição CSS de fade/slide-up.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Após revelar uma vez, paramos de observar — a animação
            // de entrada não precisa se repetir ao rolar para cima/baixo.
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    // Cleanup: desconecta o observer quando o componente desmonta,
    // evitando vazamento de memória.
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return elementRef;
}

export default useScrollReveal;
