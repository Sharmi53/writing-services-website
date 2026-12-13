import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Lock } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar({ onOpenAdmin }) {
  const { settings, isAdminAuthenticated } = useWebsite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.websiteName
  );

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            {(settings.logoText || 'IC').slice(0, 3).toUpperCase()}
          </span>
          <span className="navbar__brand-text">{settings.websiteName}</span>
        </a>

        <nav className="navbar__links" aria-label="Main navigation">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            Home
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('services');
            }}
          >
            Our Services
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
          >
            Contact Us
          </a>
        </nav>

        <div className="navbar__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp-sm"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            className="navbar__admin-trigger"
            onClick={onOpenAdmin}
            title={isAdminAuthenticated ? 'Open Admin Dashboard' : 'Admin Login'}
            aria-label={isAdminAuthenticated ? 'Open Admin Dashboard' : 'Admin Login'}
          >
            <Lock size={14} />
            <span>{isAdminAuthenticated ? 'Dashboard' : 'Admin'}</span>
          </button>

          <button
            type="button"
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-menu">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            Home
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('services');
            }}
          >
            Our Services
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
          >
            Contact Us
          </a>
          <div className="navbar__mobile-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
              onClick={() => setMobileOpen(false)}
            >
              <MessageCircle size={18} />
              <span>Contact Us on WhatsApp</span>
            </a>
            <button
              type="button"
              className="btn btn--ghost-sm"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
            >
              <Lock size={15} />
              <span>{isAdminAuthenticated ? 'Admin Dashboard' : 'Admin Login'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

