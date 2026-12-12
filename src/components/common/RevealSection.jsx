import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle reveal-on-scroll wrapper (300-600ms fade & slide) using Framer Motion viewport detection.
 * Includes a 1.5s safety fallback so content never remains hidden if mounted behind an overlay.
 */
export function RevealSection({
  children,
  className = '',
  delay = 0,
  as = 'div',
  ...props
}) {
  const prefersReduced = useReducedMotion();
  const [forceVisible, setForceVisible] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced || forceVisible) return undefined;
    const timer = setTimeout(() => setForceVisible(true), 1500);
    return () => clearTimeout(timer);
  }, [prefersReduced, forceVisible]);

  if (prefersReduced) {
    const Tag = as;
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, y: 16 }}
      animate={forceVisible ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.42, delay, ease: 'easeOut' }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
