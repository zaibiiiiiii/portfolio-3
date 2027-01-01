import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './CardStack.css';

/**
 * Card Stack (Aceternity UI pattern, adapted).
 * Screens stack and advance automatically; clicking sends the top
 * card to the back. Reduced-motion users get a static top card.
 */
const CardStack = ({ cards, interval = 3600, className = '' }) => {
  const [order, setOrder] = useState(cards.map((_, i) => i));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => {
      setOrder(([first, ...rest]) => [...rest, first]);
    }, interval);
    return () => window.clearInterval(id);
  }, [interval, reduceMotion]);

  const advance = () => setOrder(([first, ...rest]) => [...rest, first]);

  if (reduceMotion) {
    const top = cards[order[0]];
    return (
      <div className={`card-stack ${className}`.trim()}>
        <img src={top.src} alt={top.alt} className="card-stack__card" loading="lazy" />
        <p className="card-stack__caption">{top.label}</p>
      </div>
    );
  }

  return (
    <div className={`card-stack ${className}`.trim()}>
      <AnimatePresence>
        {order.slice(0, 4).map((cardIndex, depth) => {
          const card = cards[cardIndex];
          const isTop = depth === 0;
          return (
            <motion.img
              key={cardIndex}
              src={card.src}
              alt={isTop ? card.alt : ''}
              aria-hidden={!isTop}
              className={`card-stack__card${isTop ? ' card-stack__card--top' : ''}`}
              style={{ zIndex: order.length - depth }}
              initial={{ scale: 0.9, y: -14, opacity: 0 }}
              animate={{
                scale: 1 - depth * 0.045,
                y: depth * 10,
                x: depth % 2 === 0 ? depth * 4 : depth * -4,
                rotate: depth === 0 ? 0 : depth % 2 === 0 ? 2.5 : -2.5,
                opacity: depth < 3 ? 1 : 0.35,
              }}
              exit={{ scale: 0.86, y: 26, opacity: 0, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              onClick={advance}
            />
          );
        })}
      </AnimatePresence>
      <p className="card-stack__caption" aria-live="polite">
        {cards[order[0]].label}
      </p>
    </div>
  );
};

export default CardStack;
