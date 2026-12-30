import { services } from '../../utils/data';
import './Services.css';

const Services = () => {
  const trackSpotlight = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <section id="services" className="services">
      <div className="services__inner">
        <div className="services__header" data-reveal>
          <p className="section-label">
            <span className="section-label__index" aria-hidden="true">06</span>
            Services
          </p>
          <h2 className="section-title">What I take on</h2>
          <p className="section-subtitle">
            The same stack and standards I use on production products, scoped to what you need.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="service"
              data-reveal
              data-reveal-delay={index * 60}
              onMouseMove={trackSpotlight}
            >
              <span className="service__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="service__title">{service.title}</h3>
              <p className="service__description">{service.description}</p>
            </article>
          ))}
        </div>

        <a className="services__contact" href="#contact" data-reveal data-reveal-delay="240">
          If one of these fits, write to me <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
};

export default Services;
