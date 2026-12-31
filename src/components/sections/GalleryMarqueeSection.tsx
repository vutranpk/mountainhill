import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import type { Locale } from '../../data/types';
import exp27 from '../../../images/web/27.webp';
import exp28 from '../../../images/web/28.webp';
import exp29 from '../../../images/web/29.webp';
import exp30 from '../../../images/web/30.webp';
import exp31 from '../../../images/web/31.webp';
import exp32 from '../../../images/web/32.webp';
import exp33 from '../../../images/web/33.webp';
import exp34 from '../../../images/web/34.webp';
import exp35 from '../../../images/web/35.webp';
import exp36 from '../../../images/web/36.webp';
import exp37 from '../../../images/web/37.webp';
import exp38 from '../../../images/web/38.webp';

interface GalleryMarqueeItem {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  frameClass: string;
}

const CARD_WIDTH = 'w-[220px] sm:w-[300px]';

// Real guest experience photos (27–38) alternating landscape (4:3) & portrait (3:4) to match native ratios
const ROW_ONE: GalleryMarqueeItem[] = [
  {
    id: 'exp-28',
    src: exp28,
    alt: {
      vi: 'Đoàn khách dạo bộ bên hồ nước giữa thung lũng núi xanh',
      en: 'Guests strolling beside the quiet highland lake',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'exp-27',
    src: exp27,
    alt: {
      vi: 'Đoàn du khách chụp ảnh lưu niệm giữa đồi cà phê Sơn La',
      en: 'Tour group smiling amid lush Son La coffee hills',
    },
    frameClass: `${CARD_WIDTH} aspect-[3/4]`,
  },
  {
    id: 'exp-30',
    src: exp30,
    alt: {
      vi: 'Nhóm bạn trẻ hào hứng khám phá cung đường hoa cà phê',
      en: 'Young travelers exploring the coffee hill trail together',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'exp-29',
    src: exp29,
    alt: {
      vi: 'Tự tay hái những chùm quả cà phê chín đỏ trên cành',
      en: 'Hand-picking ripe crimson coffee cherries during harvest',
    },
    frameClass: `${CARD_WIDTH} aspect-[3/4]`,
  },
  {
    id: 'exp-32',
    src: exp32,
    alt: {
      vi: 'Con đường đất đỏ rợp hoa cà phê trắng nở dọc triền đồi',
      en: 'Red dirt path lined with blooming white coffee blossoms',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'exp-31',
    src: exp31,
    alt: {
      vi: 'Toàn cảnh hồ thung lũng và ruộng bậc thang quanh đồi cà phê',
      en: 'Valley lake and terraced rice fields nestled beneath coffee hills',
    },
    frameClass: `${CARD_WIDTH} aspect-[3/4]`,
  },
  {
    id: 'exp-34',
    src: exp34,
    alt: {
      vi: 'Khung cảnh hồ núi rộng thoáng và sườn đồi xanh mướt',
      en: 'Panoramic view of the highland reservoir and coffee slopes',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'exp-33',
    src: exp33,
    alt: {
      vi: 'Ánh lửa trại bập bùng bên nhà sàn gỗ trong đêm cao nguyên',
      en: 'Evening campfire glowing beside the traditional wooden stilt house',
    },
    frameClass: `${CARD_WIDTH} aspect-[3/4]`,
  },
  {
    id: 'exp-36',
    src: exp36,
    alt: {
      vi: 'Hướng dẫn viên giới thiệu về mùa vụ cùng du khách trên vườn cà phê',
      en: 'Guide sharing harvest stories with guests carrying a woven basket',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'exp-35',
    src: exp35,
    alt: {
      vi: 'Cặp đôi săn biển mây bình minh trên sống núi Tây Bắc',
      en: 'Couple walking along a ridge above the sunrise sea of clouds',
    },
    frameClass: `${CARD_WIDTH} aspect-[3/4]`,
  },
  {
    id: 'exp-38',
    src: exp38,
    alt: {
      vi: 'Đêm giao lưu quây quần bên bếp lửa dưới ánh đèn vàng sân vườn',
      en: 'Guests gathering around the evening firepit under warm string lights',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'exp-37',
    src: exp37,
    alt: {
      vi: 'Tách cà phê sớm bên ban công nhìn ra hồ và sương núi',
      en: 'Morning coffee on the balcony overlooking misty hills and pond',
    },
    frameClass: `${CARD_WIDTH} aspect-[3/4]`,
  },
];

interface GalleryMarqueeSectionProps {
  locale: Locale;
}

function wrapOffset(value: number, loopWidth: number): number {
  if (loopWidth <= 0) return value;
  let next = value % loopWidth;
  if (next > 0) next -= loopWidth;
  // Keep offset inside [-2 * loopWidth, -loopWidth) so both left & right edges stay filled with 3 copies.
  return next - loopWidth;
}

function MarqueeRow({
  items,
  direction,
  speedPxPerSec,
  align,
  locale,
  prefersReducedMotion,
  isPaused,
}: {
  items: GalleryMarqueeItem[];
  direction: 'left' | 'right';
  speedPxPerSec: number;
  align: 'top' | 'bottom';
  locale: Locale;
  prefersReducedMotion: boolean;
  isPaused: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const velocityRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const pointerIdRef = useRef<number | null>(null);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);

  const looped = [...items, ...items, ...items];
  const alignClass = align === 'bottom' ? 'items-end' : 'items-start';
  const dirSign = direction === 'left' ? -1 : 1;

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }, []);

  const measureLoopWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const nextWidth = track.scrollWidth / 3;
    if (nextWidth > 0) {
      loopWidthRef.current = nextWidth;
      offsetRef.current = wrapOffset(offsetRef.current, nextWidth);
      applyTransform();
    }
  }, [applyTransform]);

  useEffect(() => {
    measureLoopWidth();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measureLoopWidth);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measureLoopWidth]);

  useEffect(() => {
    let rafId = 0;
    let prevTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prevTs) / 1000, 0.05);
      prevTs = now;

      const loopWidth = loopWidthRef.current;
      if (loopWidth > 0 && !isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 8) {
          // Smooth inertia glide after releasing a drag/swipe
          offsetRef.current = wrapOffset(offsetRef.current + velocityRef.current * dt, loopWidth);
          velocityRef.current *= Math.pow(0.06, dt);
          applyTransform();
        } else if (
          !prefersReducedMotion &&
          !isPaused &&
          !isHoveredRef.current &&
          !isFocusedRef.current &&
          now >= pauseUntilRef.current
        ) {
          velocityRef.current = 0;
          offsetRef.current = wrapOffset(offsetRef.current + dirSign * speedPxPerSec * dt, loopWidth);
          applyTransform();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform, dirSign, isPaused, prefersReducedMotion, speedPxPerSec]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    isDraggingRef.current = true;
    pointerIdRef.current = event.pointerId;
    lastXRef.current = event.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = 'true';
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== event.pointerId) return;
    const now = performance.now();
    const dx = event.clientX - lastXRef.current;
    const dt = Math.max((now - lastTimeRef.current) / 1000, 0.008);

    lastXRef.current = event.clientX;
    lastTimeRef.current = now;

    // Blend velocity for natural release inertia
    const instantVelocity = dx / dt;
    velocityRef.current = velocityRef.current * 0.4 + instantVelocity * 0.6;

    offsetRef.current = wrapOffset(offsetRef.current + dx, loopWidthRef.current);
    applyTransform();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    isDraggingRef.current = false;
    pointerIdRef.current = null;
    pauseUntilRef.current = performance.now() + 1400;
    // Clamp release velocity so fast flicks feel crisp without flying out of control
    velocityRef.current = Math.max(-1400, Math.min(1400, velocityRef.current));
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    delete event.currentTarget.dataset.dragging;
  };

  return (
    <div
      ref={viewportRef}
      role="region"
      data-cursor-type="drag"
      data-cursor-label={locale === 'vi' ? 'KÉO' : 'DRAG'}
      aria-label={locale === 'vi' ? 'Kéo ngang để xem thêm ảnh' : 'Drag horizontally to browse gallery photos'}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') isHoveredRef.current = true;
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') isHoveredRef.current = false;
      }}
      onFocusCapture={() => {
        isFocusedRef.current = true;
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          isFocusedRef.current = false;
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={
        prefersReducedMotion
          ? 'w-full overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-8 lg:px-10'
          : 'w-full cursor-grab overflow-hidden select-none touch-pan-y data-[dragging=true]:cursor-grabbing'
      }
    >
      <div
        ref={trackRef}
        className={`flex w-max ${alignClass} gap-4 will-change-transform sm:gap-6`}
      >
        {looped.map((item, idx) => {
          const isDuplicate = idx < items.length || idx >= items.length * 2;
          return (
            <figure
              key={`${item.id}-${idx}`}
              aria-hidden={isDuplicate}
              className={`group relative shrink-0 overflow-hidden rounded-none bg-sand ${item.frameClass}`}
            >
              <img
                src={item.src}
                alt={isDuplicate ? '' : item.alt[locale]}
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Minimal Editorial Gallery Marquee:
 * - Monumental pale `GALLERY` watermark (VI & EN) sitting behind Row 1 photos with gentle GPU scroll parallax.
 * - Continuous GPU auto-drift plus full bidirectional drag/swipe with inertia on Desktop & Mobile.
 * - Equal width (`w-[220px] sm:w-[300px]`), gently alternating `4:3` & `9:10`.
 */
export function GalleryMarqueeSection({ locale }: GalleryMarqueeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.25,
    restDelta: 0.0005,
  });
  const watermarkY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, -24]
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-label="Gallery"
      className="relative z-10 overflow-x-clip bg-transparent pt-20 pb-20 text-arabica sm:pt-32 sm:pb-28 lg:pt-44 lg:pb-36"
    >
      {/* Monumental pale watermark tucked behind marquee photos (no vertical overflow clipping) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 z-0 flex justify-center select-none sm:top-10 lg:top-10"
      >
        <motion.span
          style={{ y: watermarkY }}
          className="font-display text-[clamp(4.15rem,17.2vw,17.5rem)] font-bold uppercase leading-none tracking-[0.02em] text-arabica/[0.07] whitespace-nowrap will-change-transform"
        >
          Gallery
        </motion.span>
      </div>

      {/* Single interactive marquee track overlapping the lower edge of the watermark */}
      <div className="relative z-10">
        <MarqueeRow
          items={ROW_ONE}
          direction="left"
          speedPxPerSec={38}
          align="bottom"
          locale={locale}
          prefersReducedMotion={prefersReducedMotion}
          isPaused={isPaused}
        />

        {!prefersReducedMotion && (
          <div className="mx-auto mt-6 flex max-w-[1400px] justify-end px-5 sm:px-8 lg:px-10">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={
                isPaused
                  ? locale === 'vi'
                    ? 'Tiếp tục chạy thư viện ảnh'
                    : 'Play gallery marquee'
                  : locale === 'vi'
                    ? 'Tạm dừng thư viện ảnh'
                    : 'Pause gallery marquee'
              }
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-arabica/18 bg-parchment/90 px-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-arabica transition-colors hover:border-arabica hover:bg-arabica hover:text-alabaster cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Chạy' : 'Play'}</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Dừng' : 'Pause'}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
