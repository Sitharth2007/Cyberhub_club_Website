import React from 'react';

/**
 * Subtle static paper dot-grid texture for the light background.
 */
export function CyberBackground() {
  return (
    <div
      className="paper-dot-bg pointer-events-none fixed inset-0 z-0 opacity-60"
      aria-hidden="true"
    />
  );
}
