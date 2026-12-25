import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

type CursorMode = 'default' | 'solid-button' | 'disabled' | 'label' | 'external' | 'input' | 'iframe';

const IDLE_DELAY_MS = 2500;

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
}

/**
 * Checks whether the pointer sits over a large full-bleed dark/photo region
 * (Hero, Menu, Footer, Facilities) — never over light form fields, dropdowns, calendars, or light modals.
 */
function isDarkBackdropSection(el: Element | null): boolean {
  if (!el) return false;

  if (
    el.closest(
      '[data-cursor-theme="light"], [role="listbox"], [role="option"], form input, form textarea'
    )
  ) {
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
 * Detects ONLY genuine solid-filled action buttons (e.g. `Book stay`, `Reserve`, `Send inquiry`)
 * so the cursor fades out cleanly on them — while remaining visible on plain text links,
 * FAQ `<summary>` toggles, dropdown lists, and calendar pickers.
 */
function isSolidActionButton(el: Element | null): boolean {
  if (!el) return false;

  if (el.closest('[data-cursor-theme="light"], [role="listbox"], [role="option"], summary')) {
    return false;
  }

  const control = el.closest<HTMLElement>('button:not(:disabled), a[href]');
  if (!control) return false;

  const style = window.getComputedStyle(control);
  const bg = parseRgb(style.backgroundColor);
  return Boolean(bg && bg[3] > 0.65);
}

/**
 * 60fps Clean Editorial Brand-Red Custom Cursor:
 * - Cached hit-target check (only calls `getComputedStyle` when hovered element changes).
 * - Smooth GPU-only crossfade & scale morphing (zero width/height jumps, no ring/stretch).
 * - Default: crisp brand-red circle (alabaster on full-bleed dark Hero/Menu/Footer/Facilities).
 * - Solid filled buttons: smoothly fades out so the button's own hover state shines cleanly.
 * - Text links, FAQ summaries, dropdowns & calendars: cursor stays clearly visible.
 * - Disabled controls & past calendar dates: dims cleanly (`opacity-25`).
 * - Form inputs (`input`, `textarea`): crisp brand-red vertical caret (`|`).
 * - Contextual badges (`VIEW`/`XEM`, `READ`/`ĐỌC`, `DRAG`/`KÉO`, `COPY`/`COPIED`): 68px brand-red circle.
 * - External `target="_blank"` text links (excluding small icon share buttons): refined `ArrowUpRight` badge.
 * - `<iframe>` (Google Maps): hides custom cursor so native map pan/zoom cursor takes over seamlessly.
 * - Captures inner modal scrolls (`capture: true`) and hides during keyboard `Tab` navigation.
 * - Promotes to browser Top Layer (`popover="manual"`) only while a modal `<dialog>` is open.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const cursorRef = useRef<HTMLDivElement>(null);

  const [label, setLabel] = useState<string | null>(null);
  const [displayLabel, setDisplayLabel] = useState<string>('');
  const [mode, setMode] = useState<CursorMode>('default');
  const [inverted, setInverted] = useState(false);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [idle, setIdle] = useState(false);

  // Retain the last visible label during the shrink-out animation so text never pops out abruptly
  useEffect(() => {
    if (label) setDisplayLabel(label);
  }, [label]);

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
    let lastHitEl: Element | null = null;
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

    const updateHitTarget = (el: Element | null, force = false) => {
      if (!force && el === lastHitEl) {
        if (!rafId && isInside) {
          rafId = window.requestAnimationFrame(tick);
        }
        return;
      }
      lastHitEl = el;

      if (el?.closest('iframe')) {
        activeMode = 'iframe';
        activeLabel = null;
        setMode('iframe');
        setLabel(null);
        return;
      }

      const labelHit = el?.closest<HTMLElement>('[data-cursor-label]');
      const nextLabel = labelHit?.getAttribute('data-cursor-label') ?? null;

      let nextMode: CursorMode = 'default';
      if (nextLabel) {
        nextMode = 'label';
      } else if (
        el?.closest(
          'button:disabled, input:disabled, textarea:disabled, select:disabled, [aria-disabled="true"]'
        )
      ) {
        nextMode = 'disabled';
      } else if (
        el?.closest(
          'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea'
        )
      ) {
        nextMode = 'input';
      } else if (
        el?.closest('a[target="_blank"]:not([data-cursor-subtle])') &&
        !el?.closest('[data-cursor-theme="light"]')
      ) {
        nextMode = 'external';
      } else if (isSolidActionButton(el)) {
        nextMode = 'solid-button';
      }

      const nextInverted = isDarkBackdropSection(el);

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

      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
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
        // Double rAF so dynamic React state updates (e.g. COPY -> COPIED) reflect immediately
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const under = document.elementFromPoint(lastClientX, lastClientY);
            updateHitTarget(under, true);
          });
        });
      }
    };

    const onScroll = () => {
      if (!isInside || scrollCheckRaf) return;
      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        const under = document.elementFromPoint(lastClientX, lastClientY);
        updateHitTarget(under, true);
      });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && isInside) {
        isInside = false;
        setActive(false);
      }
    };

    const onLeaveWindow = () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      setIdle(false);
      lastHitEl = null;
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
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });
    document.addEventListener('pointerleave', onLeaveWindow);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollCheckRaf) window.cancelAnimationFrame(scrollCheckRaf);
      if (idleTimer) window.clearTimeout(idleTimer);
      dialogObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerleave', onLeaveWindow);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || typeof document === 'undefined') return null;

  const isLabel = mode === 'label';
  const isExternal = mode === 'external';
  const isInput = mode === 'input';
  const isHidden = !active || mode === 'solid-button' || isInput || mode === 'iframe';

  const circleColorClass =
    isLabel || isExternal
      ? 'bg-brand-red text-alabaster'
      : inverted
        ? 'bg-alabaster/92 text-brand-red'
        : 'bg-brand-red text-alabaster';

  const circleScaleClass = isHidden
    ? 'scale-0 opacity-0'
    : mode === 'disabled'
      ? 'scale-[0.2] opacity-25'
      : isLabel
        ? pressed
          ? 'scale-[0.86] opacity-100'
          : 'scale-100 opacity-100'
        : isExternal
          ? pressed
            ? 'scale-[0.46] opacity-100'
            : 'scale-[0.54] opacity-100'
          : pressed
            ? 'scale-[0.22] opacity-100'
            : idle
              ? 'scale-[0.26] opacity-55'
              : 'scale-[0.3] opacity-100';

  const caretClass = active && isInput ? 'scale-y-100 opacity-100' : 'scale-y-50 opacity-0';

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-auto top-0 left-0 z-[90] m-0 hidden overflow-visible border-0 bg-transparent p-0 will-change-transform lg:block"
    >
      {/* Primary Circle Layer (fixed 68px, pure GPU scale/opacity/color morphing) */}
      <div
        className={`relative flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-[11px] font-semibold uppercase tracking-[0.16em] transition-[scale,opacity,background-color,color] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          pressed ? 'duration-[140ms]' : 'duration-[320ms]'
        } ${circleColorClass} ${circleScaleClass}`}
      >
        {/* Label Layer (retains last text during shrink-out) */}
        <span
          className={`pointer-events-none absolute whitespace-nowrap transition-[opacity,scale] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isLabel ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}
        >
          {displayLabel}
        </span>

        {/* Refined External Link Icon Layer */}
        <ArrowUpRight
          className={`pointer-events-none absolute h-6 w-6 transition-[opacity,scale] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isExternal ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </div>

      {/* Dedicated Text Input Caret Layer (crossfades smoothly without width/height jump) */}
      <div
        className={`pointer-events-none absolute top-0 left-0 h-6 w-[2.5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red transition-[scale,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${caretClass}`}
      />
    </div>,
    document.body
  );
}
