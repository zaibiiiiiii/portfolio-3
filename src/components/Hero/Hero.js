import { heroStats, personalInfo } from '../../utils/data';
import controlPatrol from '../Assets/novus-control-screen-13.webp';
import proPatrol from '../Assets/novus-pro-patrol.webp';
import './Hero.css';

const Hero = () => (
  <section id="hero" className="hero">
    <div className="hero__inner">
      <div className="hero__content animate-fade-up">
        <p className="hero__meta">
          {personalInfo.currentRole} · {personalInfo.location}
        </p>

        <h1 className="hero__headline">{personalInfo.headline}</h1>

        <p className="hero__description">{personalInfo.summary}</p>

        <p className="hero__optima">
          Also behind{' '}
          <a href={personalInfo.optimaUrl} target="_blank" rel="noreferrer">
            Optima AI Factory
          </a>{' '}
          — agent engineering grounded in repository knowledge.
        </p>

        <div className="hero__actions">
          <a href="#projects" className="hero__btn hero__btn--primary">
            See the work
          </a>
          <a href={personalInfo.cvUrl} className="hero__btn hero__btn--secondary" download>
            Download CV
          </a>
        </div>

        <p className="hero__availability">
          <span className="hero__availability-dot" aria-hidden="true" />
          {personalInfo.availability}
        </p>

        <dl className="hero__stats">
          {heroStats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt className="hero__stat-label">{stat.label}</dt>
              <dd className="hero__stat-value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero__screens animate-fade-up" style={{ animationDelay: '0.08s', opacity: 0 }}>
        <figure className="hero__screen hero__screen--back">
          <img src={proPatrol} alt="Novus Guard Pro — patrol overview screen" />
        </figure>
        <figure className="hero__screen hero__screen--front">
          <img src={controlPatrol} alt="Novus Guard Control — patrol dashboard screen" />
        </figure>

        <p className="hero__screens-caption">
          <span>Novus Guard Pro — patrol overview</span>
          <span>Novus Guard Control — patrol dashboard</span>
        </p>
      </div>
    </div>
  </section>
);

export default Hero;
