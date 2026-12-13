import { Award, Layers, MessageCircle } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';

const HIGHLIGHT_ICONS = [Award, Layers, MessageCircle];

export default function AboutSection() {
  const { settings } = useWebsite();
  const highlights = settings.aboutHighlights || [];

  return (
    <section id="about" className="section section--tinted">
      <div className="container">
        <div className="about-layout">
          <div className="about-layout__intro">
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-title">{settings.aboutHeading}</h2>
            <p className="about-layout__text">{settings.aboutDescription}</p>

            <div className="about-process">
              <h3 className="about-process__title">How Ordering Works</h3>
              <ol className="about-process__steps">
                <li>
                  <span className="step-num">01</span>
                  <div>
                    <strong>Pick a Service</strong>
                    <p>Browse our categories and choose the package that fits your needs.</p>
                  </div>
                </li>
                <li>
                  <span className="step-num">02</span>
                  <div>
                    <strong>Send Your WhatsApp Brief</strong>
                    <p>Click Order Now to send your prefilled service inquiry in one tap.</p>
                  </div>
                </li>
                <li>
                  <span className="step-num">03</span>
                  <div>
                    <strong>Collaborate &amp; Receive</strong>
                    <p>Confirm timeline and requirements directly, then get polished deliverables.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div key={idx} className="highlight-card">
                  <div className="highlight-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="highlight-card__title">{item.title}</h3>
                    <p className="highlight-card__desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
