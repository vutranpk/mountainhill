import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PHOTOS } from '../../data/mountainhill';
import type { Locale, RoomTier, RoomTierId } from '../../data/types';
import { RoomSpecs } from '../ui/RoomSpecs';
import { UnchartedButton } from '../ui/UnchartedButton';

interface RoomDetailDialogProps {
  room: RoomTier | null;
  locale: Locale;
  onClose: () => void;
  onReserve: (roomId: RoomTierId) => void;
}

/**
 * Architectural Edge-to-Edge Room Detail Modal with Smooth Slide-Up / Reverse Slide-Down:
 * - Mobile (`< 1024px`): Full-screen (`h-dvh`) with pinned Reserve CTA bar.
 * - Desktop (`>= 1024px`): Centered `max-w-[1400px]`, strict `0px`, flush photo slider left + spec sheet right.
 */
export function RoomDetailDialog({ room, locale, onClose, onReserve }: RoomDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [renderedRoom, setRenderedRoom] = useState<RoomTier | null>(room);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [room?.id]);

  useEffect(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (room) {
      setRenderedRoom(room);
      setVisible(false);
      document.body.style.overflow = 'hidden';
      const openTimer = window.setTimeout(() => {
        if (dialogRef.current && !dialogRef.current.open) {
          dialogRef.current.showModal();
        }
        // Double rAF guarantees the browser paints the initial off-screen state before transitioning
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => setVisible(true));
        });
      }, 16);
      return () => window.clearTimeout(openTimer);
    }

    setVisible(false);
    document.body.style.overflow = '';
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closeTimerRef.current = window.setTimeout(
      () => {
        if (dialogRef.current?.open) dialogRef.current.close();
        setRenderedRoom(null);
      },
      reduced ? 0 : 320
    );
  }, [room]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      document.body.style.overflow = '';
    };
  }, []);

  if (!renderedRoom) return null;

  const slides =
    renderedRoom.photoId === 'roomGarden'
      ? [
          PHOTOS.roomGarden,
          PHOTOS.roomBalconyMorning,
          PHOTOS.roomBalcony,
          PHOTOS.roomBathroom,
          PHOTOS.roomEntry,
        ]
      : [
          PHOTOS[renderedRoom.photoId],
          PHOTOS.roomBalcony,
          PHOTOS.roomBalconyMorning,
          PHOTOS.roomBathroom,
          PHOTOS.roomEntry,
        ];

  const safeIdx = activeIdx % slides.length;
  const activePhoto = slides[safeIdx];

  const step = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="room-detail-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        else if (e.key === 'ArrowLeft') step(-1);
      }}
      className={`fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden rounded-none bg-alabaster p-0 text-arabica shadow-[0_32px_90px_rgba(7,14,26,0.42)] transition-[transform,opacity] will-change-[transform,opacity] backdrop:transition-[opacity,backdrop-filter] backdrop:duration-300 motion-reduce:transition-none open:flex open:flex-col lg:m-auto lg:h-[min(86dvh,760px)] lg:w-[calc(100%-48px)] lg:max-w-[1400px] lg:open:grid lg:open:grid-cols-12 ${
        visible
          ? 'translate-y-0 opacity-100 duration-[460ms] ease-[cubic-bezier(0.16,1,0.3,1)] backdrop:bg-arabica-deep/72 backdrop:opacity-100 backdrop:backdrop-blur-md'
          : 'translate-y-16 opacity-0 duration-[300ms] ease-[cubic-bezier(0.7,0,0.3,1)] backdrop:bg-arabica-deep/0 backdrop:opacity-0 backdrop:backdrop-blur-none'
      }`}
    >
      {/* Mobile Top Overlay Bar: Unified Frosted Close top-right */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-end p-3.5 lg:hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label={locale === 'vi' ? 'Đóng' : 'Close'}
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-alabaster/25 bg-arabica-deep/50 text-alabaster backdrop-blur-md transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      {/* LEFT: Locked-Height Edge-to-Edge Interactive Photo Slider (`0px`) */}
      <div className="relative h-[34svh] min-h-[220px] max-h-[280px] shrink-0 overflow-hidden bg-arabica-deep lg:col-span-7 lg:h-full lg:max-h-none">
        <img
          src={activePhoto.src}
          alt={activePhoto.alt[locale]}
          width={1600}
          height={1100}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-arabica-deep/70 via-arabica-deep/20 to-transparent"
        />

        {/* Sharp Architectural Bottom Bar: Counter (mobile) / Thumbnails (sm+) + Prev/Next */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-3.5 sm:p-6">
          <div className="hidden items-center gap-2 sm:flex">
            {slides.map((photo, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={photo.alt[locale]}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`relative h-14 w-20 overflow-hidden rounded-none transition-[opacity,transform] cursor-pointer ${
                    isSelected
                      ? 'opacity-100 ring-1 ring-alabaster'
                      : 'opacity-50 hover:opacity-90'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt=""
                    width={200}
                    height={140}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              );
            })}
          </div>

          <span className="font-sans text-[11px] font-semibold tracking-[0.16em] text-alabaster tabular-nums sm:hidden">
            {`0${safeIdx + 1} / 0${slides.length}`}
          </span>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden font-sans text-[11px] font-semibold tracking-[0.16em] text-alabaster tabular-nums sm:inline">
              {`0${safeIdx + 1} / 0${slides.length}`}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous photo'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-alabaster/25 bg-arabica-deep/50 text-alabaster backdrop-blur-md transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={locale === 'vi' ? 'Ảnh tiếp' : 'Next photo'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-alabaster/25 bg-arabica-deep/50 text-alabaster backdrop-blur-md transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Editorial Spec Sheet & Pinned Reserve Bar */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-between bg-alabaster lg:col-span-5 lg:h-full lg:max-h-none">
        {/* Desktop Floating Close Button top-right (eliminates wasted empty header row above title) */}
        <button
          type="button"
          onClick={onClose}
          aria-label={locale === 'vi' ? 'Đóng' : 'Close'}
          className="absolute top-6 right-6 z-20 hidden h-10 w-10 items-center justify-center rounded-xl border border-arabica/15 bg-alabaster text-arabica transition-colors hover:border-arabica hover:bg-arabica hover:text-alabaster cursor-pointer lg:inline-flex"
        >
          <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7 lg:space-y-6 lg:p-10 lg:pt-11 lg:pb-5">
          {/* Monumental Room Title, Quantity, Dedicated Rate Row & Concise Lead */}
          <div className="space-y-3 lg:pr-12">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                id="room-detail-title"
                className="font-display text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.025em] text-arabica"
              >
                {renderedRoom.name[locale]}
              </h2>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber">
                {renderedRoom.category[locale]}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-display text-[1.65rem] font-bold leading-none text-brand-red tabular-nums">
                {renderedRoom.rateNote[locale]}
              </span>
              <span className="font-sans text-[13px] text-umber">
                {locale === 'vi' ? '/ đêm · Đặt trực tiếp' : '/ night · Direct rate'}
              </span>
              <span className="font-sans text-[12px] text-umber/65 line-through tabular-nums">
                {locale === 'vi' ? '999.000₫' : '999,000₫'}
              </span>
            </div>

            <p className="font-sans text-[14.5px] leading-[1.62] text-umber">
              {renderedRoom.summary[locale]}
            </p>
            <p className="font-sans text-[12.5px] leading-[1.5] text-umber/85">
              {renderedRoom.policies[locale]}
            </p>
          </div>

          {/* Shared Architectural 4-Column Spec Grid (includes single top/bottom hairline) */}
          <RoomSpecs room={renderedRoom} locale={locale} tone="light" />

          {/* Balanced 2-Column Amenities List on BOTH Mobile & Desktop (zero empty half, zero scroll!) */}
          <div>
            <p className="mb-3 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-umber">
              {locale === 'vi' ? 'Tiện nghi trong phòng' : 'In-room amenities'}
            </p>
            <ul className="grid grid-cols-1 gap-y-2.5">
              {renderedRoom.amenities[locale].map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-arabica"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Pinned Reserve Bar */}
        <div className="shrink-0 border-t border-arabica/10 bg-alabaster px-5 py-3.5 sm:px-7 lg:px-10 lg:py-5">
          <div className="flex items-center justify-between gap-5">
            <button
              type="button"
              onClick={onClose}
              className="group inline-flex min-h-8 items-center gap-1.5 border-b border-arabica/40 pb-0.5 font-sans text-[13px] font-semibold tracking-[0.01em] text-arabica transition-colors hover:border-brand-red hover:text-brand-red cursor-pointer"
            >
              <X className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>{locale === 'vi' ? 'Đóng' : 'Close'}</span>
            </button>
            <UnchartedButton
              variant="primary"
              size="md"
              className="flex-1 sm:flex-none"
              onClick={() => onReserve(renderedRoom.id)}
            >
              {locale === 'vi' ? 'Đặt phòng' : 'Reserve'}
            </UnchartedButton>
          </div>
        </div>
      </div>
    </dialog>
  );
}
