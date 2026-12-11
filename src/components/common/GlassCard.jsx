import React from 'react';

/**
 * Reusable paper-and-ink surface card with 1px #D9D6CC border, 8px radius,
 * and subtle 0 1px 2px rgba(11,27,43,0.08) shadow.
 */
export function GlassCard({ children, className = '', hover = true, as: Component = 'div', ...props }) {
  return (
    <Component
      className={`paper-card ${hover ? 'paper-card-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
