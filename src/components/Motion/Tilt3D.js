import { useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * 3D Card Effect (Aceternity UI pattern, adapted).
 * Spring-tracked rotation toward the cursor with a preserved depth
 * context, so children can sit at their own translateZ. Reduced
 * motion users get no rotation.
 */
const Tilt3D = ({ handlers, maxDeg = 9 }) => {
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 22 };
  const rotateX = useSpring(useTransform(my, [0, 1], [maxDeg, -maxDeg]), spring);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxDeg, maxDeg]), spring);

  if (reduceMotion) {
    return { style: {}, handlers: {} };
  }

  return {
    style: { rotateX, rotateY, transformStyle: 'preserve-3d' },
    handlers: {
      ...handlers,
      onMouseMove: (event) => {
        handlers?.onMouseMove?.(event);
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set((event.clientX - rect.left) / rect.width);
        my.set((event.clientY - rect.top) / rect.height);
      },
      onMouseLeave: () => {
        handlers?.onMouseLeave?.();
        mx.set(0.5);
        my.set(0.5);
      },
    },
  };
};

export default Tilt3D;
