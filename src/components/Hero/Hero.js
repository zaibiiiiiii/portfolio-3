import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { heroStats, personalInfo } from '../../utils/data';
import Tilt3D from '../Motion/Tilt3D';
import FlipWords from '../Motion/FlipWords';
import DotsField from '../Motion/DotsField';
import CountUp from '../Motion/CountUp';
import controlDashboard from '../Assets/novus-control-screen-05.webp';
import proReporting from '../Assets/novus-pro-reporting.webp';
import './Hero.css';

const stackWords = ['Flutter', 'React Native', 'offline sync', 'NFC + QR', 'BLE IPS', 'Socket.IO'];

const Hero = () => {
  const frontTilt = Tilt3D({ maxDeg: 8 });
  const backTilt = Tilt3D({ maxDeg: 5 });
  const words = personalInfo.headline.split(' ');

  const statValue = (stat, index) => {
    const numeric = stat.value.match(/^(\d+)\+?$/);
    if (!numeric) {
      return stat.value;
    }
    return (
      <>
        <CountUp value={Number(numeric[1])} duration={1000 + index * 200} />
        {stat.value.includes('+') ? '+' : ''}
      </>
    );
  };

  return (
    <section id="hero" className="hero">
      <DotsField className="hero__dots" />

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__meta">
            {personalInfo.currentRole} · {personalInfo.location}
          </p>

          <p className="hero__stackline">
            Shipping with <FlipWords words={stackWords} />
          </p>

          <h1 className="hero__headline" aria-label={personalInfo.headline}>
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="hero__word" style={{ animationDelay: `${0.08 + index * 0.05}s` }}>
                  {word}
                </span>
                {index < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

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
            {heroStats.map((stat, index) => (
              <div key={stat.label} className="hero__stat">
                <dt className="hero__stat-label">{stat.label}</dt>
                <dd className="hero__stat-value">{statValue(stat, index)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__screens" aria-hidden="false">
          <div className="hero__stage">
            <div className="hero__screen-slot hero__screen-slot--back">
              <motion.figure className="hero__screen" {...backTilt.handlers} style={backTilt.style}>
                <div className="hero__screen-depth">
                  <img src={proReporting} alt="Novus Guard Pro — live reporting and response dashboard" />
                </div>
              </motion.figure>
            </div>
            <div className="hero__screen-slot hero__screen-slot--front">
              <motion.figure className="hero__screen" {...frontTilt.handlers} style={frontTilt.style}>
                <div className="hero__screen-depth">
                  <img src={controlDashboard} alt="Novus Guard Control — operations dashboard" />
                </div>
              </motion.figure>
            </div>
          </div>

          <p className="hero__screens-caption">
            <span>Novus Guard Pro — live reporting</span>
            <span>Novus Guard Control — operations dashboard</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
