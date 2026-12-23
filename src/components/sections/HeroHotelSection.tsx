import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';
import {
  GUEST_MORE_BADGE,
  GUEST_PROFILES,
  GUEST_RATING,
  GUEST_SOCIAL_PROOF,
} from '../../data/guests';
import type { BookingPrefill, Locale } from '../../data/types';
import { UnchartedButton } from '../ui/UnchartedButton';
import heroResortPhoto from '../../../images/hero1.webp';
import heroCloudPhoto from '../../../images/hero-2.webp';
import heroBlossomPhoto from '../../../images/CF075637_compressed.webp';

interface HeroSlide {
  id: string;
  switcherLabel: { vi: string; en: string };
  displayWord: { vi: string; en: string };
  photo: { src: string; alt: { vi: string; en: string } };
  imgClass: string;
  lead: { vi: string; en: string };
  secondaryCta: {
    label: { vi: string; en: string };
    href: string;
  };
  card: {
    metric: string;
    label: { vi: string; en: string };
    action: 'booking' | 'logistics' | 'seasons';
  };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'mountain-hill',
    switcherLabel: { vi: 'Mountain Hill', en: 'Mountain Hill' },
    displayWord: { vi: 'MOUNTAIN HILL', en: 'MOUNTAIN HILL' },
    photo: {
      src: heroResortPhoto,
      alt: {
        vi: 'Không gian nghỉ dưỡng Phúc Sinh Mountain Hill giữa đồi xanh Sơn La',
        en: 'Phuc Sinh Mountain Hill sanctuary surrounded by emerald Son La hills',
      },
    },
    imgClass: 'object-center scale-[1.02]',
    lead: {
      vi: 'Năm giờ rời phố ồn ào. Đổi lấy một sườn đồi chỉ có gió, mây và im lặng.',
      en: 'Trade five hours of city noise for mist, wind, and a hillside of your own.',
    },
    secondaryCta: {
      label: { vi: 'Xem hạng phòng', en: 'Explore rooms' },
      href: '#rooms',
    },
    card: {
      metric: '5–6h',
      label: { vi: 'Từ Hà Nội qua QL6', en: 'From Hanoi via QL6' },
      action: 'booking',
    },
  },
  {
    id: 'bien-may',
    switcherLabel: { vi: 'Thức trên mây', en: 'Above clouds' },
    displayWord: { vi: 'THỨC TRÊN MÂY', en: 'ABOVE CLOUDS' },
    photo: {
      src: heroCloudPhoto,
      alt: {
        vi: 'Biển mây trắng ôm lấy thung lũng và triền đồi Sơn La sáng sớm',
        en: 'Sea of white clouds drifting over the Chieng Mung highland valley at dawn',
      },
    },
    imgClass: 'object-center scale-[1.02]',
    lead: {
      vi: 'Mở rèm khi cả thung lũng còn ngủ dưới biển mây trắng xóa.',
      en: 'Part the curtains to a drifting sea of clouds right outside your balcony.',
    },
    secondaryCta: {
      label: { vi: 'Một ngày trên đồi', en: 'A day on the hill' },
      href: '#facilities',
    },
    card: {
      metric: '06:00',
      label: { vi: 'Giờ đón mây đẹp nhất', en: 'Golden cloud hour' },
      action: 'logistics',
    },
  },
  {
    id: 'mua-hoa',
    switcherLabel: { vi: 'Hương đồi hoa', en: 'Coffee bloom' },
    displayWord: { vi: 'HƯƠNG ĐỒI HOA', en: 'COFFEE BLOOM' },
    photo: {
      src: heroBlossomPhoto,
      alt: {
        vi: 'Hoa cà phê trắng nở rộ giữa đồi núi mù sương Sơn La',
        en: 'White coffee blossoms in full bloom against misty Son La highland hills',
      },
    },
    imgClass: 'object-center scale-[1.02]',
    lead: {
      vi: 'Mùa hoa trắng phủ sườn đồi, hương Arabica ấm tay ngay trước hiên phòng.',
      en: 'White blossoms across the slopes, fresh estate Arabica poured steps from your door.',
    },
    secondaryCta: {
      label: { vi: 'Khám phá trải nghiệm', en: 'Discover more' },
      href: '#journal',
    },
    card: {
      metric: '3N2Đ',
      label: { vi: 'Lưu trú & Farm to Cup', en: 'Stay & Farm to Cup' },
      action: 'seasons',
    },
  },
];

const UNIT_RANGE: [number, number] = [0, 1];
const HERO_ZOOM_OUT: [number, number] = [1, 1.045];
const STATIC_ZOOM: [number, number] = [1, 1];

interface HeroHotelSectionProps {
  locale: Locale;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

function HeroGuestProof({ locale }: { locale: Locale }) {
  return (
    <a
      href="#notes"
      onClick={(e) => {
        e.preventDefault();
        document.querySelector('#notes')?.scrollIntoView({ behavior: 'smooth' });
      }}
      className="group inline-flex items-center gap-3 transition-opacity duration-200 hover:opacity-95"
    >
      <div className="flex -space-x-2" aria-hidden="true">
        {GUEST_PROFILES.slice(0, 5).map((guest) =>
          guest.avatarUrl ? (
            <img
              key={guest.id}
              src={guest.avatarUrl}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover object-top ring-[1.5px] ring-alabaster/80"
            />
          ) : (
            <span
              key={guest.id}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full font-display text-[10px] font-bold ring-[1.5px] ring-alabaster/80 ${guest.avatarBgClass}`}
            >
              {guest.initials[0]}
            </span>
          )
        )}
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-alabaster px-1 font-display text-[10px] font-bold tracking-[-0.02em] text-arabica ring-[1.5px] ring-alabaster/90">
          {GUEST_MORE_BADGE}
        </span>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-[18px] font-bold tracking-[-0.02em] text-alabaster tabular-nums [text-shadow:0_1px_10px_rgba(7,14,26,0.45)]">
            {GUEST_RATING}
          </span>
          <span className="inline-flex items-center gap-0.5 text-amber-400" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star key={starIdx} className="h-3 w-3 fill-current" strokeWidth={1.6} />
            ))}
          </span>
        </div>
        <span className="mt-0.5 font-sans text-[11.5px] font-medium text-alabaster/88 [text-shadow:0_1px_10px_rgba(7,14,26,0.5)] underline-offset-4 group-hover:underline">
          {GUEST_SOCIAL_PROOF[locale]}
        </span>
      </div>
    </a>
  );
}

/**
 * Mobile Panoramic Hero (`< 1024px`):
 * - Sticky `75svh` stage displaying each slide inside a re-ratioed `aspect-[5/4]` frame (~791px wide on 390px phone).
 * - Vertical scroll smoothly pans the active `5:4` photo horizontally (`0 → -maxPan`), then automatically
 *   crossfades into the next slide (01 → 02 → 03) before releasing naturally into `#about`.
 * - Also supports direct horizontal swipe or tapping the 3-segment progress bar (synced with scroll position).
 * - Seamless multi-stop bottom gradient fades straight into `#FAFAFA` (`bg-parchment`).
 */
function MobileHeroPanoramic({
  locale,
  prefersReducedMotion,
}: {
  locale: Locale;
  prefersReducedMotion: boolean;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const maxPanRef = useRef(400);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.2,
    restDelta: 0.0005,
  });

  const applyProgress = useCallback(
    (progress: number) => {
      // Finish 100% of 3-slide pan progress by 0.68 so the Hero stays pinned while #about curtain rises over it
      const contentProgress = Math.max(0, Math.min(1, progress / 0.68));
      const count = HERO_SLIDES.length;
      const seg = 1 / count;
      const nextIdx = Math.min(count - 1, Math.floor(contentProgress / seg));
      const local = Math.max(0, Math.min(1, (contentProgress - nextIdx * seg) / seg));

      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      const maxPan = maxPanRef.current;
      HERO_SLIDES.forEach((_, idx) => {
        const track = trackRefs.current[idx];
        if (!track) return;
        let pan = 0;
        if (idx < nextIdx) pan = -maxPan;
        else if (idx === nextIdx) pan = prefersReducedMotion ? 0 : -local * maxPan;
        else pan = 0;
        track.style.transform = `translate3d(${pan}px, 0, 0)`;
      });
    },
    [prefersReducedMotion]
  );

  const measureMaxPan = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    // Frame uses `aspect-[5/4]` at full stage height (`stageH * 1.25`)
    const frameW = stageH * 1.25;
    maxPanRef.current = Math.max(0, Math.round(frameW - stageW));
    applyProgress(smoothProgress.get());
  }, [applyProgress, smoothProgress]);

  useEffect(() => {
    measureMaxPan();
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measureMaxPan);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [measureMaxPan]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    applyProgress(latest);
  });

  const scrollToSlide = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(HERO_SLIDES.length - 1, idx));
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      if (prefersReducedMotion || !outerRef.current) {
        applyProgress(clamped / HERO_SLIDES.length);
        return;
      }

      const outer = outerRef.current;
      const startTop = outer.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, outer.offsetHeight - window.innerHeight);
      // Aim cleanly near start of the target slide inside the 0..0.68 content window
      const targetProgress = clamped === 0 ? 0.01 : clamped === 1 ? 0.24 : 0.47;
      window.scrollTo({
        top: startTop + scrollable * targetProgress,
        behavior: 'smooth',
      });
    },
    [applyProgress, prefersReducedMotion]
  );

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Ignore vertical scrolls; react only to deliberate horizontal swipes
    if (Math.abs(dx) < 42 || Math.abs(dx) <= Math.abs(dy) * 1.15) return;
    if (dx < 0 && activeIndexRef.current < HERO_SLIDES.length - 1) {
      scrollToSlide(activeIndexRef.current + 1);
    } else if (dx > 0 && activeIndexRef.current > 0) {
      scrollToSlide(activeIndexRef.current - 1);
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <div
      ref={outerRef}
      className={
        prefersReducedMotion
          ? 'relative bg-parchment lg:hidden'
          : 'relative h-[440svh] bg-parchment lg:hidden'
      }
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="sticky top-0 flex min-h-[100svh] flex-col bg-arabica-deep"
      >
        {/* 75svh Panoramic Stage with re-ratioed 5:4 frames */}
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={locale === 'vi' ? 'Cuộn hoặc vuốt ngang để xem toàn cảnh' : 'Scroll or swipe to pan and browse scenes'}
          className="relative h-[75svh] w-full shrink-0 overflow-hidden bg-arabica-deep select-none"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                ref={(el) => {
                  trackRefs.current[idx] = el;
                }}
                aria-hidden={!isActive}
                className={`absolute inset-y-0 left-0 h-full aspect-[5/4] will-change-[transform,opacity] transition-opacity duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.photo.src}
                  alt={slide.photo.alt[locale]}
                  width={2688}
                  height={1512}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  decoding="async"
                  draggable={false}
                  className={`pointer-events-none h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    isActive ? 'scale-100' : 'scale-[1.07]'
                  }`}
                />
              </div>
            );
          })}

          {/* Delicate top scrim so the transparent white mobile header stays legible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-arabica-deep/44 via-arabica-deep/18 to-transparent"
          />

          {/* Seamless bottom fade blending the 5:4 photography directly into Deep Midnight Navy */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[46%] bg-gradient-to-t from-arabica-deep via-arabica-deep/78 via-36% to-transparent"
          />
        </div>

        {/* Seamless Editorial Lockup — pinned identically at bottom (`pb-11`) across all 3 slides */}
        <div className="absolute inset-x-0 bottom-0 z-30 px-5 pb-11 sm:px-8 sm:pb-14">
          {activeSlide.id === 'mountain-hill' && (
            <div className="mb-2.5">
              <HeroGuestProof locale={locale} />
            </div>
          )}

          <motion.p
            key={`m-h1-${activeSlide.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className={`font-display font-bold uppercase tracking-[-0.025em] text-alabaster ${
              activeSlide.id === 'mountain-hill'
                ? 'text-[clamp(2.55rem,11.2vw,3.8rem)] leading-[1.06]'
                : 'text-[clamp(2.6rem,11.6vw,4rem)] leading-[1.1]'
            }`}
          >
            {activeSlide.displayWord[locale]}
          </motion.p>

          <motion.p
            key={`m-lead-${activeSlide.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-[38ch] font-sans text-[15px] leading-[1.58] text-alabaster/86"
          >
            {activeSlide.lead[locale]}
          </motion.p>

          <div className="mt-5 flex items-center">
            <UnchartedButton variant="white" size="lg" href={activeSlide.secondaryCta.href}>
              {activeSlide.secondaryCta.label[locale]}
            </UnchartedButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 60fps Zero-Stutter 3-Slide Hero:
 * - Mobile (`< 1024px`): `75svh` panoramic `5:4` stage fading seamlessly into `#FAFAFA` with pan-then-slide swipe.
 * - Desktop (`>= 1024px`): Sticky full-bleed `100svh` 3-slide scroll choreography with GPU opacity crossfade.
 */
export function HeroHotelSection({ locale }: HeroHotelSectionProps) {
  const outerRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 30,
    mass: 0.22,
    restDelta: 0.0005,
  });

  // Finish 100% of 3-slide progress before #about curtain rises during the final 80svh overlap
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    const contentProgress = Math.min(1, latest / 0.62);
    const nextIdx = contentProgress < 0.33 ? 0 : contentProgress < 0.67 ? 1 : 2;
    if (nextIdx !== activeIndex) setActiveIndex(nextIdx);
  });

  const heroZoom = useTransform(
    smoothProgress,
    UNIT_RANGE,
    prefersReducedMotion ? STATIC_ZOOM : HERO_ZOOM_OUT
  );
  const heroY = useTransform(
    smoothProgress,
    UNIT_RANGE,
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '5%']
  );

  const activeSlide = HERO_SLIDES[activeIndex];

  const handleSelectSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(HERO_SLIDES.length - 1, idx));
    setActiveIndex(clamped);
    if (prefersReducedMotion || !outerRef.current) return;
    const sectionTop = outerRef.current.offsetTop;
    const scrollable = outerRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetProgress = clamped === 0 ? 0.02 : clamped === 1 ? 0.28 : 0.52;
    window.scrollTo({ top: sectionTop + scrollable * targetProgress, behavior: 'smooth' });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (window.innerWidth < 1024) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (window.innerWidth < 1024) return;
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0 && activeIndex < HERO_SLIDES.length - 1) handleSelectSlide(activeIndex + 1);
    else if (delta > 0 && activeIndex > 0) handleSelectSlide(activeIndex - 1);
  };

  const handleCardAction = (action: HeroSlide['card']['action']) => {
    if (action === 'booking') {
      document.querySelector('#rooms')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'logistics') {
      document.querySelector('#logistics')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.querySelector('#journal')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      data-header-theme="dark"
      ref={outerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={
        prefersReducedMotion
          ? 'relative z-0 min-h-[100svh] w-full bg-parchment lg:h-[100svh]'
          : 'relative z-0 w-full bg-parchment lg:h-[310svh]'
      }
    >
      {/* Mobile (< 1024px): 75svh panoramic 5:4 hero fading seamlessly into #FAFAFA */}
      <MobileHeroPanoramic locale={locale} prefersReducedMotion={prefersReducedMotion} />

      {/* Desktop (>= 1024px): Sticky full-bleed 3-slide choreography */}
      <div className="sticky top-0 hidden h-[100svh] w-full items-center justify-center overflow-hidden p-0 lg:flex">
        <div className="relative h-full w-full overflow-hidden bg-arabica-deep text-alabaster">
          {/* Single GPU-scaled + parallax backdrop wrapper (oversized vertically so y-drift never exposes top/bottom seam) */}
          <motion.div
            style={{ scale: heroZoom, y: heroY }}
            className="pointer-events-none absolute inset-x-0 -inset-y-[6%] will-change-transform"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={slide.id}
                  src={slide.photo.src}
                  alt={slide.photo.alt[locale]}
                  width={2000}
                  height={1333}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  decoding="async"
                  aria-hidden={!isActive}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,scale] ${
                    slide.imgClass
                  } ${isActive ? 'scale-[1.02] opacity-100' : 'scale-[1.08] opacity-0'}`}
                />
              );
            })}
          </motion.div>

          {/* Subtle localized top/bottom vignettes — keeps the middle photography crisp & bright */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-arabica-deep/32 to-transparent"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t transition-opacity duration-[600ms] ${
              activeSlide.id === 'mua-hoa'
                ? 'from-arabica-deep/56 via-arabica-deep/22 to-transparent'
                : 'from-arabica-deep/54 via-arabica-deep/16 to-transparent'
            }`}
          />
          {/* Localized soft bottom-left radial scrim so left lockup reads crisply across all 3 desktop slides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_18%_82%,rgba(7,14,26,0.58)_0%,rgba(7,14,26,0.28)_42%,transparent_72%)]"
          />

          {/* Bottom Editorial Lockup: Unified Headline + Lead + CTAs (left) | Bright Stat Plaque (right) */}
          <div className="relative z-10 flex h-full flex-col justify-end p-5 pb-11 sm:p-8 sm:pb-16 lg:px-10 lg:pb-28">
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Left Unified Stack: Counter (mobile) + Display H1 + Lead + Dual CTAs */}
              <div className="lg:col-span-8">
                <span className="mb-2.5 block font-sans text-[11px] tracking-[0.16em] text-alabaster/80 tabular-nums lg:hidden">
                  {`0${activeIndex + 1} / 03`}
                </span>

                {activeSlide.id === 'mountain-hill' && (
                  <div className="mb-3">
                    <HeroGuestProof locale={locale} />
                  </div>
                )}

                <motion.h1
                  key={`h1-${activeSlide.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display font-bold uppercase tracking-[-0.025em] text-alabaster ${
                    activeSlide.id === 'mountain-hill'
                      ? 'text-[clamp(3.1rem,13vw,5.75rem)] leading-[1.06] lg:text-[clamp(3.8rem,6.2vw,6.1rem)]'
                      : 'text-[clamp(3.4rem,14.5vw,6.5rem)] leading-[1.12] lg:text-[clamp(4.2rem,6.8vw,6.6rem)]'
                  }`}
                >
                  {activeSlide.displayWord[locale]}
                </motion.h1>

                <motion.p
                  key={`lead-${activeSlide.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 max-w-[460px] font-sans text-[15px] leading-[1.6] text-alabaster/92"
                >
                  {activeSlide.lead[locale]}
                </motion.p>

                {/* Single story-matched CTA (Header already carries the permanent `Đặt phòng` action) */}
                <div className="mt-6 flex items-center">
                  <UnchartedButton variant="white" size="lg" href={activeSlide.secondaryCta.href}>
                    {activeSlide.secondaryCta.label[locale]}
                  </UnchartedButton>
                </div>
              </div>

              {/* Right: High-Contrast Light Stat Plaque (`#FFFFFF` / Deep Navy ink, 0px sharp) */}
              <div className="hidden justify-end lg:col-span-4 lg:flex">
                <motion.button
                  key={`stat-${activeSlide.id}`}
                  type="button"
                  onClick={() => handleCardAction(activeSlide.card.action)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex min-w-[236px] flex-col items-start justify-between rounded-none bg-alabaster/96 p-6 text-left text-arabica backdrop-blur-md transition-colors duration-250 hover:bg-alabaster cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between gap-6">
                    <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-umber tabular-nums">
                      {`0${activeIndex + 1} / 03`}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-arabica/70 transition-[transform,color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-red"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="mt-6 font-display text-[clamp(2.75rem,3.9vw,3.75rem)] font-bold leading-[0.95] tracking-[-0.025em] text-arabica tabular-nums">
                    {activeSlide.card.metric}
                  </span>

                  <span className="mt-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber whitespace-nowrap">
                    {activeSlide.card.label[locale]}
                  </span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Bottom-Center Scroll Cue (Desktop only, pinned delicately at bottom center) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 hidden justify-center lg:flex">
            <button
              type="button"
              onClick={() => handleSelectSlide(activeIndex < 2 ? activeIndex + 1 : 2)}
              aria-label={
                activeIndex < 2
                  ? locale === 'vi'
                    ? 'Cuộn để xem cảnh tiếp theo'
                    : 'Scroll to next view'
                  : locale === 'vi'
                    ? 'Cuộn xuống khám phá'
                    : 'Scroll to explore'
              }
              className="pointer-events-auto group flex flex-col items-center gap-2 text-alabaster/78 transition-opacity duration-200 hover:text-alabaster cursor-pointer"
            >
              <span className="font-sans text-[11px] uppercase tracking-[0.18em] whitespace-nowrap">
                {locale === 'vi' ? 'Khám phá' : 'Explore'}
              </span>
              <span
                aria-hidden="true"
                className="relative block h-7 w-[1px] overflow-hidden bg-alabaster/30"
              >
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: ['-100%', '100%'] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-3.5 w-full bg-alabaster will-change-transform"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
