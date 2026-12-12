import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const buildKeyframes = (from, steps) => {
  const keys = new Set([
    ...Object.keys(from),
    ...steps.flatMap((s) => Object.keys(s))
  ]);

  const keyframes = {};
  keys.forEach((k) => {
    keyframes[k] = [from[k], ...steps.map((s) => s[k])];
  });
  return keyframes;
};

/**
 * React Bits (reactbits.dev) BlurText — JS + Tailwind implementation using framer-motion.
 * Supports either a plain `text` string or styled `segments` array [{ text, className }].
 */
export function BlurText({
  text = '',
  segments = null,
  delay = 140,
  className = '',
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  rootMargin = '0px',
  animationFrom,
  animationTo,
  easing = (t) => t,
  onAnimationComplete,
  stepDuration = 0.35
}) {
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(prefersReduced);
  const ref = useRef(null);

  const elements = useMemo(() => {
    if (Array.isArray(segments) && segments.length > 0) {
      return segments.flatMap((seg) => {
        const parts = animateBy === 'words' ? seg.text.split(' ') : seg.text.split('');
        return parts.filter(Boolean).map((part) => ({
          content: part,
          className: seg.className || ''
        }));
      });
    }
    const parts = animateBy === 'words' ? text.split(' ') : text.split('');
    return parts.map((part) => ({ content: part, className: '' }));
  }, [text, segments, animateBy]);

  useEffect(() => {
    if (prefersReduced) {
      setInView(true);
      return undefined;
    }
    const fallbackTimer = setTimeout(() => setInView(true), 1500);
    if (!ref.current || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return () => clearTimeout(fallbackTimer);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(ref.current);
    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [threshold, rootMargin, prefersReduced]);

  const defaultFrom = useMemo(
    () =>
      direction === 'top'
        ? { filter: 'blur(10px)', opacity: 0, y: -24 }
        : { filter: 'blur(10px)', opacity: 0, y: 24 },
    [direction]
  );

  const defaultTo = useMemo(
    () => [
      {
        filter: 'blur(4px)',
        opacity: 0.65,
        y: direction === 'top' ? 4 : -4
      },
      { filter: 'blur(0px)', opacity: 1, y: 0 }
    ],
    [direction]
  );

  const fromSnapshot = animationFrom ?? defaultFrom;
  const toSnapshots = animationTo ?? defaultTo;

  const stepCount = toSnapshots.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = Array.from({ length: stepCount }, (_, i) =>
    stepCount === 1 ? 0 : i / (stepCount - 1)
  );

  return (
    <span ref={ref} className={`inline-flex flex-wrap items-baseline ${className}`}>
      {elements.map((item, index) => {
        if (prefersReduced) {
          return (
            <span key={index} className={`inline-block ${item.className}`}>
              {item.content}
              {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
            </span>
          );
        }

        const animateKeyframes = buildKeyframes(fromSnapshot, toSnapshots);
        const spanTransition = {
          duration: totalDuration,
          times,
          delay: (index * delay) / 1000,
          ease: easing
        };

        return (
          <motion.span
            key={index}
            initial={fromSnapshot}
            animate={inView ? animateKeyframes : fromSnapshot}
            transition={spanTransition}
            onAnimationComplete={
              index === elements.length - 1 ? onAnimationComplete : undefined
            }
            className={`inline-block will-change-[transform,filter,opacity] ${item.className}`}
          >
            {item.content === ' ' ? '\u00A0' : item.content}
            {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
          </motion.span>
        );
      })}
    </span>
  );
}
