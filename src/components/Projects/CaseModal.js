import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TechBadge from '../TechBadge/TechBadge';
import Lens from '../Motion/Lens';
import { CapabilityIcon, ExternalIcon, imageMap, logoMap, thumbMap } from './caseMedia';
import './CaseModal.css';

/**
 * Case study modal (Animated Modal pattern, Aceternity).
 * The landing shows a card; the full case opens here on demand —
 * features, challenge/role/impact, lens gallery, store links.
 */
const CaseModal = ({ project, onClose }) => {
  const [activeImage, setActiveImage] = useState(0);
  const closeRef = useRef(null);
  const wasOpen = useRef(null);

  const images = imageMap[project?.imageSet] || [];
  const thumbs = thumbMap[project?.imageSet] || [];
  const logo = logoMap[project?.logoKey];
  const gallery = project?.gallery || [];

  useEffect(() => {
    if (!project) return undefined;
    wasOpen.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      wasOpen.current?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="case-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="case-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} case study`}
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="case-modal__close"
              onClick={onClose}
              aria-label="Close case study"
            >
              ✕
            </button>

            <div className="case-modal__scroll">
              <div className="case-modal__eyebrow">
                <span className="case-modal__category">{project.category}</span>
                {project.status && <span className="case-modal__status">{project.status}</span>}
              </div>

              <div className="case-modal__brand">
                {logo && (
                  <div className="case-modal__logo-shell">
                    <img src={logo} alt={`${project.name} logo`} loading="lazy" />
                  </div>
                )}
                <h3 className="case-modal__name">{project.name}</h3>
              </div>

              {project.summary && <p className="case-modal__summary">{project.summary}</p>}

              <div className="case-modal__grid">
                <div className="case-modal__content">
                  {project.features?.length > 0 && (
                    <div className="case-modal__features" aria-label={`${project.name} key capabilities`}>
                      {project.features.map((feature) => (
                        <article className="case-modal__feature" key={feature.title}>
                          <span className="case-modal__feature-icon">
                            <CapabilityIcon type={feature.icon} />
                          </span>
                          <div>
                            <h4>{feature.title}</h4>
                            <p>{feature.description}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {(project.challenge || project.role || project.impact) && (
                    <div className="case-modal__sections">
                      {project.challenge && (
                        <div className="case-modal__section">
                          <span className="case-modal__section-label">Challenge</span>
                          <p>{project.challenge}</p>
                        </div>
                      )}
                      {project.role && (
                        <div className="case-modal__section">
                          <span className="case-modal__section-label">My role</span>
                          <p>{project.role}</p>
                        </div>
                      )}
                      {project.impact && (
                        <div className="case-modal__section">
                          <span className="case-modal__section-label">Impact</span>
                          <p>{project.impact}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {project.workflow?.length > 0 && (
                    <div className="case-modal__workflow">
                      <span className="case-modal__section-label">From context to reviewed change</span>
                      <ol className="case-modal__workflow-list">
                        {project.workflow.map((step, stepIndex) => (
                          <li className="case-modal__workflow-step" key={step.title}>
                            <span className="case-modal__workflow-number" aria-hidden="true">
                              {String(stepIndex + 1).padStart(2, '0')}
                            </span>
                            <div>
                              <h4>{step.title}</h4>
                              <p>{step.description}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {project.highlights?.length > 0 && (
                    <details className="case-modal__details">
                      <summary>Implementation notes</summary>
                      <ul className="case-modal__highlights">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </details>
                  )}

                  {project.tags?.length > 0 && (
                    <div className="case-modal__tags">
                      {project.tags.map((tag) => (
                        <TechBadge key={tag} label={tag} variant="tag" />
                      ))}
                    </div>
                  )}

                  {project.storeLinks && (
                    <div className="case-modal__stores">
                      <a href={project.storeLinks.ios} target="_blank" rel="noreferrer" className="case-modal__store-link">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path fill="currentColor" d="M16.7 12.7c0-2.3 1.9-3.4 2-3.4a4.3 4.3 0 0 0-3.4-1.8c-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.9a4.5 4.5 0 0 0-3.8 2.3c-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7s1.8.7 3 .7 1.9-1.1 2.7-2.3a10 10 0 0 0 1.2-2.5 4 4 0 0 1-2.1-4Zm-2.3-6.7a4.1 4.1 0 0 0 1-3 4.2 4.2 0 0 0-2.8 1.4 3.9 3.9 0 0 0-1 2.9 3.5 3.5 0 0 0 2.8-1.3Z" />
                        </svg>
                        <span><small>Download on the</small><strong>App Store</strong></span>
                      </a>
                      <a href={project.storeLinks.android} target="_blank" rel="noreferrer" className="case-modal__store-link">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path fill="#34A853" d="M4.2 2.8c-.3.3-.5.8-.5 1.5v15.4c0 .7.2 1.2.5 1.5L13 12 4.2 2.8Z" />
                          <path fill="#4285F4" d="m15.3 9.7-9.8-7 9.8 9.3 3-1.6c1-.6 1-.9 0-1.5l-3-1.6Z" />
                          <path fill="#EA4335" d="m5.5 21.3 9.8-7-3-2.3-6.8 9.3Z" />
                          <path fill="#FBBC04" d="m15.3 14.3 3-1.6c1-.6 1-.9 0-1.5l-3-1.6-2.3 2.3 2.3 2.4Z" />
                        </svg>
                        <span><small>Get it on</small><strong>Google Play</strong></span>
                      </a>
                    </div>
                  )}

                  {(project.platformNote || project.platforms?.length > 0) && (
                    <p className="case-modal__platform">
                      {project.platformNote || `Available for ${project.platforms.join(' and ')}.`}
                    </p>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="case-modal__source"
                      aria-label={`View ${project.name} source on GitHub (opens in new tab)`}
                    >
                      View source on GitHub <ExternalIcon />
                    </a>
                  )}
                </div>

                {images.length > 0 && (
                  <div className="case-modal__visuals">
                    <div className="case-modal__device">
                      <Lens
                        src={images[activeImage]}
                        alt={`${project.name} app screen: ${gallery[activeImage]?.label || 'preview'}`}
                        className="case-modal__lens"
                        lensSize={130}
                        zoom={2.2}
                      />
                    </div>

                    {gallery[activeImage] && (
                      <p className="case-modal__caption">{gallery[activeImage].label}</p>
                    )}

                    {gallery.length > 1 && (
                      <div className="case-modal__thumbs" aria-label={`${project.name} screenshots`}>
                        {gallery.map((item, thumbIndex) => (
                          <button
                            key={item.label}
                            type="button"
                            className={`case-modal__thumb${activeImage === thumbIndex ? ' case-modal__thumb--active' : ''}`}
                            onClick={() => setActiveImage(thumbIndex)}
                            aria-label={`Show ${project.name} ${item.label}`}
                            aria-pressed={activeImage === thumbIndex}
                          >
                            <img src={thumbs[thumbIndex]} alt="" loading="lazy" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CaseModal;
