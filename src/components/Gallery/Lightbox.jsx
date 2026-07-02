// =====================================================================
// Lightbox.jsx
// -----------------------------------------------------------------------
// Modal de visualização ampliada de uma imagem da galeria. Fecha ao
// clicar fora, no botão de fechar, ou ao pressionar Escape — seguindo
// boas práticas de acessibilidade para componentes modais.
// =====================================================================

import { useEffect } from 'react';
import PropTypes from 'prop-types';
import Icon from '../UI/Icon';

function Lightbox({ item, onClose }) {
  // Fecha o lightbox ao pressionar Escape, e trava o scroll do body
  // enquanto o modal está aberto.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Fechar imagem">
        <Icon name="close" size={28} />
      </button>

      {/* stopPropagation evita que o clique na imagem feche o modal */}
      <figure className="lightbox__content" onClick={(event) => event.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <figcaption>{item.caption}</figcaption>
      </figure>
    </div>
  );
}

Lightbox.propTypes = {
  item: PropTypes.shape({
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    caption: PropTypes.string,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Lightbox;
