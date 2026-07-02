import { buildWhatsappLink } from '../../data/siteContent';
import Icon from './Icon';
import './WhatsappFloat.scss';

function WhatsappFloat() {
  return (
    <a
      href={buildWhatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Conversar pelo WhatsApp"
    >
      <Icon name="whatsapp" size={26} />
    </a>
  );
}

export default WhatsappFloat;
