import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';

/**
 * 60fps Zero-Re-Render Custom Cursor:
 * - Always follows the mouse smoothly on desktop as a subtle small dot/circle (NO text).
 * - Smoothly expands to the 64px frosted badge with `VIEW` / `XEM` text over `[data-cursor-label]`.
 * - Pure GPU `transform: translate3d()` + `scale` (ZERO React re-renders during mouse movement).
 * - Automatically disabled on touch devices / `< 1024px` and reduced motion.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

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
    let isInside = false;

    const updateHitLabel = (el: Element | null) => {
      const hit = el?.closest<HTMLElement>('[data-cursor-label]');
      const nextLabel = hit?.getAttribute('data-cursor-label') ?? null;

      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        setLabel(nextLabel);
      }

      if (!rafId && isInside) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      curX += (targetX - curX) * 0.48;
      curY += (targetY - curY) * 0.48;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!isInside) {
        isInside = true;
        curX = e.clientX;
        curY = e.clientY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }
        setActive(true);
      }
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      targetX = e.clientX;
      targetY = e.clientY;
      updateHitLabel(e.target as Element | null);
    };

    const onScroll = () => {
      if (!isInside || scrollCheckRaf) return;
      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        const under = document.elementFromPoint(lastClientX, lastClientY);
        updateHitLabel(under);
      });
    };

    const onLeaveWindow = () => {
      if (isInside) {
        isInside = false;
        setActive(false);
      }
      if (activeLabel !== null) {
        activeLabel = null;
        setLabel(null);
      }
    };

    // Promote cursor into the browser Top Layer so it stays visible above modal <dialog> overlays (Menu, Room modal, etc.)
    const promoteToTopLayer = () => {
      const el = cursorRef.current as (HTMLDivElement & {
        matches: (s: string) => boolean;
        showPopover?: () => void;
        hidePopover?: () => void;
      }) | null;
      if (!el || typeof el.showPopover !== 'function') return;
      try {
        if (el.matches(':popover-open')) {
          el.hidePopover?.();
        }
        el.showPopover();
      } catch {
        // Fallback silently on browsers without Popover API
      }
    };

    promoteToTopLayer();

    const dialogObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (
          m.type === 'attributes' &&
          m.target instanceof HTMLDialogElement &&
          m.target.open
        ) {
          // Re-promote after the newly opened dialog enters the Top Layer
          window.requestAnimationFrame(promoteToTopLayer);
          break;
        }
      }
    });
    dialogObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['open'],
      subtree: true,
    });

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeaveWindow);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollCheckRaf) window.cancelAnimationFrame(scrollCheckRaf);
      dialogObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeaveWindow);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={cursorRef}
      popover="manual"
      aria-hidden="true"
      className="pointer-events-none fixed inset-auto top-0 left-0 z-[90] m-0 hidden overflow-visible border-0 bg-transparent p-0 will-change-transform lg:block"
    >
      <div
        className={`flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-red whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-[scale,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !active
            ? 'scale-[0.34] opacity-0'
            : label
              ? 'scale-100 opacity-100'
              : 'scale-[0.34] opacity-100'
        }`}
      >
        {label ?? ''}
      </div>
    </div>,
    document.body
  );
}
