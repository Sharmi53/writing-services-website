import ServiceCard from './ServiceCard';
import { getCategoryIconComponent } from '../utils/icons';

export default function CategorySection({ category, services, themeIndex = 0 }) {
  const IconComponent = getCategoryIconComponent(category.icon);
  const themeClass = `theme-${themeIndex % 5}`;

  return (
    <section
      className={`category-block ${themeClass}`}
      aria-labelledby={`cat-heading-${category.id}`}
    >
      <div className="category-block__header">
        <div className="category-block__title-wrap">
          <div className="category-block__icon" aria-hidden="true">
            <IconComponent size={24} />
          </div>
          <div className="category-block__heading-content">
            <div className="category-block__heading-row">
              <h3
                id={`cat-heading-${category.id}`}
                className="category-block__title"
              >
                {category.name}
              </h3>
              <span className="category-block__count">
                {services.length}{' '}
                {services.length === 1 ? 'Package' : 'Packages'}
              </span>
            </div>
            {category.description && (
              <p className="category-block__description">
                {category.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {services.length > 0 ? (
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              categoryName={category.name}
              categoryIcon={category.icon}
              themeClass={themeClass}
            />
          ))}
        </div>
      ) : (
        <div className="category-block__empty">
          No services listed in this category yet.
        </div>
      )}
    </section>
  );
}
