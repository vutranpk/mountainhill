import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';

type CursorMode = 'default' | 'interactive' | 'label' | 'drag';

/**
 * 60fps Zero-Re-Render Custom Cursor:
 * - Uses `mix-blend-difference` + `bg-alabaster` on the page layer for adaptive light/dark contrast.
 * - Promotes to the browser Top Layer (`popover="manual"`) ONLY while a modal `<dialog>` is open,
 *   so blending works natively on the page AND the cursor never hides behind the Menu / Room modal.
 * - Contextual states:
 *   - `data-cursor-label`: expands to 68px badge (`VIEW`/`XEM`, `READ`/`ĐỌC`, etc.)
 *   - `data-cursor-type="drag"`: expands to 68px badge with bidirectional arrow icon (`MoveHorizontal`)
 *   - interactive elements (`a, button, summary, [role="button"]`): subtle scale pulse
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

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
    let activeMode: CursorMode = 'default';
    let isInside = false;

    const updateHitTarget = (el: Element | null) => {
      const labelHit = el?.closest<HTMLElement>('[data-cursor-label]');
      const nextLabel = labelHit?.getAttribute('data-cursor-label') ?? null;

      let nextMode: CursorMode = 'default';
      if (nextLabel) {
        nextMode = 'label';
      } else if (el?.closest('[data-cursor-type="drag"]')) {
        nextMode = 'drag';
      } else if (el?.closest('a[href], button:not(:disabled), summary, [role="button"]')) {
        nextMode = 'interactive';
      }

      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextMode !== activeMode) {
        activeMode = nextMode;
        setMode(nextMode);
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
      updateHitTarget(e.target as Element | null);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setPressed(true);
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setPressed(false);
    };

    const onScroll = () => {
      if (!isInside || scrollCheckRaf) return;
      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        const under = document.elementFromPoint(lastClientX, lastClientY);
        updateHitTarget(under);
      });
    };

    const onLeaveWindow = () => {
      if (isInside) {
        isInside = false;
        setActive(false);
      }
      setPressed(false);
      if (activeLabel !== null) {
        activeLabel = null;
        setLabel(null);
      }
      if (activeMode !== 'default') {
        activeMode = 'default';
        setMode('default');
      }
    };

    // Only promote into Top Layer while a modal <dialog> is open, so `mix-blend-difference`
    // blends natively with the page background everywhere else AND stays visible above Menu/Modal.
    const syncTopLayer = () => {
      const el = cursorRef.current as (HTMLDivElement & {
        matches: (s: string) => boolean;
        showPopover?: () => void;
        hidePopover?: () => void;
      }) | null;
      if (!el || typeof el.showPopover !== 'function') return;

      const hasOpenDialog = Boolean(document.querySelector('dialog[open]'));
      try {
        if (hasOpenDialog) {
          el.setAttribute('popover', 'manual');
          if (el.matches(':popover-open')) {
            el.hidePopover?.();
          }
          el.showPopover();
        } else {
          if (el.matches(':popover-open')) {
            el.hidePopover?.();
          }
          el.removeAttribute('popover');
        }
      } catch {
        // Fallback silently on browsers without Popover API
      }
    };

    syncTopLayer();

    const dialogObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.target instanceof HTMLDialogElement) {
          window.requestAnimationFrame(syncTopLayer);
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
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeaveWindow);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollCheckRaf) window.cancelAnimationFrame(scrollCheckRaf);
      dialogObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeaveWindow);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || typeof document === 'undefined') return null;

  const isExpanded = mode === 'label' || mode === 'drag';
  const scaleClass = !active
    ? 'scale-[0.3] opacity-0'
    : isExpanded
      ? pressed
        ? 'scale-[0.86] opacity-100'
        : 'scale-100 opacity-100'
      : mode === 'interactive'
        ? pressed
          ? 'scale-[0.42] opacity-100'
          : 'scale-[0.55] opacity-100'
        : pressed
          ? 'scale-[0.24] opacity-100'
          : 'scale-[0.3] opacity-100';

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-auto top-0 left-0 z-[90] m-0 hidden overflow-visible border-0 bg-transparent p-0 mix-blend-difference will-change-transform lg:block"
    >
      <div
        className={`flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-alabaster whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-arabica transition-[scale,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${scaleClass}`}
      >
        {mode === 'drag' ? (
          <MoveHorizontal className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        ) : mode === 'label' ? (
          label ?? ''
        ) : null}
      </div>
    </div>,
    document.body
  );
}
