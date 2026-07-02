// =====================================================================
// useScrollPosition.js
// -----------------------------------------------------------------------
// Hook que informa se a página já foi rolada além de um determinado
// limite (threshold). Usado pelo <Header /> para reduzir sua altura e
// ganhar sombra/fundo sólido assim que o usuário começa a rolar.
// =====================================================================

import { useEffect, useState } from 'react';

/**
 * useScrollPosition
 * @param {number} threshold - distância em pixels a partir da qual
 *   o estado "scrolled" passa a ser verdadeiro.
 * @returns {boolean} isScrolled
 */
export function useScrollPosition(threshold = 24) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // handleScroll é "leve": só atualiza o estado quando o valor
    // booleano realmente muda, evitando re-renders desnecessários
    // a cada pixel rolado.
    function handleScroll() {
      const scrolled = window.scrollY > threshold;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // garante estado correto no primeiro render

    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}

export default useScrollPosition;
