import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function ContactSection() {
  const { settings } = useWebsite();
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.websiteName
  );

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-banner">
          <div className="contact-banner__info">
            <span className="section-eyebrow">Contact Us</span>
            <h2 className="section-title">
              Ready to Turn Your Ideas Into Impactful Content?
            </h2>
            <p className="contact-banner__lead">
              Have a custom requirement, urgent presentation, or ongoing writing project?
              Reach out directly on WhatsApp for a fast, friendly consultation.
            </p>

            <div className="contact-details-grid">
              <div className="contact-detail">
                <Phone size={18} />
                <div>
                  <span>Phone / WhatsApp</span>
                  <strong>{settings.contactPhone}</strong>
                </div>
              </div>

              <div className="contact-detail">
                <Mail size={18} />
                <div>
                  <span>Email</span>
                  <strong>{settings.contactEmail}</strong>
                </div>
              </div>

              <div className="contact-detail">
                <MapPin size={18} />
                <div>
                  <span>Location</span>
                  <strong>{settings.contactAddress}</strong>
                </div>
              </div>

              <div className="contact-detail">
                <Clock size={18} />
                <div>
                  <span>Working Hours</span>
                  <strong>{settings.contactHours}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-banner__cta-card">
            <div className="cta-card__badge">Instant Response</div>
            <h3>Start a Conversation</h3>
            <p>
              No lengthy forms or account signups. Click below to message us directly on
              WhatsApp with your project idea.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp btn--full"
            >
              <MessageCircle size={19} />
              <span>Contact Us on WhatsApp</span>
            </a>
            <span className="cta-card__note">
              Direct WhatsApp line: {settings.contactPhone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

