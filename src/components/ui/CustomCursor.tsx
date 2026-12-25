import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';

type CursorMode = 'default' | 'interactive' | 'label' | 'drag' | 'external' | 'input';

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
}

/**
 * Checks whether the surface immediately under the pointer is dark or brand-red,
 * so the dot smoothly flips between brand-red (on light/white) and alabaster white (on dark/red).
 */
function isDarkOrRedSurface(el: Element | null): boolean {
  if (!el) return false;

  // Explicit dark/photo regions in Mountain Hill layout
  if (el.closest('[data-cursor-theme="dark"]')) return true;

  let node: Element | null = el;
  while (node && node !== document.documentElement) {
    // Elements inside an open modal dialog's dark backdrop / menu
    if (node.tagName === 'DIALOG' && node.id !== 'room-detail-dialog') {
      const style = window.getComputedStyle(node);
      const parsed = parseRgb(style.backgroundColor);
      if (parsed && parsed[3] > 0.35) {
        const lum = 0.299 * parsed[0] + 0.587 * parsed[1] + 0.114 * parsed[2];
        return lum < 135 || (parsed[0] > 165 && parsed[1] < 80 && parsed[2] < 90);
      }
    }

    const bg = window.getComputedStyle(node).backgroundColor;
    const rgba = parseRgb(bg);
    if (rgba && rgba[3] > 0.35) {
      const [r, g, b] = rgba;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const isRed = r > 165 && g < 80 && b < 90;
      return lum < 135 || isRed;
    }

    node = node.parentElement;
  }

  // Fallback for transparent areas over full-bleed photo sections (Hero, Footer, Facilities)
  if (el.closest('#top, #facilities, #contact-section, footer')) return true;
  return false;
}

/**
 * 60fps Brand-Red Custom Cursor with Smart Surface Inversion & Contextual Modes:
 * - True brand-red (`bg-brand-red text-alabaster`) on light/white surfaces.
 * - Automatically flips to alabaster white (`bg-alabaster text-brand-red`) over dark/red surfaces
 *   (Hero, Menu, Footer, dark/red buttons).
 * - Contextual modes:
 *   - `data-cursor-label`: 68px badge (`VIEW`/`XEM`, `READ`/`ĐỌC`, `COPY`/`COPIED`)
 *   - `data-cursor-type="drag"`: 68px badge with bidirectional arrow icon (`MoveHorizontal`)
 *   - external links (`target="_blank"`, `tel:`, `mailto:`): compact badge with `ArrowUpRight`
 *   - form fields (`input`, `textarea`, `select`): thin vertical text caret (`|`)
 *   - interactive elements (`a, button, summary, [role="button"]`): subtle scale pulse
 * - Promotes to Top Layer (`popover="manual"`) only while a modal `<dialog>` is open.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [inverted, setInverted] = useState(false);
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
    let activeInverted = false;
    let isInside = false;

    const updateHitTarget = (el: Element | null) => {
      const labelHit = el?.closest<HTMLElement>('[data-cursor-label]');
      const nextLabel = labelHit?.getAttribute('data-cursor-label') ?? null;

      let nextMode: CursorMode = 'default';
      if (nextLabel) {
        nextMode = 'label';
      } else if (el?.closest('[data-cursor-type="drag"]')) {
        nextMode = 'drag';
      } else if (el?.closest('input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea')) {
        nextMode = 'input';
      } else if (el?.closest('a[target="_blank"], a[href^="mailto:"], a[href^="tel:"]')) {
        nextMode = 'external';
      } else if (el?.closest('a[href], button:not(:disabled), select, summary, [role="button"]')) {
        nextMode = 'interactive';
      }

      const nextInverted = isDarkOrRedSurface(el);

      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextMode !== activeMode) {
        activeMode = nextMode;
        setMode(nextMode);
      }
      if (nextInverted !== activeInverted) {
        activeInverted = nextInverted;
        setInverted(nextInverted);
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
      if (e.pointerType === 'mouse') {
        setPressed(false);
        // Re-check dynamic attributes (e.g., COPY -> COPIED) immediately after click
        window.requestAnimationFrame(() => {
          const under = document.elementFromPoint(lastClientX, lastClientY);
          updateHitTarget(under);
        });
      }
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
  // Expanded action badges stay brand-red for strong focal clarity unless directly over a dark/red button
  const useInvertedColors = mode === 'external' || mode === 'interactive' || mode === 'default'
    ? inverted
    : false;

  const colorClasses = useInvertedColors
    ? 'bg-alabaster text-brand-red'
    : 'bg-brand-red text-alabaster';

  const shapeClasses = mode === 'input'
    ? `h-6 w-[2.5px] rounded-full ${inverted ? 'bg-alabaster' : 'bg-brand-red'}`
    : `h-[68px] w-[68px] rounded-full ${colorClasses}`;

  const scaleClass = !active
    ? 'scale-[0.3] opacity-0'
    : mode === 'input'
      ? 'scale-100 opacity-100'
      : isExpanded
        ? pressed
          ? 'scale-[0.86] opacity-100'
          : 'scale-100 opacity-100'
        : mode === 'external'
          ? pressed
            ? 'scale-[0.58] opacity-100'
            : 'scale-[0.68] opacity-100'
          : mode === 'interactive'
            ? pressed
              ? 'scale-[0.42] opacity-100'
              : 'scale-[0.52] opacity-100'
            : pressed
              ? 'scale-[0.24] opacity-100'
              : 'scale-[0.3] opacity-100';

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-auto top-0 left-0 z-[90] m-0 hidden overflow-visible border-0 bg-transparent p-0 will-change-transform lg:block"
    >
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.16em] transition-[scale,opacity,background-color,color,width,height] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${shapeClasses} ${scaleClass}`}
      >
        {mode === 'drag' ? (
          <MoveHorizontal className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        ) : mode === 'external' ? (
          <ArrowUpRight className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
        ) : mode === 'label' ? (
          label ?? ''
        ) : null}
      </div>
    </div>,
    document.body
  );
}
