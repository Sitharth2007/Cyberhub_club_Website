import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { Squares } from '../reactbits/Squares';
import HoloMosaic from '../reactbits/HoloMosaic';

/**
 * Full-screen 5-stage dark (#07111F) loading sequence with React Bits Squares background:
 * 1. Logo appears
 * 2. Circuit lines activate (SVG stroke-dashoffset)
 * 3. Logo glow intensifies + floating particles
 * 4. Gradient progress bar 0% -> 100% ("LOADING...")
 * 5. "LOADING COMPLETE" -> "WELCOME TO CYBER HUB" wave/dot-mesh -> fade out
 *
 * Total timeline: ~4.15s (capped under 4.5s), with an accessible Skip button.
 */
export function LoadingScreen({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [stage, setStage] = useState(1);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 37 + 11) % 92 + 4}%`,
        top: `${(idx * 53 + 17) % 82 + 8}%`,
        size: (idx % 3) + 2,
        delay: (idx % 5) * 0.15,
        isBlue: idx % 2 === 0
      })),
    []
  );

  useEffect(() => {
    if (prefersReduced) {
      setStage(5);
      setProgress(100);
      const quickTimer = setTimeout(() => {
        setExiting(true);
        setTimeout(() => onCompleteRef.current?.(), 200);
      }, 600);
      return () => clearTimeout(quickTimer);
    }

    const timers = [];
    timers.push(setTimeout(() => setStage(2), 600));
    timers.push(setTimeout(() => setStage(3), 1350));
    timers.push(setTimeout(() => setStage(4), 1950));

    let rafId;
    const progressTimer = setTimeout(() => {
      const start = performance.now();
      const duration = 1100;
      const tick = (now) => {
        const ratio = Math.min((now - start) / duration, 1);
        setProgress(Math.round(ratio * 100));
        if (ratio < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, 1950);
    timers.push(progressTimer);

    timers.push(
      setTimeout(() => {
        setProgress(100);
        setStage(5);
      }, 3100)
    );

    timers.push(setTimeout(() => setStage(6), 3480));

    timers.push(
      setTimeout(() => {
        setExiting(true);
      }, 4100)
    );
    timers.push(
      setTimeout(() => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        onCompleteRef.current?.();
      }, 4400)
    );

    return () => {
      timers.forEach(clearTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [prefersReduced]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading CYBER HUB Club experience"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-dark-panel px-4 text-on-dark select-none"
    >
      {/* React Bits subtle animated grid & HoloMosaic background (disabled on small screens for mobile perf) */}
      {!isMobile && (
        <div className="pointer-events-none absolute inset-0 opacity-75">
          <HoloMosaic
            color="#07111F"
            metalColor="#3B82F6"
            spectrum="cool"
            lightMode={false}
            tileSize={1.1}
            gap={0.08}
            scatter={0.3}
            tilt={0.35}
            saturation={0.15}
            intensity={1.15}
            ripple={0.6}
            glitter={0.75}
            sheen={0.7}
            grain={0.06}
            speed={0.45}
            opacity={0.45}
            intro={!prefersReduced}
            paused={prefersReduced}
            mouseInteraction={!prefersReduced}
            flipOnClick={false}
          />
          <div className="absolute inset-0 opacity-65">
            <Squares
              direction="diagonal"
              speed={0.35}
              squareSize={48}
              borderColor="rgba(59, 130, 246, 0.14)"
              hoverFillColor="rgba(57, 255, 20, 0.08)"
            />
          </div>
        </div>
      )}

      {/* Stage 3+ floating particles */}
      {stage >= 3 && stage < 6 && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: [0.15, 0.7, 0.15], y: [-6, 6, -6] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut'
              }}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`
              }}
              className={`absolute rounded-full ${
                p.isBlue
                  ? 'bg-dark-blue shadow-dark-blue-glow'
                  : 'bg-dark-green shadow-dark-green-glow'
              }`}
            />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {stage < 6 ? (
          /* ================= STAGES 1 - 5a: SHIELD + CIRCUITS + PROGRESS ================= */
          <motion.div
            key="loader-core"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
          >
            <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              {/* Stage 3 radial aura */}
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: stage >= 3 ? [0.45, 0.85, 0.45] : 0.12,
                  scale: stage >= 3 ? [0.96, 1.05, 0.96] : 0.9
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-3 rounded-full bg-gradient-to-r from-dark-blue/25 via-transparent to-dark-green/25 blur-2xl"
              />

              <motion.img
                src="/logo.png"
                alt="CYBER HUB Club Shield"
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter:
                    stage >= 3
                      ? 'drop-shadow(0 0 18px rgba(59,130,246,0.65)) drop-shadow(0 0 18px rgba(57,255,20,0.45))'
                      : 'drop-shadow(0 0 6px rgba(59,130,246,0.25))'
                }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="relative z-10 h-full w-full rounded-lg object-contain mix-blend-screen"
              />

              {/* SVG Circuit Lines & Arc Overlay (Stages 2+) */}
              <svg
                viewBox="0 0 260 260"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              >
                <defs>
                  <linearGradient id="arcGradTop" x1="50" y1="26" x2="205" y2="55" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#39FF14" />
                  </linearGradient>
                  <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <motion.path
                  d="M 68 58 A 82 82 0 0 1 186 46"
                  stroke="url(#arcGradTop)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#neonGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    stage >= 2
                      ? { pathLength: 1, opacity: stage >= 3 ? 0.95 : 0.7 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M 70 158 A 82 82 0 0 0 188 166"
                  stroke="url(#arcGradTop)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#neonGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    stage >= 2
                      ? { pathLength: 1, opacity: stage >= 3 ? 0.95 : 0.7 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.65, delay: 0.08, ease: 'easeInOut' }}
                />

                {[
                  'M 94 94 H 60 L 46 82 H 30',
                  'M 92 108 H 50 L 38 100 H 20',
                  'M 94 122 H 58 L 44 132 H 26',
                  'M 100 134 H 66 L 52 146 H 34'
                ].map((d, i) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="#3B82F6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#neonGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      stage >= 2
                        ? { pathLength: 1, opacity: stage >= 3 ? 0.9 : 0.65 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }}
                  />
                ))}

                {[
                  [26, 82],
                  [16, 100],
                  [22, 132],
                  [30, 146]
                ].map(([cx, cy], idx) => (
                  <motion.circle
                    key={`l-${cx}-${cy}`}
                    cx={cx}
                    cy={cy}
                    r="3.5"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    fill="#07111F"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={stage >= 2 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.35 + idx * 0.06 }}
                  />
                ))}

                <motion.path
                  d="M 152 56 A 64 64 0 0 1 154 166"
                  stroke="#39FF14"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  filter="url(#neonGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    stage >= 2
                      ? { pathLength: 1, opacity: stage >= 3 ? 0.95 : 0.7 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />
                {[
                  'M 176 74 L 194 60',
                  'M 190 92 L 214 82',
                  'M 194 114 L 222 114',
                  'M 186 138 L 210 150'
                ].map((d, i) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="#39FF14"
                    strokeWidth="2"
                    strokeLinecap="round"
                    filter="url(#neonGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      stage >= 2
                        ? { pathLength: 1, opacity: stage >= 3 ? 0.9 : 0.65 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.45, delay: 0.15 + i * 0.07 }}
                  />
                ))}
                {[
                  [198, 57],
                  [218, 80],
                  [227, 114],
                  [214, 152]
                ].map(([cx, cy], idx) => (
                  <motion.circle
                    key={`r-${cx}-${cy}`}
                    cx={cx}
                    cy={cy}
                    r="4"
                    stroke="#39FF14"
                    strokeWidth="2"
                    fill="#07111F"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={stage >= 2 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.38 + idx * 0.06 }}
                  />
                ))}
              </svg>
            </div>

            <div className="-mt-3 space-y-2">
              <h1 className="font-display text-2xl font-bold tracking-[0.14em] sm:text-3xl">
                <span className="text-dark-blue drop-shadow-[0_0_12px_rgba(59,130,246,0.65)]">
                  CYBER
                </span>{' '}
                <span className="text-dark-green drop-shadow-[0_0_12px_rgba(57,255,20,0.55)]">
                  HUB
                </span>
              </h1>
              <div className="flex items-center justify-center gap-3">
                <span className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-dark-blue sm:w-16" />
                <span className="font-mono text-xs tracking-[0.38em] text-dark-green">
                  CLUB
                </span>
                <span className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-dark-green sm:w-16" />
              </div>
              <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-on-dark/80 sm:text-xs">
                SECURE &bull; CONNECT &bull; INNOVATE &bull; TRANSFORM
              </p>
            </div>

            {/* Stage 4 & 5a: Progress bar */}
            <div className="mt-7 w-full max-w-xs sm:max-w-sm">
              <div className="mb-2 flex items-center justify-center">
                <span
                  className={`font-mono text-xs tracking-[0.22em] ${
                    stage >= 5 ? 'text-dark-green' : 'text-dark-blue'
                  }`}
                >
                  {stage >= 5 ? 'LOADING COMPLETE' : 'LOADING...'}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-lg border border-white/15 bg-black/40 p-0.5">
                <div
                  style={{
                    width: `${stage >= 4 ? progress : 0}%`,
                    background: 'linear-gradient(90deg, #3B82F6, #39FF14)'
                  }}
                  className="h-full rounded-lg shadow-dark-blue-glow transition-[width] duration-75"
                />
              </div>
              <p className="mt-2 font-mono text-xs font-semibold tracking-widest text-on-dark/80">
                {stage >= 4 ? `${progress}%` : '0%'}
              </p>
            </div>
          </motion.div>
        ) : (
          /* ================= STAGE 5b: WELCOME TO CYBER HUB WAVE SCREEN ================= */
          <motion.div
            key="loader-welcome"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center"
          >
            <svg
              viewBox="0 0 1200 600"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
            >
              <defs>
                <linearGradient id="waveBlue" x1="0" y1="300" x2="550" y2="550" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="waveGreen" x1="1200" y1="260" x2="650" y2="550" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#39FF14" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 18, 36, 54, 72].map((offset) => (
                <path
                  key={`wb-${offset}`}
                  d={`M -40 ${340 + offset} Q 220 ${260 + offset} 460 ${430 + offset * 0.4} T 920 ${540}`}
                  stroke="url(#waveBlue)"
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />
              ))}
              {[0, 18, 36, 54, 72].map((offset) => (
                <path
                  key={`wg-${offset}`}
                  d={`M 1240 ${300 + offset} Q 960 ${440 - offset * 0.4} 700 ${480 + offset * 0.3} T 280 ${560}`}
                  stroke="url(#waveGreen)"
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />
              ))}
            </svg>

            <div className="relative z-10 space-y-4 px-4">
              <p className="font-mono text-xs tracking-[0.35em] text-on-dark/80 sm:text-sm">
                WELCOME TO
              </p>
              <h2 className="font-display text-4xl font-extrabold tracking-[0.12em] sm:text-5xl md:text-6xl">
                <span className="text-dark-blue drop-shadow-[0_0_20px_rgba(59,130,246,0.65)]">
                  CYBER
                </span>{' '}
                <span className="text-dark-green drop-shadow-[0_0_20px_rgba(57,255,20,0.55)]">
                  HUB
                </span>
              </h2>
              <p className="font-mono text-xs tracking-[0.26em] text-on-dark/80 sm:text-sm">
                INNOVATE &bull; CONNECT &bull; TRANSFORM
              </p>

              <div className="mx-auto my-4 h-px w-64 bg-gradient-to-r from-transparent via-dark-blue to-transparent shadow-dark-blue-glow sm:w-80" />

              <p className="font-mono text-xs tracking-[0.24em] text-dark-green sm:text-sm">
                PREPARING EXPERIENCE...
              </p>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="flex flex-col items-center pt-4 text-dark-green"
                aria-hidden="true"
              >
                <ChevronDown className="h-5 w-5 -mb-2.5 opacity-75" />
                <ChevronDown className="h-5 w-5" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
