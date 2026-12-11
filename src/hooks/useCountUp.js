import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Smoothly counts from 0 to `target` once `start` becomes true.
 */
export function useCountUp(target, start, duration = 1400) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    if (prefersReduced) {
      setCount(target);
      return undefined;
    }

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, start, duration, prefersReduced]);

  return count;
}
