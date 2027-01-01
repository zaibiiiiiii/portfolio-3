import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../../utils/data';
import Tilt3D from '../Motion/Tilt3D';
import DotsField from '../Motion/DotsField';
import MacFrame from '../Motion/MacFrame';
import novusSite from '../Assets/novus-site-landing.jpg';
import controlDashboard from '../Assets/novus-control-screen-05.webp';
import './Hero.css';

const Hero = () => {
  const tilt = Tilt3D({ maxDeg: 4 });
  const reduceMotion = useReducedMotion();
  const words = personalInfo.headline.split(' ');

  const entrance = (delay, extra = {}) =>
    reduceMotion
      ? { style: extra.rest }
      : {
          initial: { opacity: 0, y: 28, ...(extra.from || {}) },
          animate: { opacity: 1, y: 0, ...(extra.to || {}) },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="hero" className="hero">
      <DotsField className="hero__dots" />

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__meta">
            {personalInfo.currentRole} · {personalInfo.location}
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

          <div className="hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary">
              See the work
            </a>
          </div>
        </div>

        <div className="hero__stage" {...tilt.handlers} style={tilt.style}>
          <motion.div className="hero__mac" {...entrance(0.15)}>
            <MacFrame image={novusSite} alt="Novus Guard — operational security website" />
          </motion.div>

          <motion.div
            className="hero__phone"
            {...entrance(0.3, { from: { rotate: 14 }, to: { rotate: 4 }, rest: { rotate: '4deg' } })}
          >
            <figure className="hero__screen">
              <img
                src={controlDashboard}
                alt="Novus Guard Control — operations dashboard"
                loading="lazy"
              />
            </figure>
          </motion.div>

          <p className="hero__screens-caption">
            Novus Guard — web console · field dashboard
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
