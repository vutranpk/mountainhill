import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Locale } from '../../data/types';

interface DateRangePickerProps {
  checkIn: string;
  checkOut: string;
  onChange: (next: { checkIn: string; checkOut: string }) => void;
  locale: Locale;
}

const WEEKDAYS_EN = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const WEEKDAYS_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatShort(iso: string, locale: Locale): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  if (locale === 'vi') return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}`;
  return `${d} ${MONTHS_EN[m - 1].slice(0, 3)}`;
}

function diffNights(a: string, b: string): number {
  if (!a || !b) return 0;
  const ms = new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime();
  return Math.max(0, Math.round(ms / 86400000));
}

/**
 * Custom Accessible Date-Range Picker replacing OS-default `<input type="date">`:
 * - Desktop (`>= 640px`): clean floating popover opening upward (`bottom-full mb-2`).
 * - Mobile (`< 640px`): tactile bottom-sheet picker rendered in portal at `z-[80]` above header & footer.
 */
export function DateRangePicker({ checkIn, checkOut, onChange, locale }: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);
  const todayIso = useMemo(() => toIso(new Date()), []);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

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
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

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

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;

  const cells: Array<string | null> = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(toIso(new Date(year, month, d)));
  }

  const handleDayClick = (iso: string) => {
    if (iso < todayIso) return;
    if (!checkIn || (checkIn && checkOut)) {
      onChange({ checkIn: iso, checkOut: '' });
      return;
    }
    if (iso <= checkIn) {
      onChange({ checkIn: iso, checkOut: '' });
      return;
    }
    onChange({ checkIn, checkOut: iso });
  };

  const monthTitle =
    locale === 'vi' ? `Tháng ${month + 1}, ${year}` : `${MONTHS_EN[month]} ${year}`;
  const weekdays = locale === 'vi' ? WEEKDAYS_VI : WEEKDAYS_EN;
  const nights = diffNights(checkIn, checkOut);

  const calendarBody = (
    <>
      {/* Month Header */}
      <div className="flex items-center justify-between px-1 pb-3">
        <button
          type="button"
          onClick={() => setViewMonth(new Date(year, month - 1, 1))}
          aria-label={locale === 'vi' ? 'Tháng trước' : 'Previous month'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-arabica transition-colors hover:bg-sand cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <span className="font-display text-[15px] font-bold text-arabica">{monthTitle}</span>
        <button
          type="button"
          onClick={() => setViewMonth(new Date(year, month + 1, 1))}
          aria-label={locale === 'vi' ? 'Tháng sau' : 'Next month'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-arabica transition-colors hover:bg-sand cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 pb-1 text-center">
        {weekdays.map((wd) => (
          <span
            key={wd}
            className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-umber"
          >
            {wd}
          </span>
        ))}
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((iso, idx) => {
          if (!iso) return <span key={`empty-${idx}`} />;
          const dayNum = Number(iso.split('-')[2]);
          const isPast = iso < todayIso;
          const isStart = iso === checkIn;
          const isEnd = iso === checkOut;
          const inRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);

          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => handleDayClick(iso)}
              className={`flex h-10 w-full items-center justify-center font-sans text-[13px] tabular-nums transition-colors sm:h-9 ${
                isPast
                  ? 'cursor-not-allowed text-umber/35'
                  : isStart || isEnd
                    ? 'cursor-pointer rounded-lg bg-arabica font-semibold text-alabaster'
                    : inRange
                      ? 'cursor-pointer bg-sand font-medium text-arabica'
                      : 'cursor-pointer rounded-lg text-arabica hover:bg-sand/80'
              }`}
            >
              {dayNum}
            </button>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="mt-3 flex items-center justify-between border-t border-arabica/10 pt-3">
        <button
          type="button"
          onClick={() => onChange({ checkIn: '', checkOut: '' })}
          className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-umber hover:text-arabica cursor-pointer"
        >
          {locale === 'vi' ? 'Xóa ngày' : 'Clear'}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="inline-flex h-9 items-center justify-center rounded-lg bg-arabica px-4 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-alabaster transition-colors hover:bg-brand-red cursor-pointer"
        >
          {locale === 'vi' ? 'Xong' : 'Done'}
        </button>
      </div>
    </>
  );

  return (
    <div ref={rootRef} data-cursor-theme="light" className="relative w-full">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-alabaster/30 bg-alabaster/92 px-4 text-left backdrop-blur-md outline-none transition-colors hover:bg-alabaster focus-visible:border-alabaster focus-visible:bg-alabaster cursor-pointer"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Calendar className="h-4 w-4 shrink-0 text-arabica/70" strokeWidth={1.7} aria-hidden="true" />
          <div className="flex min-w-0 items-center gap-2 font-sans text-[13.5px]">
            <span className={checkIn ? 'font-semibold text-arabica' : 'text-umber/80'}>
              {checkIn ? formatShort(checkIn, locale) : locale === 'vi' ? 'Nhận phòng' : 'Check-in'}
            </span>
            <span className="text-umber/50" aria-hidden="true">→</span>
            <span className={checkOut ? 'font-semibold text-arabica' : 'text-umber/80'}>
              {checkOut ? formatShort(checkOut, locale) : locale === 'vi' ? 'Trả phòng' : 'Check-out'}
            </span>
          </div>
        </div>

        {nights > 0 && (
          <span className="shrink-0 rounded-md bg-sand px-2 py-0.5 font-sans text-[11px] font-semibold text-arabica tabular-nums">
            {locale === 'vi' ? `${nights} đêm` : `${nights}n`}
          </span>
        )}
      </button>

      {rendered && (
        <>
          {/* Desktop (>= 640px): Floating Calendar Popover with smooth slide & fade */}
          <div
            role="dialog"
            aria-label={locale === 'vi' ? 'Chọn ngày lưu trú' : 'Select stay dates'}
            className={`absolute top-full left-0 z-50 mt-2 hidden w-[320px] origin-top rounded-xl border border-arabica/10 bg-alabaster p-4 text-arabica shadow-[0_18px_50px_rgba(7,14,26,0.24)] transition-[transform,opacity] will-change-[transform,opacity] motion-reduce:transition-none sm:block ${
              visible
                ? 'translate-y-0 opacity-100 duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                : 'translate-y-3 opacity-0 duration-[220ms] ease-[cubic-bezier(0.7,0,0.3,1)]'
            }`}
          >
            {calendarBody}
          </div>

          {/* Mobile (< 640px): Tactile Bottom-Sheet Calendar with smooth slide-up & reverse slide-down */}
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
                  role="dialog"
                  aria-label={locale === 'vi' ? 'Chọn ngày lưu trú' : 'Select stay dates'}
                  className={`relative z-10 w-full rounded-t-2xl bg-alabaster px-4 pt-3 pb-7 text-arabica shadow-[0_-16px_48px_rgba(7,14,26,0.28)] transition-transform will-change-transform motion-reduce:transition-none ${
                    visible
                      ? 'translate-y-0 duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                      : 'translate-y-full duration-[250ms] ease-[cubic-bezier(0.7,0,0.3,1)]'
                  }`}
                >
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-arabica/15" aria-hidden="true" />
                  <div className="mb-3 flex items-center justify-between border-b border-arabica/10 px-1 pb-3">
                    <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-umber">
                      {locale === 'vi' ? 'Chọn ngày lưu trú' : 'Select dates'}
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

                  {/* Quick Summary Pills */}
                  <div className="mb-3 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-sand px-3 py-2">
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-umber">
                        {locale === 'vi' ? 'Nhận phòng' : 'Check-in'}
                      </p>
                      <p className="font-sans text-[13.5px] font-semibold text-arabica">
                        {checkIn ? formatShort(checkIn, locale) : '—'}
                      </p>
                    </div>
                    <div className="rounded-lg bg-sand px-3 py-2">
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-umber">
                        {locale === 'vi' ? 'Trả phòng' : 'Check-out'}
                      </p>
                      <p className="font-sans text-[13.5px] font-semibold text-arabica">
                        {checkOut ? formatShort(checkOut, locale) : '—'}
                      </p>
                    </div>
                  </div>

                  {calendarBody}
                </div>
              </div>,
              document.body
            )}
        </>
      )}
    </div>
  );
}
