import { useState, useMemo } from 'react';
import { Search, X, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Home({ onOpenAdmin }) {
  const { categories, services } = useWebsite();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    return categories
      .filter((cat) => selectedCategoryId === 'all' || cat.id === selectedCategoryId)
      .map((cat) => {
        const catServices = services.filter((srv) => {
          if (srv.categoryId !== cat.id) return false;
          if (!normalizedQuery) return true;
          return (
            srv.name.toLowerCase().includes(normalizedQuery) ||
            srv.description.toLowerCase().includes(normalizedQuery) ||
            cat.name.toLowerCase().includes(normalizedQuery)
          );
        });
        return { category: cat, services: catServices };
      })
      .filter(({ services: catServices }) => {
        // When searching, hide categories with zero matching services.
        // When not searching and viewing a specific or all categories, show categories even if empty.
        return normalizedQuery ? catServices.length > 0 : true;
      });
  }, [categories, services, selectedCategoryId, normalizedQuery]);

  const totalMatchingServices = filteredSections.reduce(
    (sum, item) => sum + item.services.length,
    0
  );

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategoryId('all');
  };

  return (
    <div className="page-shell">
      <Navbar onOpenAdmin={onOpenAdmin} />

      <main>
        <Hero />

        <section id="services" className="section section--packages">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow section-eyebrow--vibrant">
                <Sparkles size={13} />
                <span>Our Services</span>
              </span>
              <h2 className="section-title section-title--packages">
                Writing &amp; Documentation Packages
              </h2>
              <p className="section-subtitle">
                Explore our structured service categories below. Click{' '}
                <strong>Order Now</strong> on any package to start your order
                immediately via WhatsApp.
              </p>
            </div>

            <div className="catalog-toolbar">
              <div className="search-box">
                <Search size={18} className="search-box__icon" />
                <input
                  type="search"
                  className="search-box__input"
                  placeholder="Search services by name or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search services by name"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-box__clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div
                className="category-filters"
                role="tablist"
                aria-label="Filter by service category"
              >
                <span className="category-filters__label">
                  <SlidersHorizontal size={14} />
                  <span>Filter:</span>
                </span>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategoryId === 'all'}
                  className={`filter-pill ${selectedCategoryId === 'all' ? 'filter-pill--active' : ''}`}
                  onClick={() => setSelectedCategoryId('all')}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategoryId === cat.id}
                    className={`filter-pill ${selectedCategoryId === cat.id ? 'filter-pill--active' : ''}`}
                    onClick={() => setSelectedCategoryId(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {filteredSections.length > 0 ? (
              <div className="categories-stack">
                {filteredSections.map(({ category, services: catServices }) => {
                  const catIndex = categories.findIndex((c) => c.id === category.id);
                  return (
                    <CategorySection
                      key={category.id}
                      category={category}
                      services={catServices}
                      themeIndex={catIndex >= 0 ? catIndex % 5 : 0}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="empty-catalog">
                <h3>No matching services found</h3>
                <p>
                  {normalizedQuery || selectedCategoryId !== 'all'
                    ? `We couldn't find any services matching your current search (${totalMatchingServices} results).`
                    : 'No service categories have been added yet.'}
                </p>
                {(normalizedQuery || selectedCategoryId !== 'all') && (
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={clearFilters}
                  >
                    Reset Search &amp; Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer onOpenAdmin={onOpenAdmin} />
      <WhatsAppButton />
    </div>
  );
}

