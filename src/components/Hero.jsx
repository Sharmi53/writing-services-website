import { ArrowDown, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function Hero() {
  const { settings } = useWebsite();
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.websiteName
  );

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero hero--centered">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__container">
        <div className="hero__content hero__content--centered">
          <h1 className="hero__title">{settings.heroHeading}</h1>

          <p className="hero__subtitle">{settings.heroDescription}</p>

          <div className="hero__cta-group hero__cta-group--centered">
            <button
              type="button"
              className="btn btn--primary"
              onClick={scrollToServices}
            >
              <span>Explore Our Services</span>
              <ArrowDown size={18} />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <MessageCircle size={18} />
              <span>Order Through WhatsApp</span>
            </a>
          </div>

          <div className="hero__trust-row hero__trust-row--centered">
            <div className="hero__trust-item">
              <CheckCircle2 size={16} />
              <span>Specialized Categories</span>
            </div>
            <div className="hero__trust-item">
              <CheckCircle2 size={16} />
              <span>Ready-to-Order Services</span>
            </div>
            <div className="hero__trust-item">
              <CheckCircle2 size={16} />
              <span>Direct WhatsApp Briefing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
