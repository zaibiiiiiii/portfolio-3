import { useEffect, useRef } from 'react';
import { useTheme } from '../Theme/ThemeContext';
import './DotsField.css';

/**
 * Dots field (21st.dev pattern, built for this design system).
 * A quiet grid of ink dots with a slow luminance wave drifting
 * across the hero. No blobs, no gradients — the animation is the
 * point. Reduced-motion users get a static field.
 */
const DotsField = ({ className = '' }) => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = canvas.getContext('2d');
    let frame = 0;
    let raf = 0;

    const ink = theme === 'dark' ? '231, 236, 233' : '21, 32, 28';

    const draw = (time) => {
      const { width, height } = canvas;
      const gap = 26;
      context.clearRect(0, 0, width, height);

      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          // One slow wave crossing the field, plus a second harmonic
          // so the drift never looks like a scan line.
          const wave =
            0.5 +
            0.3 * Math.sin((x + y) / 220 - time / 1600) +
            0.2 * Math.sin((x - y) / 140 + time / 2400);
          const alpha = Math.max(0.04, Math.min(0.32, wave)) * 0.5;
          context.beginPath();
          context.arc(x, y, 1.1, 0, Math.PI * 2);
          context.fillStyle = `rgba(${ink}, ${alpha.toFixed(3)})`;
          context.fill();
        }
      }

      if (!reduceMotion) {
        frame += 1;
        raf = window.requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
      draw(performance.now());
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduceMotion) raf = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className={`dots-field ${className}`.trim()} aria-hidden="true" />;
};

export default DotsField;
