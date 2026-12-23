import { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { PHOTOS, SEASONS_FOCUS } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';

interface LaneSlideConfig {
  side: 'left' | 'right';
  desktopStartVh: number;
  desktopEndVh: number;
  mobileStartVh: number;
  mobileEndVh: number;
}

/**
 * 2 Edge-Flush Vertical Sliding Lanes (exact diagonal framing at start & end):
 * - At 0%:   Photo 1 fills Top-Left (6vh)    + Photo 2 fills Bottom-Right (52vh)
 * - Scrolling: all 4 photos physically glide UP continuously inside left/right lanes
 * - At 100%: Photo 3 lands Top-Left (6vh)    + Photo 4 lands Bottom-Right (52vh)
 */
const LANE_CONFIGS: LaneSlideConfig[] = [
  { side: 'left', desktopStartVh: 6, desktopEndVh: -110, mobileStartVh: 8, mobileEndVh: -102 },
  { side: 'right', desktopStartVh: 52, desktopEndVh: -64, mobileStartVh: 62, mobileEndVh: -48 },
  { side: 'left', desktopStartVh: 122, desktopEndVh: 6, mobileStartVh: 118, mobileEndVh: 8 },
  { side: 'right', desktopStartVh: 168, desktopEndVh: 52, mobileStartVh: 172, mobileEndVh: 62 },
];

const SCROLL_DOMAIN: [number, number] = [0, 1];
const JUMP_TARGETS = [0.02, 0.34, 0.68, 0.98];

interface SlidingSeasonFrameProps {
  season: (typeof SEASONS_FOCUS)[number];
  cfg: LaneSlideConfig;
  locale: Locale;
  viewportHeight: number;
  isDesktop: boolean;
  smoothProgress: MotionValue<number>;
}

const SlidingSeasonFrame = memo(function SlidingSeasonFrame({
  season,
  cfg,
  locale,
  viewportHeight,
  isDesktop,
  smoothProgress,
}: SlidingSeasonFrameProps) {
  const photo = PHOTOS[season.photoId];
  const yRange = useMemo<[number, number]>(() => {
    const startVh = isDesktop ? cfg.desktopStartVh : cfg.mobileStartVh;
    const endVh = isDesktop ? cfg.desktopEndVh : cfg.mobileEndVh;
    return [(startVh / 100) * viewportHeight, (endVh / 100) * viewportHeight];
  }, [cfg.desktopStartVh, cfg.desktopEndVh, cfg.mobileStartVh, cfg.mobileEndVh, isDesktop, viewportHeight]);

  const y = useTransform(smoothProgress, SCROLL_DOMAIN, yRange);

  return (
    <motion.div
      style={{ y }}
      className={`pointer-events-none absolute top-0 z-10 overflow-hidden rounded-none bg-sand will-change-transform ${
        cfg.side === 'left' ? 'left-0' : 'right-0'
      } ${
        isDesktop
          ? 'h-[48svh] w-[32.5vw] max-w-[490px]'
          : 'h-[30svh] w-[74vw] max-w-[310px]'
      }`}
    >
      <img
        src={photo.src}
        alt={photo.alt[locale]}
        width={1200}
        height={900}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
});

interface SeasonDotsProps {
  locale: Locale;
  scrollYProgress: MotionValue<number>;
  onJump: (idx: number) => void;
}

/** Isolated progress indicator state so parent parallax stream has ZERO React re-renders while scrolling. */
function SeasonDots({ locale, scrollYProgress, onJump }: SeasonDotsProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3;
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  return (
    <div className="absolute inset-x-0 bottom-5 z-30 flex items-center justify-center gap-2 lg:bottom-7">
      {SEASONS_FOCUS.map((s, i) => {
        const isActive = i === activeIdx;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onJump(i)}
            aria-label={`${s.title[locale]} (${s.months[locale]})`}
            aria-pressed={isActive}
            className="flex min-h-9 min-w-8 items-center justify-center cursor-pointer"
          >
            <span
              className={`block h-[3px] w-7 origin-center rounded-none transition-[scale,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'scale-x-100 bg-brand-red'
                  : 'scale-x-[0.35] bg-arabica/25 hover:bg-arabica/55'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

interface InFocusSectionProps {
  locale: Locale;
  onOpenBooking?: (prefill?: BookingPrefill) => void;
}

/**
 * Diagonal Edge-Flush Vertical Slide Gallery ("4 Mùa Sơn La"):
 * - Strict `rounded-none` (0px) sharp photo frames flush to left & right screen edges.
 * - All 4 large photos physically glide UP smoothly via numeric GPU `px` transforms (`useSpring`).
 * - Solid `#0D1512` `4 MÙA SƠN LA` remains dead-center & 100% unobstructed.
 */
export function InFocusSection({ locale }: InFocusSectionProps) {
  const outerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [viewport, setViewport] = useState(() => ({
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
    isDesktop: typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  }));

  useEffect(() => {
    const sync = () => {
      setViewport((prev) => {
        const nextH = window.innerHeight;
        const nextDesktop = window.innerWidth >= 1024;
        if (prev.h === nextH && prev.isDesktop === nextDesktop) return prev;
        return { h: nextH, isDesktop: nextDesktop };
      });
    };
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 30,
    mass: 0.22,
    restDelta: 0.0005,
  });

  const handleJump = (idx: number) => {
    if (prefersReducedMotion || !outerRef.current) return;
    const top = outerRef.current.offsetTop;
    const scrollable = outerRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    window.scrollTo({
      top: top + scrollable * (JUMP_TARGETS[idx] ?? 0),
      behavior: 'smooth',
    });
  };

  if (prefersReducedMotion) {
    return (
      <section id="seasons" className="bg-parchment py-16 text-arabica">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <h2 className="text-center font-sans text-[clamp(2.5rem,7vw,5rem)] font-bold uppercase tracking-[-0.04em] text-arabica">
            {locale === 'vi' ? '4 Mùa Sơn La' : 'Four Seasons'}
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SEASONS_FOCUS.map((season) => {
              const photo = PHOTOS[season.photoId];
              return (
                <div key={season.id} className="aspect-[4/3] overflow-hidden rounded-none bg-sand">
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="seasons"
      ref={outerRef}
      className="relative h-[205svh] bg-parchment text-arabica"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-parchment">
        {/* Continuous Sliding Left/Right Edge-Flush Photo Lanes */}
        {SEASONS_FOCUS.map((season, idx) => (
          <SlidingSeasonFrame
            key={season.id}
            season={season}
            cfg={LANE_CONFIGS[idx] ?? LANE_CONFIGS[0]}
            locale={locale}
            viewportHeight={viewport.h}
            isDesktop={viewport.isDesktop}
            smoothProgress={smoothProgress}
          />
        ))}

        {/* Monumental Centered Solid Title */}
        <h2 className="pointer-events-none relative z-20 px-5 text-center font-sans text-[clamp(3.1rem,12vw,4.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-arabica select-none lg:text-[clamp(4rem,7.8vw,7.2rem)]">
          {locale === 'vi' ? (
            <>
              4 MÙA
              <br />
              SƠN LA
            </>
          ) : (
            <>
              FOUR
              <br />
              SEASONS
            </>
          )}
        </h2>

        {/* Isolated 4-bar Progress Indicator */}
        <SeasonDots locale={locale} scrollYProgress={scrollYProgress} onJump={handleJump} />
      </div>
    </section>
  );
}
