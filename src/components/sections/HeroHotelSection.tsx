import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { KeyRound, Mountain, Star } from 'lucide-react';
import {
  GUEST_MORE_BADGE,
  GUEST_PROFILES,
  GUEST_RATING,
  GUEST_SOCIAL_PROOF,
} from '../../data/guests';
import type { BookingPrefill, Locale } from '../../data/types';
import { UnchartedButton } from '../ui/UnchartedButton';
import heroResortPhoto from '../../../images/hero1.webp';

interface HeroHotelSectionProps {
  locale: Locale;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  introActive?: boolean;
}

function HeroGuestProof({ locale }: { locale: Locale }) {
  return (
    <a
      href="#notes"
      onClick={(e) => {
        e.preventDefault();
        document.querySelector('#notes')?.scrollIntoView({ behavior: 'smooth' });
      }}
      className="group relative inline-flex items-center gap-3 transition-opacity duration-200 hover:opacity-95 before:absolute before:-inset-y-1.5 before:inset-x-0"
    >
      <div className="flex -space-x-2" aria-hidden="true">
        {GUEST_PROFILES.slice(0, 3).map((guest) =>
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
 * Pure Cinema Single-Frame Hero (`hero-2.webp` sea of clouds):
 * - Clean `100svh` viewport (zero sticky scroll-jacking, zero multi-slide fatigue).
 * - Gentle Ken Burns entrance + GPU scroll parallax (`y`, `scale`, soft scrim deepen).
 * - Single semantic `<h1>`, verified guest proof strip, and clear `Explore rooms` CTA.
 */
export function HeroHotelSection({ locale, introActive = false }: HeroHotelSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const baseDelay = introActive ? 2.65 : 0;

  // Subtle Desktop Mouse Depth Parallax only (ZERO JS scroll handlers inside sticky Hero!)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 110, damping: 26, mass: 0.4 });
  const mouseY = useSpring(rawMouseY, { stiffness: 110, damping: 26, mass: 0.4 });

  // #6 Subtle 3D Perspective Tilt + counter-depth on the editorial lockup (Desktop only)
  const copyOffsetX = useTransform(mouseX, [-12, 12], [7, -7]);
  const copyOffsetY = useTransform(mouseY, [-7, 7], [4, -4]);
  const copyRotateY = useTransform(mouseX, [-12, 12], [-1.3, 1.3]);
  const copyRotateX = useTransform(mouseY, [-7, 7], [1.1, -1.1]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(-nx * 24);
    rawMouseY.set(-ny * 14);
  };

  const handlePointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      data-header-theme="dark"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={locale === 'vi' ? 'Giới thiệu Mountain Hill' : 'Mountain Hill Introduction'}
      className="sticky top-0 z-0 h-[100svh] min-h-[600px] w-full overflow-hidden bg-arabica-deep text-alabaster"
    >
      {/* Full-bleed on Desktop; top `70%` panoramic frame dissolving smoothly into #070E1A on Mobile */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: mouseX, y: mouseY }}
        className="absolute inset-x-0 top-0 h-[70%] overflow-hidden will-change-transform lg:-inset-4 lg:h-auto"
      >
        <img
          src={heroResortPhoto}
          alt={
            locale === 'vi'
              ? 'Không gian nghỉ dưỡng Phúc Sinh Mountain Hill giữa đồi xanh Sơn La'
              : 'Phuc Sinh Mountain Hill sanctuary surrounded by emerald Son La hills'
          }
          width={1920}
          height={1080}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center will-change-transform motion-safe:animate-[hero-breath_18s_ease-in-out_infinite]"
        />
        {/* Seamless Mobile bottom dissolve from photo into deep #070E1A Hero canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-arabica-deep via-arabica-deep/55 to-transparent lg:hidden"
        />
      </motion.div>

      {/* Light edge-only scrims so sunrise sky & building shine brightly untouched */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-arabica-deep/32 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[48%] bg-gradient-to-t from-arabica-deep/68 via-arabica-deep/24 to-transparent lg:block"
      />

      {/* Editorial Bottom Row: Left Lockup + Right Highland Plaque (Desktop) */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-end justify-between gap-8 px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20 lg:[perspective:1200px]">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: copyOffsetX,
                  y: copyOffsetY,
                  rotateX: copyRotateX,
                  rotateY: copyRotateY,
                }
          }
          className="w-full will-change-transform lg:w-auto lg:[transform-style:preserve-3d]"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay + 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3"
          >
            <HeroGuestProof locale={locale} />
          </motion.div>

          {/* #7 Staggered Curtain Mask Reveal + Letter-Tracking Settle for primary H1 */}
          <h1 className="max-w-[11ch] text-balance font-display text-[clamp(2.55rem,10.5vw,5.4rem)] font-bold uppercase leading-[1.04] tracking-[-0.025em] text-alabaster [text-shadow:0_2px_28px_rgba(7,14,26,0.3)]">
            <span className="-my-1.5 block overflow-hidden py-1.5">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: '108%', letterSpacing: '0.06em' }
                }
                animate={{ y: '0%', letterSpacing: '-0.025em' }}
                transition={{ duration: 1.02, delay: baseDelay + 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="block will-change-transform"
              >
                {locale === 'vi' ? 'Chốn nghỉ trên cao' : 'Highland sanctuary'}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: baseDelay + 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 max-w-[40ch] text-pretty font-sans text-[15px] leading-[1.6] text-alabaster/90 sm:text-[16px]"
          >
            {locale === 'vi'
              ? 'Sáng yên tĩnh, sương núi ngang hiên và cà phê ngay dưới sườn đồi.'
              : 'Quiet mornings, mountain mist, and coffee grown steps from your door.'}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: baseDelay + 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            <UnchartedButton
              variant="white"
              href="#rooms"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#rooms')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {locale === 'vi' ? 'Xem hạng phòng' : 'Explore rooms'}
            </UnchartedButton>
          </motion.div>
        </motion.div>

        {/* Right Editorial 2-Column Highland Plaque (Desktop only — symmetric 3-row hierarchy) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: baseDelay + 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="hidden shrink-0 items-stretch gap-7 pb-0.5 text-right text-alabaster [text-shadow:0_1px_16px_rgba(7,14,26,0.45)] lg:flex"
        >
          <div className="flex flex-col items-end">
            <KeyRound
              className="mb-2 h-4 w-4 text-alabaster/78"
              strokeWidth={1.45}
              aria-hidden="true"
            />
            <span className="font-display text-[24px] font-semibold leading-none tracking-[-0.02em] tabular-nums whitespace-nowrap">
              {locale === 'vi' ? '15 phòng' : '15 keys'}
            </span>
            <span className="mt-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-alabaster/68">
              {locale === 'vi' ? 'Riêng tư' : 'Private'}
            </span>
          </div>

          <span aria-hidden="true" className="my-1 w-[1px] bg-alabaster/28" />

          <div className="flex flex-col items-end">
            <Mountain
              className="mb-2 h-4 w-4 text-alabaster/78"
              strokeWidth={1.45}
              aria-hidden="true"
            />
            <span className="font-display text-[24px] font-semibold leading-none tracking-[-0.02em] tabular-nums whitespace-nowrap">
              {locale === 'vi' ? '1.050m' : '1,050m'}
            </span>
            <span className="mt-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-alabaster/68">
              {locale === 'vi' ? 'Độ cao' : 'Elevation'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom-Center Scroll Cue (Desktop only) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 hidden justify-center lg:flex">
        <button
          type="button"
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label={locale === 'vi' ? 'Cuộn xuống khám phá' : 'Scroll to explore'}
          className="pointer-events-auto group flex flex-col items-center gap-2 text-alabaster/80 transition-opacity duration-200 hover:text-alabaster cursor-pointer"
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
    </section>
  );
}
