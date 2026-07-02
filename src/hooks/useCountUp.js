// =====================================================================
// useCountUp.js
// -----------------------------------------------------------------------
// Hook que anima um número subindo de 0 até um valor final, usado nos
// "números em destaque" da seção Sobre (anos de experiência, empresas
// atendidas etc). A contagem só começa quando o elemento entra na
// viewport, reaproveitando a mesma ideia do useScrollReveal.
// =====================================================================

import { useEffect, useRef, useState } from 'react';

/**
 * useCountUp
 * @param {number} target - valor final da contagem
 * @param {number} duration - duração da animação em milissegundos
 * @returns {{ count: number, ref: React.RefObject }}
 */
export function useCountUp(target, duration = 1600) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Garante que a contagem só rode uma única vez, mesmo que o
        // elemento entre e saia da viewport várias vezes.
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animate();
          observer.unobserve(node);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);

    function animate() {
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing "ease-out" simples: desacelera perto do final,
        // dando uma sensação mais suave do que uma contagem linear.
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

export default useCountUp;
