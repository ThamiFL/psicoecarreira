import { useState } from 'react';
import { faqItems } from '../../data/faq';
import SectionHeading from '../UI/SectionHeading';
import FaqItem from './FaqItem';
import './FAQ.scss';

function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  function toggleItem(id) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section className="faq">
      <div className="faq__container">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" align="left" />

        <div className="faq__list">
          {faqItems.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
