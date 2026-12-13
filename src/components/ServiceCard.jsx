import { MessageCircle, ArrowUpRight, Clock, CheckCircle2 } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { buildServiceWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { getCategoryIconComponent } from '../utils/icons';

export default function ServiceCard({
  service,
  categoryName,
  categoryIcon,
  themeClass = 'theme-0',
}) {
  const { settings } = useWebsite();
  const isAvailable = service.available !== false;
  const CategoryIcon = getCategoryIconComponent(categoryIcon);

  const whatsappUrl = buildServiceWhatsAppUrl({
    phoneNumber: settings.whatsappNumber,
    categoryName,
    service,
  });

  return (
    <article
      className={`service-card ${themeClass} ${
        !isAvailable ? 'service-card--unavailable' : ''
      }`}
    >
      <div className="service-card__accent" aria-hidden="true" />
      <div className="service-card__orb" aria-hidden="true" />

      <div className="service-card__body">
        <div className="service-card__top">
          <div className="service-card__meta">
            <span className="service-card__category-tag">
              <CategoryIcon size={13} />
              <span>{categoryName}</span>
            </span>

            {isAvailable ? (
              <span className="service-card__badge-available">
                <CheckCircle2 size={12} />
                <span>Available</span>
              </span>
            ) : (
              <span className="service-card__badge-unavailable">
                <Clock size={12} />
                <span>Unavailable</span>
              </span>
            )}
          </div>

          <h3 className="service-card__title">{service.name}</h3>
          <p className="service-card__description">{service.description}</p>
        </div>

        <div className="service-card__bottom">
          <div className="service-card__pricing-panel">
            <div className="service-card__price-block">
              <span className="service-card__price-label">Package Price</span>
              <span className="service-card__price">
                {formatINR(service.price)}
              </span>
            </div>
            <span className="service-card__whatsapp-note">
              Instant WhatsApp
            </span>
          </div>

          {isAvailable ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--order btn--order-featured"
              aria-label={`Order ${service.name} via WhatsApp`}
            >
              <MessageCircle size={18} />
              <span>Order Now</span>
              <ArrowUpRight size={16} />
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--disabled btn--full"
              disabled
              title="This service is currently unavailable"
            >
              Currently Unavailable
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
