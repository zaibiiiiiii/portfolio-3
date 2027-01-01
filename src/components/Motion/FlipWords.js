import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './FlipWords.css';

/**
 * Flip Words (Aceternity UI pattern, adapted).
 * Cycles through words with a rotateX flip. Reduced-motion users
 * see a plain, static word.
 */
const FlipWords = ({ words, interval = 2600, className = '' }) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval, reduceMotion]);

  return (
    <span className={`flip-words ${className}`.trim()}>
      {reduceMotion ? (
        <span className="flip-words__word">{words[0]}</span>
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={words[index]}
            className="flip-words__word"
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: -90, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      )}
    </span>
  );
};

export default FlipWords;
