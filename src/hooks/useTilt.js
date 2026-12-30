import { useRef } from 'react';

/**
 * Pointer tilt (ReactBits Magnet family, kept subtle).
 * Tilts an element a few degrees toward the cursor and eases back
 * on leave. Returns nothing when the user prefers reduced motion.
 */
const useTilt = (maxDeg = 3) => {
  const ref = useRef(null);

  const handlers = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? {}
    : {
        onMouseMove: (event) => {
          const el = ref.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          el.style.transform = `perspective(900px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)`;
        },
        onMouseLeave: () => {
          const el = ref.current;
          if (el) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
        },
      };

  return [ref, handlers];
};

export default useTilt;
