import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';
import HoloMosaic from '../reactbits/HoloMosaic';

/**
 * Global background across all pages:
 * - Subtle static paper dot-grid texture
 * - HoloMosaic WebGL2 effect in light mode (disabled on small screens for mobile perf)
 */
export function CyberBackground() {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      <div className="paper-dot-bg absolute inset-0 opacity-60" />
      {!isMobile && (
        <div className="absolute inset-0">
          <HoloMosaic
            color="#F6F5F1"
            metalColor="#1558D6"
            spectrum="cool"
            lightMode={true}
            tileSize={1.15}
            gap={0.08}
            scatter={0.3}
            tilt={0.3}
            saturation={0.12}
            intensity={0.9}
            ripple={0.5}
            glitter={0.6}
            sheen={0.65}
            grain={0.04}
            speed={0.4}
            opacity={0.22}
            intro={!prefersReduced}
            paused={prefersReduced}
            mouseInteraction={!prefersReduced}
            flipOnClick={!prefersReduced}
          />
        </div>
      )}
    </div>
  );
}
