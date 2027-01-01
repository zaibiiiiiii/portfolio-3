import { heroStats, personalInfo } from '../../utils/data';
import RouteMap from '../Motion/RouteMap';
import CountUp from '../Motion/CountUp';
import { aboutPrinciples } from '../../utils/data';
import './About.css';

const About = () => (
  <section id="about" className="about">
    <div className="about__inner">
      <div className="about__content" data-reveal>
        <p className="section-label">
          <span className="section-label__index" aria-hidden="true">01</span>
          About
        </p>
        <h2 className="section-title">Operations-heavy products, built in Karachi, running in the UK.</h2>

        <p className="about__lede">
          Cross-platform mobile engineer — offline-first field apps for security, logistics, and
          ERP teams.
        </p>

        <p className="about__optima">
          Also behind{' '}
          <a className="about__link" href={personalInfo.optimaUrl} target="_blank" rel="noreferrer">
            Optima AI Factory
          </a>{' '}
          — agent engineering grounded in repository knowledge.
        </p>

        <p className="about__education">B.Sc. Computer Science · SSUET · 2024</p>

        <dl className="about__stats">
          {heroStats.map((stat, index) => {
            const numeric = stat.value.match(/^(\d+)\+?$/);
            return (
              <div key={stat.label} className="about__stat">
                <dd className="about__stat-value">
                  {numeric ? (
                    <>
                      <CountUp value={Number(numeric[1])} duration={900 + index * 150} />
                      {stat.value.includes('+') ? '+' : ''}
                    </>
                  ) : (
                    stat.value
                  )}
                </dd>
                <dt className="about__stat-label">{stat.label}</dt>
              </div>
            );
          })}
        </dl>
      </div>

      <div className="about__sidebar" data-reveal data-reveal-delay="100">
        <div className="about__flips">
          {aboutPrinciples.map((item) => (
            <div key={item.title} className="flip" tabIndex={0}>
              <span className="flip__inner">
                <span className="flip__front">{item.title}</span>
                <span className="flip__back" aria-hidden="true">{item.description}</span>
              </span>
            </div>
          ))}
        </div>

        <RouteMap />
      </div>
    </div>
  </section>
);

export default About;
