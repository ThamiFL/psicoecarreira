// =====================================================================
// DEPOIMENTOS
//// =====================================================================

import { useRef, useState, useEffect } from 'react';
import { testimonials } from '../../data/testimonials';
import Icon from '../UI/Icon';
import SectionHeading from '../UI/SectionHeading';
import './Testimonials.scss';

function Testimonials() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Move o carrossel 
  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.testimonial-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 24; 
    track.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    function handleScroll() {
      const card = track.querySelector('.testimonial-card');
      if (!card) return;
      const cardWidth = card.offsetWidth + 24;
      const index = Math.round(track.scrollLeft / cardWidth);
      setActiveIndex(index);
    }

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="depoimentos" className="testimonials">
      <div className="testimonials__container">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Histórias de quem já passou pelo processo"
        />

        <div className="testimonials__carousel">
          <ul ref={trackRef} className="testimonials__track">
            {testimonials.map((item) => (
              <li key={item.id} className="testimonial-card">
                <Icon name="quote" size={28} className="testimonial-card__quote-icon" />
                <p className="testimonial-card__text">{item.quote}</p>
                <div className="testimonial-card__author">
                  <span className="testimonial-card__avatar" aria-hidden="true">
                    {item.avatarInitials}
                  </span>
                  <div>
                    <strong>{item.name}</strong>
                    <span className="testimonial-card__role">{item.role}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="testimonials__controls">
            <button type="button" onClick={() => scrollByCard(-1)} aria-label="Depoimento anterior">
              <Icon name="arrowRight" size={20} className="testimonials__arrow-left" />
            </button>

            <div className="testimonials__dots" role="tablist" aria-label="Selecionar depoimento">
              {testimonials.map((item, index) => (
                <span
                  key={item.id}
                  className={`testimonials__dot ${index === activeIndex ? 'is-active' : ''}`}
                  role="presentation"
                />
              ))}
            </div>

            <button type="button" onClick={() => scrollByCard(1)} aria-label="Próximo depoimento">
              <Icon name="arrowRight" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
