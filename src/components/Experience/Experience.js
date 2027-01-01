import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import TechBadge from '../TechBadge/TechBadge';
import { experiences } from '../../utils/data';
import './Experience.css';

const Experience = () => {
  const timelineRef = useRef(null);
  const [openRows, setOpenRows] = useState(() => new Set());
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.5'],
  });
  const beamScale = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  // Rows open independently — opening one never collapses another.
  const toggleRow = (index) => {
    setOpenRows((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section id="experience" className="experience">
      <div className="experience__inner">
        <div className="experience__header" data-reveal>
          <p className="section-label">
            <span className="section-label__index" aria-hidden="true">02</span>
            Experience
          </p>
          <h2 className="section-title">Roles that shaped how I build</h2>
        </div>

        <div className="timeline" ref={timelineRef}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.div className="timeline__beam" style={{ scaleY: beamScale }} />
          </div>

          {experiences.map((experience, index) => {
            const isOpen = openRows.has(index);
            return (
              <article
                key={`${experience.company}-${experience.period}`}
                className={`timeline__item${isOpen ? ' timeline__item--open' : ''}`}
                data-reveal
                data-reveal-delay={index * 60}
              >
                <span className="timeline__marker" aria-hidden="true" />

                <button
                  type="button"
                  className="timeline__head"
                  aria-expanded={isOpen}
                  aria-controls={`timeline-detail-${index}`}
                  onClick={() => toggleRow(index)}
                >
                  <span className="timeline__head-copy">
                    <h3 className="timeline__company">{experience.company}</h3>
                    <p className="timeline__role">{experience.role}</p>
                  </span>
                  <span className="timeline__meta">
                    <span className="timeline__period">{experience.period}</span>
                    <span
                      className={`timeline__type timeline__type--${
                        experience.type === 'Internship' ? 'intern' : 'full'
                      }`}
                    >
                      {experience.type}
                    </span>
                    <span className="timeline__chevron" aria-hidden="true">+</span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`timeline-detail-${index}`}
                      className="timeline__detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="timeline__summary">{experience.summary}</p>

                      <ul className="timeline__achievements">
                        {experience.achievements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      <div className="timeline__tags">
                        {experience.tags.map((tag) => (
                          <TechBadge key={tag} label={tag} variant="tag" />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
