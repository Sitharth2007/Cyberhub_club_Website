import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle reveal-on-scroll wrapper (300-600ms fade & slide) using Framer Motion viewport detection.
 * Automatically renders statically when prefers-reduced-motion is enabled.
 */
export function RevealSection({
  children,
  className = '',
  delay = 0,
  as = 'div',
  ...props
}) {
  const prefersReduced = useReducedMotion();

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
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay, ease: 'easeOut' }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
