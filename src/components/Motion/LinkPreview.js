import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './LinkPreview.css';

/**
 * Link Preview (Aceternity UI pattern, adapted).
 * Hovering a repo link floats its real GitHub social card above it —
 * the image GitHub generates per repository, so nothing is invented.
 */
const LinkPreview = ({ href, repo, children }) => {
  const [visible, setVisible] = useState(false);
  const previewSrc = `https://opengraph.githubassets.com/1/${repo}`;

  return (
    <span
      className="link-preview"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      <AnimatePresence>
        {visible && (
          <motion.span
            className="link-preview__card"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            aria-hidden="true"
          >
            <img src={previewSrc} alt="" loading="lazy" className="link-preview__image" />
            <span className="link-preview__label">{repo}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};

export default LinkPreview;
