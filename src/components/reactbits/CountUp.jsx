import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * React Bits (reactbits.dev) CountUp — JS + Tailwind implementation using framer-motion.
 */
export function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 1.6,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const motionValue = useMotionValue(direction === 'down' ? to : from);

  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, {
    damping,
    stiffness
  });

  const isInView = useInView(ref, { once: true, margin: '0px' });
  const [forceStart, setForceStart] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced || forceStart) return undefined;
    const timer = setTimeout(() => setForceStart(true), 1500);
    return () => clearTimeout(timer);
  }, [prefersReduced, forceStart]);

  const getDecimalPlaces = (num) => {
    const str = num.toString();
    if (str.includes('.')) {
      const decimals = str.split('.')[1];
      if (parseInt(decimals, 10) !== 0) {
        return decimals.length;
      }
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    (latest) => {
      const hasDecimals = maxDecimals > 0;
      const options = {
        useGrouping: Boolean(separator),
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0
      };
      const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);
      return separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
    },
    [maxDecimals, separator]
  );

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatValue(
        prefersReduced ? to : direction === 'down' ? to : from
      );
    }
  }, [from, to, direction, formatValue, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return undefined;

    if ((isInView || forceStart) && startWhen) {
      if (typeof onStart === 'function') onStart();

      const timeoutId = setTimeout(() => {
        motionValue.set(direction === 'down' ? from : to);
      }, delay * 1000);

      const durationTimeoutId = setTimeout(() => {
        if (typeof onEnd === 'function') onEnd();
      }, delay * 1000 + duration * 1000);

      return () => {
        clearTimeout(timeoutId);
        clearTimeout(durationTimeoutId);
      };
    }
    return undefined;
  }, [isInView, forceStart, startWhen, motionValue, direction, from, to, delay, onStart, onEnd, duration, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = formatValue(latest);
      }
    });
    return () => unsubscribe();
  }, [springValue, formatValue, prefersReduced]);

  return <span className={className} ref={ref} />;
}
