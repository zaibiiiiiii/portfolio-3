import { useEffect, useRef } from 'react';
import './RouteMap.css';

/**
 * Route Map (adapted from Aceternity UI's World Map).
 * The portfolio's own story: work shipped from Karachi to UK
 * operations. Programmatic SVG — dot field, two endpoints, an
 * animated route arc and a pulse traveling between the cities.
 */
const RouteMap = () => {
  const pathRef = useRef(null);
  const pulseRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const pulse = pulseRef.current;
    if (!path || !pulse) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let raf = 0;
    let running = false;
    const total = path.getTotalLength();

    const step = (t0 => (now) => {
      const progress = ((now - t0) / 4200) % 1;
      const point = path.getPointAtLength(progress * total);
      pulse.setAttribute('cx', point.x);
      pulse.setAttribute('cy', point.y);
      raf = window.requestAnimationFrame(step);
    })(performance.now());

    const run = () => {
      if (running) return;
      running = true;
      raf = window.requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? run() : stop()));
      },
      { threshold: 0.15 }
    );

    observer.observe(path);
    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  return (
    <figure className="route-map" aria-label="Route from Karachi to United Kingdom operations">
      <svg viewBox="0 0 400 200" className="route-map__svg" role="img">
        <defs>
          <pattern id="route-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.1" className="route-map__dot" />
          </pattern>
        </defs>

        <rect width="400" height="200" fill="url(#route-dots)" />

        <path
          ref={pathRef}
          d="M 200 43 Q 237 8 274 72"
          fill="none"
          className="route-map__arc"
          strokeLinecap="round"
        />

        <circle ref={pulseRef} r="2.6" className="route-map__pulse" />

        <rect x="196" y="39" width="8" height="8" rx="2" className="route-map__city" />
        <rect x="270" y="68" width="8" height="8" rx="2" className="route-map__city route-map__city--home" />

        <text x="190" y="46" textAnchor="end" className="route-map__label">London · UTC+0</text>
        <text x="188" y="92" className="route-map__label route-map__label--end" textAnchor="end">
          Karachi · UTC+5
        </text>
      </svg>

      <figcaption className="route-map__caption">
        Field products built in Karachi, running in UK operations
      </figcaption>
    </figure>
  );
};

export default RouteMap;
