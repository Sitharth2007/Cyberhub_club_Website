import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function useVisibilityFallback(prefersReduced, delayMs = 2000) {
  const [forceVisible, setForceVisible] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced || forceVisible) return undefined;
    const timer = setTimeout(() => setForceVisible(true), delayMs);
    return () => clearTimeout(timer);
  }, [prefersReduced, forceVisible, delayMs]);

  return forceVisible;
}

/**
 * Subtle reveal-on-scroll wrapper (opacity 0->1, y 24->0 or subtle x slide, 0.6s easeOut).
 * Includes a 2s safety fallback so content never remains hidden.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  as = 'div',
  ...props
}) {
  const prefersReduced = useReducedMotion();
  const forceVisible = useVisibilityFallback(prefersReduced, 2000);

  if (prefersReduced) {
    const Tag = as;
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] || motion.div;
  const initialOffset =
    direction === 'left'
      ? { opacity: 0, x: -20, y: 0 }
      : direction === 'right'
        ? { opacity: 0, x: 20, y: 0 }
        : { opacity: 0, y: 24, x: 0 };

  return (
    <MotionTag
      initial={initialOffset}
      animate={forceVisible ? { opacity: 1, y: 0, x: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Backward-compatible alias for Reveal.
 */
export function RevealSection(props) {
  return <Reveal {...props} />;
}

const GROUP_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

/**
 * Container that reveals its RevealItem children one by one (0.1s stagger) as it enters view.
 * Includes a 2s safety fallback so items never stay hidden.
 */
export function RevealGroup({
  children,
  className = '',
  as = 'div',
  ...props
}) {
  const prefersReduced = useReducedMotion();
  const forceVisible = useVisibilityFallback(prefersReduced, 2000);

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
      variants={GROUP_VARIANTS}
      initial="hidden"
      animate={forceVisible ? 'visible' : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Child item inside RevealGroup that animates in sequence.
 */
export function RevealItem({
  children,
  className = '',
  direction = 'up',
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
  const hiddenState =
    direction === 'left'
      ? { opacity: 0, x: -18, y: 0 }
      : direction === 'right'
        ? { opacity: 0, x: 18, y: 0 }
        : { opacity: 0, y: 24, x: 0 };

  const itemVariants = {
    hidden: hiddenState,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <MotionTag variants={itemVariants} className={className} {...props}>
      {children}
    </MotionTag>
  );
}
