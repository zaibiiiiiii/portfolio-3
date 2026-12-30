import { useEffect, useRef } from 'react';
import './RouteLine.css';

// The signature detail: a patrol route down the left edge of the page.
// The line fills as you walk it, and each checkpoint sits at the point
// of the route where its section actually begins. Decorative only —
// the navbar owns navigation, so nothing here is focusable.
const CHECKPOINTS = ['about', 'experience', 'skills', 'projects', 'openwork', 'services', 'faq', 'contact'];

const RouteLine = () => {
  const fillRef = useRef(null);
  const dotsRef = useRef([]);
  const activeRef = useRef(-1);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }

      let current = 0;
      for (let index = CHECKPOINTS.length - 1; index >= 0; index -= 1) {
        const el = document.getElementById(CHECKPOINTS[index]);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) {
          current = index;
          break;
        }
      }

      if (activeRef.current !== current) {
        activeRef.current = current;
        dotsRef.current.forEach((dot, index) => {
          if (!dot) return;
          dot.classList.toggle('route-line__checkpoint--visited', index < current);
          dot.classList.toggle('route-line__checkpoint--active', index === current);
        });
      }
    };

    const place = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight;
      dotsRef.current.forEach((dot, index) => {
        const el = document.getElementById(CHECKPOINTS[index]);
        if (!dot || !el || total === 0) return;
        const fraction = Math.min(0.98, Math.max(0.02, (el.offsetTop + el.offsetHeight * 0.5) / total));
        dot.style.top = `${fraction * 100}%`;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      place();
      onScroll();
    };

    place();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="route-line" aria-hidden="true">
      <div className="route-line__track">
        <div className="route-line__fill" ref={fillRef} />
        {CHECKPOINTS.map((id, index) => (
          <span
            key={id}
            ref={(dot) => {
              dotsRef.current[index] = dot;
            }}
            className="route-line__checkpoint"
          />
        ))}
      </div>
    </div>
  );
};

export default RouteLine;
