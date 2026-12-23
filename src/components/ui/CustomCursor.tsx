import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';

/**
 * 60fps Zero-Re-Render Custom Text Cursor (Image 2 style, NO icon):
 * - Listens for `pointermove` across elements with `[data-cursor-label]`.
 * - Updates position purely via GPU `transform: translate3d()` on a DOM ref
 *   (ZERO React state updates while moving the mouse!).
 * - Automatically disabled on touch devices / `< 1024px` and reduced motion.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    let targetX = -200;
    let targetY = -200;
    let lastClientX = -200;
    let lastClientY = -200;
    let curX = -200;
    let curY = -200;
    let rafId = 0;
    let scrollCheckRaf = 0;
    let activeLabel: string | null = null;

    const updateHitLabel = (el: Element | null) => {
      const hit = el?.closest<HTMLElement>('[data-cursor-label]');
      const nextLabel = hit?.getAttribute('data-cursor-label') ?? null;

      if (nextLabel !== activeLabel) {
        const wasHidden = activeLabel === null;
        activeLabel = nextLabel;
        setLabel(nextLabel);
        if (wasHidden && nextLabel) {
          curX = targetX;
          curY = targetY;
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
          }
        }
      }

      if (!rafId && nextLabel) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      // Center the badge directly under the pointer so it cleanly replaces the OS cursor
      targetX = e.clientX;
      targetY = e.clientY;
      updateHitLabel(e.target as Element | null);
    };

    // Re-check element under stationary pointer while scrolling (prevents stuck cursor across sections)
    const onScroll = () => {
      if (activeLabel === null || scrollCheckRaf) return;
      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        const under = document.elementFromPoint(lastClientX, lastClientY);
        updateHitLabel(under);
      });
    };

    const onLeaveWindow = () => {
      if (activeLabel !== null) {
        activeLabel = null;
        setLabel(null);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeaveWindow);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollCheckRaf) window.cancelAnimationFrame(scrollCheckRaf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeaveWindow);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden will-change-transform lg:block"
    >
      <div
        className={`flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-arabica-deep/50 backdrop-blur-md whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-[scale,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          label ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        {label ?? ''}
      </div>
    </div>,
    document.body
  );
}
