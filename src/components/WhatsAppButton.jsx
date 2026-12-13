import { MessageCircle } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const { settings } = useWebsite();
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.websiteName
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contact us on WhatsApp"
      title="Order or inquire on WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="whatsapp-float__label">Order on WhatsApp</span>
    </a>
  );
}

