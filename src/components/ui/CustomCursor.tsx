import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';

type CursorMode = 'default' | 'interactive' | 'label' | 'drag' | 'external' | 'input';

const RING_RADIUS = 19;
const RING_CIRC = 2 * Math.PI * RING_RADIUS;
const IDLE_DELAY_MS = 2500;

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
}

/**
 * Checks whether the pointer sits over a large full-bleed dark/photo region
 * (Hero, Menu, Footer, Facilities) — never over light form surfaces or dropdowns.
 */
function isDarkBackdropSection(el: Element | null): boolean {
  if (!el) return false;

  // White/light form fields & dropdown lists inside the dark footer stay light-themed
  if (el.closest('[role="listbox"], form input, form textarea, form button[role="combobox"]')) {
    return false;
  }

  if (el.closest('[data-cursor-theme="dark"]')) return true;
  if (el.closest('#top, #facilities, #contact-section, footer')) return true;

  // Full-screen Menu dialog has a dark navy canvas
  const dialog = el.closest('dialog');
  if (dialog && dialog.id !== 'room-detail-dialog') {
    const parsed = parseRgb(window.getComputedStyle(dialog).backgroundColor);
    if (parsed && parsed[3] > 0.35) {
      return 0.299 * parsed[0] + 0.587 * parsed[1] + 0.114 * parsed[2] < 135;
    }
  }

  return false;
}

/**
 * 60fps Editorial Brand-Red Custom Cursor:
 * - Default: brand-red dot (white on dark full-bleed Hero/Menu/Footer/Facilities)
 *   with Velocity Squash & Stretch and a hairline Scroll Progress Ring (zero React re-renders).
 * - Idle fade: gently dims after 2.5s of stillness while reading.
 * - Interactive buttons/links (Option 1): smoothly shrinks & fades away so the button's own hover shines cleanly.
 * - Form inputs (`input`, `textarea`): crisp brand-red vertical caret (`|`) — visible even over white footer inputs.
 * - Contextual badges (`VIEW`/`XEM`, `READ`/`ĐỌC`, `COPY`/`COPIED`, `← →` drag, `↗` external): solid brand-red badge.
 * - Promotes to browser Top Layer (`popover="manual"`) only while a modal `<dialog>` is open.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const cursorRef = useRef<HTMLDivElement>(null);
  const stretchRef = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);

  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [inverted, setInverted] = useState(false);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [idle, setIdle] = useState(false);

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
    let idleTimer = 0;
    let activeLabel: string | null = null;
    let activeMode: CursorMode = 'default';
    let activeInverted = false;
    let isInside = false;

    const resetIdleTimer = () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      setIdle((prev) => (prev ? false : prev));
      idleTimer = window.setTimeout(() => {
        if (activeMode === 'default') setIdle(true);
      }, IDLE_DELAY_MS);
    };

    const updateScrollProgress = () => {
      if (!progressCircleRef.current) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressCircleRef.current.style.strokeDashoffset = String(RING_CIRC * (1 - progress));
    };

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

      const nextInverted = isDarkBackdropSection(el);

      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextMode !== activeMode) {
        activeMode = nextMode;
        setMode(nextMode);
        if (nextMode !== 'default' && stretchRef.current) {
          stretchRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
        }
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
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.48;
      curY += dy * 0.48;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }

      // Velocity Squash & Stretch only on the default dot (never distorts labels/icons)
      if (stretchRef.current) {
        if (activeMode === 'default') {
          const speed = Math.hypot(dx, dy);
          const stretch = Math.min(0.42, speed * 0.011);
          if (stretch > 0.01) {
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
            const sx = (1 + stretch).toFixed(3);
            const sy = (1 - stretch * 0.4).toFixed(3);
            stretchRef.current.style.transform = `rotate(${angle.toFixed(1)}deg) scale(${sx}, ${sy})`;
          } else {
            stretchRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
          }
        } else {
          stretchRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
        }
      }

      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }
        if (stretchRef.current) {
          stretchRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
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
      resetIdleTimer();
      updateHitTarget(e.target as Element | null);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        setPressed(true);
        resetIdleTimer();
      }
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        setPressed(false);
        window.requestAnimationFrame(() => {
          const under = document.elementFromPoint(lastClientX, lastClientY);
          updateHitTarget(under);
        });
      }
    };

    const onScroll = () => {
      updateScrollProgress();
      if (!isInside || scrollCheckRaf) return;
      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        const under = document.elementFromPoint(lastClientX, lastClientY);
        updateHitTarget(under);
      });
    };

    const onLeaveWindow = () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      setIdle(false);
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

    updateScrollProgress();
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
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    document.addEventListener('pointerleave', onLeaveWindow);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollCheckRaf) window.cancelAnimationFrame(scrollCheckRaf);
      if (idleTimer) window.clearTimeout(idleTimer);
      dialogObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollProgress);
      document.removeEventListener('pointerleave', onLeaveWindow);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || typeof document === 'undefined') return null;

  const isExpanded = mode === 'label' || mode === 'drag';
  const isDefault = mode === 'default';
  const showRing = active && isDefault;
  const ringStroke = inverted ? 'rgba(247, 249, 252, 0.9)' : '#d7182c';
  const ringTrack = inverted ? 'rgba(247, 249, 252, 0.22)' : 'rgba(215, 24, 44, 0.18)';

  // Form inputs always stay brand-red so the caret is crisp over white footer fields
  const shapeClasses =
    mode === 'input'
      ? 'h-6 w-[2.5px] rounded-full bg-brand-red'
      : isExpanded || mode === 'external'
        ? 'h-[68px] w-[68px] rounded-full bg-brand-red text-alabaster'
        : `h-[68px] w-[68px] rounded-full ${
            inverted ? 'bg-alabaster/92 text-brand-red' : 'bg-brand-red text-alabaster'
          }`;

  const scaleClass = !active
    ? 'scale-[0.3] opacity-0'
    : mode === 'interactive'
      ? 'scale-0 opacity-0'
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
            : pressed
              ? 'scale-[0.2] opacity-100'
              : idle
                ? 'scale-[0.24] opacity-55'
                : 'scale-[0.28] opacity-100';

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-auto top-0 left-0 z-[90] m-0 hidden overflow-visible border-0 bg-transparent p-0 will-change-transform lg:block"
    >
      {/* Hairline Scroll Progress Ring (visible in default mode, zero React re-renders) */}
      <svg
        viewBox="0 0 44 44"
        className={`pointer-events-none absolute top-0 left-0 h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 -rotate-90 transition-[scale,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showRing ? (idle ? 'scale-[0.88] opacity-40' : 'scale-100 opacity-100') : 'scale-[0.65] opacity-0'
        }`}
      >
        <circle
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke={ringTrack}
          strokeWidth="1.5"
        />
        <circle
          ref={progressCircleRef}
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke={ringStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray={RING_CIRC}
          strokeDashoffset={RING_CIRC}
        />
      </svg>

      {/* Velocity Squash & Stretch wrapper — centered strictly on (0,0) pointer tip */}
      <div
        ref={stretchRef}
        className="pointer-events-none absolute top-0 left-0 flex h-0 w-0 items-center justify-center will-change-transform"
      >
        <div
          className={`flex shrink-0 items-center justify-center whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.16em] transition-[scale,opacity,background-color,color,width,height] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${shapeClasses} ${scaleClass}`}
        >
          {mode === 'drag' ? (
            <MoveHorizontal className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
          ) : mode === 'external' ? (
            <ArrowUpRight className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
          ) : mode === 'label' ? (
            label ?? ''
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
