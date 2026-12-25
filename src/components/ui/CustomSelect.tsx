import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, X } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  ariaLabel: string;
  direction?: 'up' | 'down';
  className?: string;
}

/**
 * Polished accessible custom dropdown with smooth slide-up / reverse slide-down choreography:
 * - Desktop (`>= 640px`): floating menu with subtle vertical slide + opacity.
 * - Mobile (`< 640px`): tactile bottom-sheet picker rendered in portal (`z-[80]`) sliding cleanly from bottom.
 */
export function CustomSelect({
  value,
  onChange,
  options,
  ariaLabel,
  direction = 'down',
  className = '',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (open) {
      setRendered(true);
      setVisible(false);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    setVisible(false);
    timerRef.current = window.setTimeout(() => setRendered(false), 280);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (window.innerWidth >= 640 && !rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const menuPosition =
    direction === 'up' ? 'bottom-full mb-2 origin-bottom' : 'top-full mt-2 origin-top';

  return (
    <div ref={rootRef} data-cursor-theme="light" className={`relative w-full ${className}`.trim()}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-alabaster/30 bg-alabaster/92 px-4 text-left font-sans text-[13.5px] font-medium text-arabica backdrop-blur-md outline-none transition-colors hover:bg-alabaster focus-visible:border-alabaster focus-visible:bg-alabaster cursor-pointer"
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-arabica/70 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      {rendered && (
        <>
          {/* Desktop (>= 640px): Floating Popover with smooth slide & fade */}
          <ul
            role="listbox"
            aria-label={ariaLabel}
            className={`absolute left-0 right-0 z-50 hidden max-h-[420px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-xl border border-arabica/10 bg-alabaster p-1.5 text-arabica shadow-[0_14px_40px_rgba(7,14,26,0.22)] transition-[transform,opacity] will-change-[transform,opacity] motion-reduce:transition-none sm:block ${menuPosition} ${
              visible
                ? 'translate-y-0 opacity-100 duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                : 'translate-y-2.5 opacity-0 duration-[200ms] ease-[cubic-bezier(0.7,0,0.3,1)]'
            }`}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left font-sans text-[13.5px] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sand font-semibold text-arabica'
                        : 'text-arabica/85 hover:bg-sand/70 hover:text-arabica'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-brand-red"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile (< 640px): Tactile Bottom-Sheet with smooth slide-up & reverse slide-down */}
          {typeof document !== 'undefined' &&
            createPortal(
              <div className="fixed inset-0 z-[80] flex flex-col justify-end sm:hidden">
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className={`absolute inset-0 bg-arabica-deep/65 backdrop-blur-sm transition-opacity duration-250 cursor-pointer motion-reduce:transition-none ${
                    visible ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div
                  className={`relative z-10 w-full rounded-t-2xl bg-alabaster px-4 pt-3 pb-7 text-arabica shadow-[0_-16px_48px_rgba(7,14,26,0.28)] transition-transform will-change-transform motion-reduce:transition-none ${
                    visible
                      ? 'translate-y-0 duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                      : 'translate-y-full duration-[250ms] ease-[cubic-bezier(0.7,0,0.3,1)]'
                  }`}
                >
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-arabica/15" aria-hidden="true" />
                  <div className="flex items-center justify-between border-b border-arabica/10 px-1 pb-3">
                    <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-umber">
                      {ariaLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sand text-arabica cursor-pointer"
                    >
                      <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </div>

                  <ul role="listbox" aria-label={ariaLabel} className="mt-2 max-h-[50dvh] space-y-1 overflow-y-auto">
                    {options.map((opt) => {
                      const isSelected = opt.value === value;
                      return (
                        <li key={opt.value} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            onClick={() => {
                              onChange(opt.value);
                              setOpen(false);
                            }}
                            className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left font-sans text-[14.5px] transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-sand font-semibold text-arabica'
                                : 'text-arabica/85 active:bg-sand/80'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isSelected && (
                              <Check
                                className="h-4 w-4 shrink-0 text-brand-red"
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>,
              document.body
            )}
        </>
      )}
    </div>
  );
}
