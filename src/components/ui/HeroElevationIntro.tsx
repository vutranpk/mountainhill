import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TOPO_RIDGE_EAST } from './topoPaths';
import type { Locale } from '../../data/types';

interface HeroElevationIntroProps {
  locale: Locale;
  onComplete: () => void;
}

const TARGET_ELEVATION = 1050;
const COUNT_DURATION_MS = 1950;
const HOLD_AFTER_COUNT_MS = 550;

/**
 * Elevation Contour Intro Overlay (Option B):
 * - Reuses the complete, unbroken `TOPO_RIDGE_EAST` contour map (all ridge lines + closed peaks).
 * - Uses a smooth GPU radial `clipPath` wave expanding outward from the center `1,050m` altimeter
 *   so every contour line is 100% seamless edge-to-edge (zero mid-air broken `pathLength` cuts).
 * - Opens upward via `clipPath: inset(0% 0% 100% 0%)` revealing the Hero sanctuary underneath.
 * - Unmounts completely once finished so ZERO layers or listeners remain in the DOM.
 */
export function HeroElevationIntro({ locale, onComplete }: HeroElevationIntroProps) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<'draw' | 'reveal'>('draw');

  useEffect(() => {
    let rafId = 0;
    let holdTimer = 0;
    let cancelled = false;
    let start = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      if (start === 0) start = now;
      const t = Math.min(1, (now - start) / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3.2);
      const val = Math.round(eased * TARGET_ELEVATION);
      if (numberRef.current) {
        numberRef.current.textContent = `${val.toLocaleString('en-US')}m`;
      }
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        // Hold clearly on 1,050m with full unbroken contours BEFORE lifting the curtain
        holdTimer = window.setTimeout(() => {
          if (!cancelled) setPhase('reveal');
        }, HOLD_AFTER_COUNT_MS);
      }
    };

    // Wait 2 painted frames so initial hydration never eats the start of the intro
    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{
        clipPath: phase === 'reveal' ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
      }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase === 'reveal') {
          onComplete();
        }
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-arabica-deep text-alabaster pointer-events-none"
    >
      {/* Complete, unbroken Topographic Contour Map revealed by expanding radial wave */}
      <motion.div
        initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.9, scale: 1.02 }}
        animate={{
          clipPath: 'circle(85% at 50% 50%)',
          opacity: phase === 'reveal' ? 0.22 : 0.95,
          scale: phase === 'reveal' ? 1.08 : 1.02,
        }}
        transition={{
          clipPath: { duration: 2.1, ease: [0.25, 0.1, 0.25, 1] },
          scale: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        }}
        className="absolute inset-0 will-change-transform"
      >
        <svg
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {TOPO_RIDGE_EAST.map((path, idx) => (
            <path
              key={idx}
              d={path.d}
              fill="none"
              stroke="#FAFAFA"
              strokeOpacity={path.index ? 0.28 : 0.14}
              strokeWidth={path.index ? 1.15 : 0.8}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </motion.div>

      {/* Center Editorial Elevation Altimeter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: phase === 'reveal' ? 0 : 1,
          y: phase === 'reveal' ? -14 : 0,
        }}
        transition={{ duration: phase === 'reveal' ? 0.42 : 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center will-change-transform"
      >
        <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-alabaster/62">
          {locale === 'vi' ? 'MOUNTAIN HILL - SƠN LA' : 'MOUNTAIN HILL - SON LA'}
        </p>

        <span
          ref={numberRef}
          className="mt-2 font-display text-[clamp(2.8rem,7vw,5rem)] font-bold leading-none tracking-[-0.03em] text-alabaster tabular-nums"
        >
          0m
        </span>

        <div className="mt-4 h-[2px] w-28 overflow-hidden bg-alabaster/16">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.95, ease: [0.25, 0.1, 0.25, 1] }}
            className="h-full w-full origin-left bg-brand-red"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
