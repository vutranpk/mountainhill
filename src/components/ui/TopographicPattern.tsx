import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { TOPO_RIDGE_EAST, TOPO_RIDGE_WEST } from './topoPaths';

export type TopographicVariant = 'east' | 'west';
export type TopographicPlacement = 'seam' | 'left-open' | 'header';

interface TopographicPatternProps {
  /** Select ridge composition so consecutive bridges feel distinct. */
  variant?: TopographicVariant;
  /** Single unbroken placement anchored strictly in border-free whitespace. */
  placement?: TopographicPlacement;
  /** Vertical counter-parallax travel in px (default 58px opposite to scroll). */
  parallaxY?: number;
  className?: string;
}

const PLACEMENT_CLASSES: Record<TopographicPlacement, string> = {
  /**
   * Single continuous unbroken SVG centered across a section seam (`#about ↔ #rooms`).
   * Fades softly at top/bottom inside its own wrapper — zero hard cut lines, zero split pieces.
   */
  seam:
    'inset-x-0 h-[920px] sm:h-[1080px] w-full [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.88)_22%,rgba(0,0,0,0.88)_78%,transparent_100%)]',
  /**
   * Strictly confined to the open left whitespace (`<= 42%` width) so contours
   * stay completely clear of right-hand bordered lists / FAQ accordions.
   */
  'left-open':
    'left-0 h-[700px] w-full sm:w-[46%] lg:w-[42%] [mask-image:radial-gradient(ellipse_92%_78%_at_18%_50%,black_0%,rgba(0,0,0,0.65)_48%,transparent_88%)]',
  /**
   * Subpage open header wash fading softly down above page content.
   */
  header:
    'inset-x-0 top-0 h-[480px] w-full [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.7)_44%,transparent_100%)]',
};

/**
 * Pure inline SVG topographic contour lines inspired by Son La's 1,050m highlands.
 * Rendered as ONE single continuous unbroken SVG per bridge (never split across two sections)
 * with GPU-only counter-parallax opposing vertical scroll and horizontal swipe/drag.
 */
export function TopographicPattern({
  variant = 'east',
  placement = 'seam',
  parallaxY = 58,
  className = '',
}: TopographicPatternProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const paths = variant === 'west' ? TOPO_RIDGE_WEST : TOPO_RIDGE_EAST;

  // Scroll parallax: as page scrolls DOWN, contours drift UP (-y); scrolling UP drifts DOWN (+y).
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.28,
    restDelta: 0.0005,
  });

  // Scroll parallax: scrolling DOWN moves contours UP (-y); scrolling UP moves contours DOWN (+y).
  const scrollDriftY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [parallaxY, -parallaxY]
  );
  const driftXRange = variant === 'east' ? [26, -26] : [-26, 26];
  const scrollDriftX = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : driftXRange
  );

  // Horizontal swipe / drag counter-parallax (passive listeners, springs back to 0 on release).
  const rawSwipeX = useMotionValue(0);
  const swipeX = useSpring(rawSwipeX, {
    stiffness: 145,
    damping: 24,
    mass: 0.35,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;

    let dragging = false;
    let startX = 0;

    const handlePointerDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      rawSwipeX.set(Math.max(-34, Math.min(34, -dx * 0.24)));
    };
    const handlePointerEnd = () => {
      dragging = false;
      rawSwipeX.set(0);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      rawSwipeX.set(Math.max(-34, Math.min(34, -dx * 0.26)));
    };
    const handleTouchEnd = () => {
      rawSwipeX.set(0);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerEnd, { passive: true });
    window.addEventListener('pointercancel', handlePointerEnd, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [prefersReducedMotion, rawSwipeX]);

  const combinedX = useTransform([scrollDriftX, swipeX], ([sx, wx]: number[]) => sx + wx);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 overflow-hidden select-none text-arabica ${PLACEMENT_CLASSES[placement]} ${className}`}
    >
      <motion.svg
        viewBox="0 0 1200 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{
          y: scrollDriftY,
          x: combinedX,
          scale: 1.12,
        }}
        className="h-full w-full will-change-transform"
      >
        {paths.map((item, idx) => (
          <path
            key={idx}
            d={item.d}
            stroke="currentColor"
            strokeWidth={item.index ? 1.25 : 0.85}
            strokeOpacity={item.index ? 0.13 : 0.075}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </motion.svg>
    </div>
  );
}
