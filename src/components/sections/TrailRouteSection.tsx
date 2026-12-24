import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { PHOTOS } from '../../data/mountainhill';
import type { Locale } from '../../data/types';
import dawnBalconyPhoto from '../../../images/hero-2.webp';
import coffeeHillPhoto from '../../../images/vuon-caphe.webp';

interface DayMoment {
  id: string;
  time: string;
  period: { vi: string; en: string };
  name: { vi: string; en: string };
  zone: { vi: string; en: string };
  note: { vi: string; en: string };
  photo: { src: string; alt: { vi: string; en: string } };
  scrollTarget: number;
}

const DAY_MOMENTS: DayMoment[] = [
  {
    id: 'dawn-balcony',
    time: '06:00',
    period: { vi: 'BÌNH MINH', en: 'DAWN' },
    name: { vi: 'Bình minh biển mây', en: 'Dawn above the clouds' },
    zone: { vi: 'Ban công hướng núi', en: 'Mountain balcony' },
    note: {
      vi: 'Mở cửa đón sương sớm trôi ngang thung lũng Chiềng Mung, hít thở trọn không khí vùng cao.',
      en: 'Step out to drifting valley clouds across Chieng Mung in crisp highland morning air.',
    },
    photo: {
      src: dawnBalconyPhoto,
      alt: {
        vi: 'Ban công phòng nghỉ đón biển mây sớm Chiềng Mung',
        en: 'Balcony opening directly onto the morning cloud sea over Chieng Mung',
      },
    },
    scrollTarget: 0.04,
  },
  {
    id: 'estate-coffee',
    time: '10:00',
    period: { vi: 'GIỮA NGÀY', en: 'MIDDAY' },
    name: { vi: 'Vườn Organic & K Coffee', en: 'Organic farm & K Coffee' },
    zone: { vi: 'Vườn thực nghiệm · K Coffee', en: 'Organic farm · K Coffee' },
    note: {
      vi: 'Dạo vườn cà phê thực nghiệm Organic Việt Nam, rồi ghé K Coffee thưởng thức pour-over (V60) Arabica Blue Sơn La.',
      en: 'Walk the Organic Vietnam certified experimental farm, then pause at K Coffee for a pour-over (V60) Blue Son La brew.',
    },
    photo: {
      src: coffeeHillPhoto,
      alt: {
        vi: 'Vườn cà phê Arabica xanh mướt trải dài trên đồi 11 ha Phúc Sinh',
        en: 'Lush Arabica coffee hills stretching across the 11-hectare Phuc Sinh estate',
      },
    },
    scrollTarget: 0.34,
  },
  {
    id: 'dusk-firepit',
    time: '18:30',
    period: { vi: 'BUỔI TỐI', en: 'EVENING' },
    name: { vi: 'Ẩm thực bản địa & BBQ', en: 'Local dining & BBQ firepit' },
    zone: { vi: 'Nhà hàng · Sân vườn ngoài trời', en: 'Dining · Outdoor BBQ lawn' },
    note: {
      vi: 'Bữa tối đậm vị bản địa và tiệc BBQ lửa trại sân vườn (sẵn bếp nướng, bàn ghế, loa, than — hỗ trợ tự túc).',
      en: 'Authentic local dinner and open-air BBQ firepit (grills, tables, speakers & charcoal ready — self-catering welcome).',
    },
    photo: PHOTOS.sapaRidge,
    scrollTarget: 0.6,
  },
];

const TIMELINE_RANGE: [number, number] = [0.02, 1];
const TIMELINE_STATIC: [number, number] = [1, 1];
const BG_DOMAIN: [number, number] = [0, 1];
const BG_SCALE_RANGE: [number, number] = [1.0, 1.045];
const BG_SCALE_STATIC: [number, number] = [1, 1];

interface TrailRouteSectionProps {
  locale: Locale;
}

/**
 * 60fps Full-Bleed Scroll-Driven Day Crossfade ("Một ngày trọn vẹn tại Mountain Hill"):
 * - ALL 5 full-bleed photos stay permanently mounted inside ONE GPU-scaled container
 *   (`loading="eager"`, `decoding="async"`) with pure GPU `opacity` crossfade:
 *   ZERO unmount/remount black flash, ZERO decode hitch, 5x less GPU scaling cost!
 * - Critically damped `useSpring` smooths mouse-wheel ticks for the progress rail & slow zoom.
 * - Non-blocking text transitions eliminate `AnimatePresence mode="wait"` scroll lag.
 */
export function TrailRouteSection({ locale }: TrailRouteSectionProps) {
  const outerRef = useRef<HTMLElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const mobileTrackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const maxPanRef = useRef(400);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const applyMobilePan = useCallback(
    (latest: number) => {
      const contentProgress = Math.max(0, Math.min(1, latest / 0.68));
      const count = DAY_MOMENTS.length;
      const seg = 1 / count;
      const idx = Math.min(count - 1, Math.floor(contentProgress / seg));
      const local = Math.max(0, Math.min(1, (contentProgress - idx * seg) / seg));
      const maxPan = maxPanRef.current;

      DAY_MOMENTS.forEach((_, i) => {
        const track = mobileTrackRefs.current[i];
        if (!track) return;
        let pan = 0;
        if (i < idx) pan = -maxPan;
        else if (i === idx) pan = prefersReducedMotion ? 0 : -local * maxPan;
        track.style.transform = `translate3d(${pan}px, 0, 0)`;
      });
    },
    [prefersReducedMotion]
  );

  const measureMobileMaxPan = useCallback(() => {
    const stage = mobileStageRef.current;
    if (!stage) return;
    const frameW = stage.clientHeight * 1.25; // `aspect-[5/4]`
    maxPanRef.current = Math.max(0, Math.round(frameW - stage.clientWidth));
    applyMobilePan(smoothProgress.get());
  }, [applyMobilePan, smoothProgress]);

  useEffect(() => {
    measureMobileMaxPan();
    const stage = mobileStageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measureMobileMaxPan);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [measureMobileMaxPan]);

  // Complete all 3 hour chapters before #journal curtain rises during the final 100svh overlap
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    applyMobilePan(latest);
    const contentProgress = Math.min(1, latest / 0.68);
    const next = contentProgress < 0.34 ? 0 : contentProgress < 0.68 ? 1 : 2;
    if (next !== activeIdx) setActiveIdx(next);
  });

  const timelineProgress = useTransform(
    smoothProgress,
    [0, 0.68],
    prefersReducedMotion ? TIMELINE_STATIC : TIMELINE_RANGE,
    { clamp: true }
  );
  const bgScale = useTransform(
    smoothProgress,
    BG_DOMAIN,
    prefersReducedMotion ? BG_SCALE_STATIC : BG_SCALE_RANGE
  );

  const active = DAY_MOMENTS[activeIdx];

  const handleSelectMoment = (idx: number) => {
    setActiveIdx(idx);
    if (prefersReducedMotion || !outerRef.current) return;
    const top = outerRef.current.offsetTop;
    const scrollable = outerRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    window.scrollTo({
      top: top + scrollable * DAY_MOMENTS[idx].scrollTarget,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="facilities"
      data-header-theme="dark"
      ref={outerRef}
      className={
        prefersReducedMotion
          ? 'relative z-0 bg-arabica-deep text-alabaster'
          : 'relative z-0 h-[380svh] bg-arabica-deep text-alabaster'
      }
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-end overflow-hidden bg-arabica-deep">
        {/* Mobile (< 1024px): 75svh Panoramic 5:4 Stage panning horizontally per time chapter */}
        <div
          ref={mobileStageRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[75svh] w-full overflow-hidden bg-arabica-deep lg:hidden"
        >
          {DAY_MOMENTS.map((moment, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={`m-${moment.id}`}
                ref={(el) => {
                  mobileTrackRefs.current[idx] = el;
                }}
                className={`absolute inset-y-0 left-0 h-full aspect-[5/4] will-change-[transform,opacity] transition-opacity duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
                }`}
              >
                <img
                  src={moment.photo.src}
                  alt={moment.photo.alt[locale]}
                  width={2000}
                  height={1333}
                  loading="eager"
                  decoding="async"
                  className={`pointer-events-none h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    isActive ? 'scale-100' : 'scale-[1.07]'
                  }`}
                />
              </div>
            );
          })}

          {/* Top delicate scrim + seamless dark fade into #070E1A lower content */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-arabica-deep/44 via-arabica-deep/18 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[46%] bg-gradient-to-t from-arabica-deep via-arabica-deep/78 via-36% to-transparent" />
        </div>

        {/* Desktop (>= 1024px): Single GPU-scaled full-bleed backdrop wrapper */}
        <motion.div
          style={{ scale: bgScale }}
          className="pointer-events-none absolute inset-0 hidden will-change-transform lg:block"
        >
          {DAY_MOMENTS.map((moment, idx) => {
            const isActive = idx === activeIdx;
            return (
              <img
                key={moment.id}
                src={moment.photo.src}
                alt={moment.photo.alt[locale]}
                width={2000}
                height={1333}
                loading="eager"
                decoding="async"
                aria-hidden={!isActive}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
            );
          })}
        </motion.div>

        {/* Localized top/bottom vignettes (Desktop) — keeps the middle daylight photography bright & airy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-24 bg-gradient-to-b from-arabica-deep/26 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[48%] bg-gradient-to-t from-arabica-deep/70 via-arabica-deep/24 to-transparent lg:block"
        />

        {/* Center / Lower Focus: Monumental Live Clock + Moment Copy + Bottom Time Rail */}
        <div className="relative z-30 mx-auto flex w-full max-w-[1400px] flex-col justify-end px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10 lg:pb-12">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            {/* Left: Huge Clock (clean, zero top eyebrow clutter) */}
            <div>
              <motion.div
                key={active.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="font-display text-[clamp(3.8rem,10.5vw,8rem)] font-bold leading-[0.9] tracking-[-0.03em] text-alabaster tabular-nums">
                  {active.time}
                </div>
              </motion.div>
            </div>

            {/* Right: Moment Title + Note (clean, zero dark badge clutter) */}
            <div className="max-w-[440px] lg:pb-2 lg:text-right">
              <motion.div
                key={active.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.18] tracking-[-0.02em] text-alabaster">
                  {active.name[locale]}
                </h2>
                <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-alabaster/85">
                  {active.note[locale]}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Horizontal Scroll-Synced Time Progress Rail (Mobile-First thumb buttons) */}
          <div className="mt-7 lg:mt-10">
            {/* Progress Track */}
            <div className="relative h-[2px] w-full overflow-hidden rounded-none bg-alabaster/25">
              <motion.span
                aria-hidden="true"
                style={{ scaleX: timelineProgress }}
                className="absolute inset-0 origin-left rounded-none bg-brand-red"
              />
            </div>

            {/* 3 Interactive Time Chapters */}
            <div
              role="tablist"
              aria-label={locale === 'vi' ? 'Chọn khung giờ trong ngày' : 'Select time of day'}
              className="mt-2 grid grid-cols-3 gap-2 sm:gap-4"
            >
              {DAY_MOMENTS.map((moment, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx <= activeIdx;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectMoment(idx)}
                    className="group flex min-h-11 flex-col items-start justify-start rounded-md py-2 pr-1 text-left transition-colors duration-200 cursor-pointer sm:px-2 sm:hover:bg-alabaster/10"
                  >
                    <span
                      className={`font-sans text-[12px] font-semibold tabular-nums transition-colors duration-200 sm:text-[13px] ${
                        isActive
                          ? 'text-alabaster'
                          : isPassed
                            ? 'text-alabaster/80'
                            : 'text-alabaster/45 group-hover:text-alabaster/80'
                      }`}
                    >
                      {moment.time}
                    </span>
                    <span
                      className={`mt-0.5 hidden text-[11px] leading-snug transition-colors duration-200 sm:block ${
                        isActive ? 'font-medium text-alabaster/95' : 'text-alabaster/55 group-hover:text-alabaster/85'
                      }`}
                    >
                      {moment.name[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
