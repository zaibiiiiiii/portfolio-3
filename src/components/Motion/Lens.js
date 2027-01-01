import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import './Lens.css';

/**
 * Lens (Aceternity UI pattern, adapted to this design system).
 * A magnifier disc follows the cursor over an image, showing a
 * zoomed copy of the same source, spring-tracked. Reduced-motion
 * users get the plain image.
 */
const Lens = ({ src, alt, className = '', zoom = 2.1, lensSize = 150 }) => {
  const wrapRef = useRef(null);
  const [hover, setHover] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springConfig = { stiffness: 220, damping: 26, mass: 0.6 };
  const x = useSpring(mx, springConfig);
  const y = useSpring(my, springConfig);

  // Keep the point under the cursor centered inside the disc.
  const imgX = useTransform(x, (v) => -(v * zoom - lensSize / 2));
  const imgY = useTransform(y, (v) => -(v * zoom - lensSize / 2));

  const handleEnter = () => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) setBox({ w: rect.width, h: rect.height });
    setHover(true);
  };

  const handleMove = (event) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(event.clientX - rect.left);
    my.set(event.clientY - rect.top);
  };

  if (reduceMotion) {
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  }

  return (
    <div
      ref={wrapRef}
      className={`lens ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={() => setHover(false)}
    >
      <img src={src} alt={alt} className="lens__image" loading="lazy" />

      <AnimatePresence>
        {hover && (
          <motion.div
            className="lens__disc"
            style={{
              x,
              y,
              width: lensSize,
              height: lensSize,
              marginLeft: -lensSize / 2,
              marginTop: -lensSize / 2,
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <motion.img
              src={src}
              alt=""
              aria-hidden="true"
              className="lens__magnified"
              style={{ x: imgX, y: imgY, width: box.w * zoom, height: box.h * zoom }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Lens;
