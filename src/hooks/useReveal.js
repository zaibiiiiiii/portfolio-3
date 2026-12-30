import { useEffect } from 'react';

/**
 * Global scroll-reveal (ReactBits-style, one observer for the page).
 * Elements marked [data-reveal] fade + rise once when they enter the
 * viewport. [data-reveal-delay] staggers siblings. Reduced-motion users
 * get everything instantly via CSS.
 */
const useReveal = () => {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (targets.length === 0) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('reveal--visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.getAttribute('data-reveal-delay') || 0);
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add('reveal--visible');
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

export default useReveal;
