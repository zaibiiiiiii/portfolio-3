import { aboutPrinciples, personalInfo } from '../../utils/data';
import RouteMap from '../Motion/RouteMap';
import './About.css';

const About = () => (
  <section id="about" className="about">
    <div className="about__inner">
      <div className="about__content" data-reveal>
        <p className="section-label">
          <span className="section-label__index" aria-hidden="true">01</span>
          About
        </p>
          <h2 className="section-title">
            I build mobile products for teams that need clarity, speed, and reliability.
          </h2>
          <p className="about__text">
            I am a software engineer based in {personalInfo.location}, focused on cross-platform
            mobile development with Flutter and React Native. My strongest work sits inside
            operations-heavy products where the app has to stay useful in the real world, not just in a demo.
          </p>
          <p className="about__text">
            That means thinking beyond screens alone. I care about architecture, offline behavior,
            real-time systems, device integrations, and the small UX decisions that help field teams
            move faster under pressure.
          </p>
          <p className="about__text">
            At Novus Altair, I also engineer{' '}
            <a className="about__link" href={personalInfo.optimaUrl} target="_blank" rel="noreferrer">
              Optima AI Factory
            </a>{' '}
            — an agent console where AI assistants work from a project&apos;s own docs, plans, and
            code, ship changes into isolated sandboxes, and earn a merge through automated QA and
            human review.
          </p>
          <p className="about__text">
            I work best with product teams that value calm problem solving, strong ownership, and
            mobile experiences that make complex workflows feel obvious.
          </p>

          <div className="about__details">
            <div className="about__detail">
              <span className="about__detail-label">Current focus</span>
              <span className="about__detail-value">Cross-platform apps and grounded AI workflows for real product teams</span>
            </div>
            <div className="about__detail">
              <span className="about__detail-label">Education</span>
              <span className="about__detail-value">B.Sc. Computer Science, Sir Syed University of Engineering and Technology</span>
            </div>
            <div className="about__detail">
              <span className="about__detail-label">Graduated</span>
              <span className="about__detail-value">2024</span>
            </div>
            <div className="about__detail">
              <span className="about__detail-label">Working style</span>
              <span className="about__detail-value">Product-minded, detail-oriented, and comfortable with client-facing ownership</span>
            </div>
          </div>
        </div>

        <div className="about__sidebar" data-reveal data-reveal-delay="100">
          <div className="about__card">
            <span className="about__card-kicker">How I work</span>
            <h3 className="about__card-title">What teams trust me with</h3>

            <div className="about__principles">
              {aboutPrinciples.map((item) => (
                <div key={item.title} className="about__principle">
                  <h4 className="about__principle-title">{item.title}</h4>
                  <p className="about__principle-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about__mini-grid">
            <div className="about__mini-card">
              <span className="about__mini-label">Availability</span>
              <span className="about__mini-value">{personalInfo.availability}</span>
            </div>
            <div className="about__mini-card">
              <span className="about__mini-label">Timezone</span>
              <span className="about__mini-value">{personalInfo.timezone}</span>
            </div>
          </div>

          <RouteMap />
        </div>
      </div>
    </section>
);

export default About;
