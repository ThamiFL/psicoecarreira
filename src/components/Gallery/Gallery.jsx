// =====================================================================
// Gallery.jsx
// -----------------------------------------------------------------------
// Seção "Galeria": grid responsivo de fotos de palestras, cursos,
// workshops e eventos, com filtro por categoria e lightbox (visualização
// ampliada) ao clicar em uma imagem.
// =====================================================================

import { useState } from 'react';
import { galleryItems, galleryCategories } from '../../data/gallery';
import SectionHeading from '../UI/SectionHeading';
import LazyImage from '../UI/LazyImage';
import Lightbox from './Lightbox';
import './Gallery.scss';

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  // Guarda o item atualmente aberto no lightbox (null = fechado).
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === 'Todos'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="galeria" className="gallery section--alt">
      <div className="gallery__container">
        <SectionHeading
          eyebrow="Galeria"
          title="Palestras, cursos e workshops"
          subtitle="Um registro dos encontros, eventos e formações já realizados."
        />

        {/* Filtro por categoria */}
        <div className="gallery__filters" role="tablist" aria-label="Filtrar galeria por categoria">
          {galleryCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery__filter ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid de imagens */}
        <div className="gallery__grid">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery__item"
              onClick={() => setSelectedItem(item)}
              aria-label={`Ampliar imagem: ${item.title}`}
            >
              <LazyImage src={item.image} alt={item.title} className="gallery__image" />
              <span className="gallery__item-overlay">
                <span className="gallery__item-title">{item.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox — só é montado quando há um item selecionado */}
      {selectedItem && <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </section>
  );
}

export default Gallery;
