import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function Footer({ onOpenAdmin }) {
  const { settings, categories, isAdminAuthenticated } = useWebsite();
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.websiteName
  );
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand-col">
          <div className="footer__brand">
            <span className="navbar__logo-mark" aria-hidden="true">
              {(settings.logoText || 'IC').slice(0, 3).toUpperCase()}
            </span>
            <span className="footer__brand-name">{settings.websiteName}</span>
          </div>
          <p className="footer__summary">{settings.heroDescription}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp-sm"
          >
            <MessageCircle size={16} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('home');
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('services');
                }}
              >
                Our Services
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Service Categories</h4>
          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('services');
                  }}
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact Details</h4>
          <ul className="footer__contact-list">
            <li>
              <Phone size={15} />
              <span>{settings.contactPhone}</span>
            </li>
            <li>
              <Mail size={15} />
              <span>{settings.contactEmail}</span>
            </li>
            <li>
              <MapPin size={15} />
              <span>{settings.contactAddress}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {year} {settings.websiteName}. All rights reserved.
        </p>
        <button
          type="button"
          className="footer__admin-link"
          onClick={onOpenAdmin}
        >
          {isAdminAuthenticated ? 'Admin Dashboard' : 'Admin Portal'}
        </button>
      </div>
    </footer>
  );
}

