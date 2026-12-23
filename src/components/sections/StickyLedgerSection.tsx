import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { GUEST_PROFILES } from '../../data/guests';
import { FIELD_POSTCARDS, PHOTOS } from '../../data/mountainhill';
import type { Locale } from '../../data/types';
import { SectionEyebrow } from '../ui/SectionEyebrow';

interface StickyLedgerSectionProps {
  locale: Locale;
}

/**
 * Pixel-faithful GoUncharted "08 Testimonials" — Optimized for BOTH Desktop & Mobile:
 * - Desktop (`>= 1024px`): Left sticky column holds sharp `0px` `4:5` photo + `01 02 03 04` tabs;
 *   right column stacks all 4 quotes with vertical active bar + fade focus.
 * - Mobile (`< 1024px`): Compact photo + `CẢM NHẬN KHÁCH · 01 02 03 04` bar sticks cleanly right
 *   beneath the `56px` header (`top-[56px]`), so scrolling through quotes 01→04 continuously
 *   crossfades the visible photo in real time!
 */
export function StickyLedgerSection({ locale }: StickyLedgerSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stickyRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);
  const reviews = FIELD_POSTCARDS.slice(0, 4);

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 1024;
      // On mobile, probe just below the pinned photo header so the visible top quote drives the photo
      const stickyBottom =
        !isDesktop && stickyRef.current
          ? Math.max(stickyRef.current.getBoundingClientRect().bottom, 220)
          : 0;
      const probeY = isDesktop ? window.innerHeight * 0.44 : stickyBottom + 96;

      let bestIdx = 0;
      let bestDist = Infinity;

      rowRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - probeY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    const el = rowRefs.current[idx];
    if (!el) return;
    if (window.innerWidth >= 1024) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const stickyH = stickyRef.current?.getBoundingClientRect().height ?? 240;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - (56 + stickyH + 8);
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="notes"
      className="relative z-10 overflow-x-clip bg-transparent py-20 text-arabica sm:py-28 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div
          data-reveal=""
          className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end lg:gap-12 lg:pb-16"
        >
          <div data-parallax-title="">
            <SectionEyebrow className="mb-3.5">
              {locale === 'vi' ? 'Cảm nhận' : 'Guest notes'}
            </SectionEyebrow>
            <h2 className="max-w-[14ch] font-display text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Cảm Nhận Từ Khách Lưu Trú' : 'Voices From The Hillside'}
            </h2>
          </div>
          <p
            data-parallax-sub=""
            className="max-w-[40ch] font-sans text-[14px] leading-[1.6] text-umber sm:text-right"
          >
            {locale === 'vi'
              ? 'Những chia sẻ ngắn từ các cặp đôi, gia đình và nhóm khách đã dành vài ngày chậm lại trên đồi.'
              : 'Short reflections from couples, families, and guests who slowed down above the valley.'}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-20">
        {/* Sticky Photo Column: Pinned right beneath 56px header on Mobile & top-104px on Desktop */}
        <div
          ref={stickyRef}
          className="sticky top-[56px] z-20 -mx-5 bg-parchment/96 px-5 pt-4 pb-3 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:order-2 lg:top-[104px] lg:col-span-5 lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
        >
          <div className="relative h-[24svh] min-h-[150px] max-h-[210px] w-full overflow-hidden rounded-none bg-sand lg:h-auto lg:max-h-none lg:aspect-[4/5]">
            {reviews.map((entry, idx) => {
              const photo = PHOTOS[entry.photoId];
              const isActive = idx === activeIdx;
              return (
                <img
                  key={entry.id}
                  src={photo.src}
                  alt={photo.alt[locale]}
                  width={900}
                  height={1125}
                  loading="eager"
                  decoding="async"
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    entry.photoId === 'villaForest'
                      ? 'scale-[1.09] object-[center_62%]'
                      : 'object-center'
                  } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                />
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-4 lg:mt-4">
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-umber">
              {locale === 'vi' ? 'CẢM NHẬN KHÁCH' : 'IN THEIR WORDS'}
            </span>

            <div
              role="tablist"
              aria-label={locale === 'vi' ? 'Chọn cảm nhận' : 'Select testimonial'}
              className="flex items-center gap-2.5"
            >
              {reviews.map((entry, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelect(idx)}
                    className={`min-h-10 min-w-8 font-sans text-[11px] tabular-nums transition-colors cursor-pointer ${
                      isActive ? 'font-semibold text-arabica' : 'text-umber/45 hover:text-arabica'
                    }`}
                  >
                    {`0${idx + 1}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* All 4 Quotes Stacked — LEFT on Desktop, active vertical rule + smooth opacity focus */}
        <ul className="divide-y divide-arabica/12 lg:order-1 lg:col-span-7">
          {reviews.map((entry, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li
                key={entry.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  if (window.innerWidth >= 1024) setActiveIdx(idx);
                }}
                onClick={() => handleSelect(idx)}
                className="cursor-pointer py-8 first:pt-4 lg:py-10 lg:first:pt-0"
              >
                <div
                  className={`grid grid-cols-12 gap-3 border-l-[1.5px] pl-5 transition-[opacity,border-color] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-5 sm:pl-7 ${
                    isActive
                      ? 'border-arabica opacity-100'
                      : 'border-transparent opacity-38 lg:opacity-28 lg:hover:opacity-65'
                  }`}
                >
                  <span className="col-span-2 pt-1.5 font-sans text-[11px] text-umber tabular-nums sm:col-span-1">
                    {`0${idx + 1}`}
                  </span>

                  <div className="col-span-10 sm:col-span-11">
                    <blockquote className="max-w-[46ch] text-pretty font-display text-[clamp(1.125rem,1.45vw,1.42rem)] font-medium leading-[1.46] tracking-[-0.01em] text-arabica">
                      “{entry.note[locale]}”
                    </blockquote>

                    {(() => {
                      const guest = GUEST_PROFILES[idx] ?? GUEST_PROFILES[0];
                      return (
                        <div className="mt-5 flex items-center gap-3.5">
                          {guest.avatarUrl ? (
                            <img
                              src={guest.avatarUrl}
                              alt={guest.name}
                              width={40}
                              height={40}
                              loading="lazy"
                              className="h-10 w-10 shrink-0 rounded-full object-cover object-center ring-1 ring-arabica/10"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold tracking-[0.04em] ${guest.avatarBgClass}`}
                            >
                              {guest.initials}
                            </span>
                          )}

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                              <span className="font-sans text-[13px] font-semibold text-arabica">
                                {guest.name}
                              </span>
                              <span
                                className="inline-flex items-center gap-0.5 text-amber-500"
                                aria-label={`${guest.rating} / 5 ${locale === 'vi' ? 'sao' : 'stars'}`}
                              >
                                {Array.from({ length: 5 }).map((_, starIdx) => (
                                  <Star
                                    key={starIdx}
                                    className={`h-3 w-3 ${
                                      starIdx < guest.rating ? 'fill-current' : 'opacity-25'
                                    }`}
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                  />
                                ))}
                              </span>
                            </div>
                            <p className="mt-0.5 font-sans text-[11.5px] text-umber">
                              {guest.meta[locale]}
                            </p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        </div>
      </div>
    </section>
  );
}
