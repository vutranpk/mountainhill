import { useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { PHOTOS } from '../../data/mountainhill';
import type { Locale } from '../../data/types';
import aboutPhoto from '../../../images/about.webp';
import blossomPhoto from '../../../images/CF075637_compressed.webp';
import coffeeHillPhoto from '../../../images/vuon-caphe.webp';
import hero1Photo from '../../../images/hero1.webp';

interface GalleryMarqueeItem {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  frameClass: string;
}

const CARD_WIDTH = 'w-[220px] sm:w-[300px]';

const ROW_ONE: GalleryMarqueeItem[] = [
  {
    id: 'r1-hero1',
    src: hero1Photo,
    alt: {
      vi: 'Toàn cảnh kiến trúc Mountain Hill giữa sườn đồi',
      en: 'Mountain Hill exterior nestled on the ridge',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'r1-about',
    src: aboutPhoto,
    alt: {
      vi: 'Không gian khuôn viên khách sạn ngập ánh nắng sáng',
      en: 'Sunlit courtyard at Mountain Hill Hotel',
    },
    frameClass: `${CARD_WIDTH} aspect-[9/10]`,
  },
  {
    id: 'r1-coffee-hill',
    src: coffeeHillPhoto,
    alt: {
      vi: 'Đồi cà phê Arabica Organic quanh khách sạn',
      en: 'Organic Arabica coffee hills around the hotel',
    },
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'r1-room-garden',
    src: PHOTOS.roomGarden.src,
    alt: PHOTOS.roomGarden.alt,
    frameClass: `${CARD_WIDTH} aspect-[9/10]`,
  },
  {
    id: 'r1-sunrise',
    src: PHOTOS.sunriseHills.src,
    alt: PHOTOS.sunriseHills.alt,
    frameClass: `${CARD_WIDTH} aspect-[4/3]`,
  },
  {
    id: 'r1-blossom',
    src: blossomPhoto,
    alt: {
      vi: 'Hoa cà phê trắng nở dịu quanh đồi Mai Sơn',
      en: 'White coffee blossoms across Mai Son slopes',
    },
    frameClass: `${CARD_WIDTH} aspect-[9/10]`,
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
}: {
  items: GalleryMarqueeItem[];
  direction: 'left' | 'right';
  speedPxPerSec: number;
  align: 'top' | 'bottom';
  locale: Locale;
  prefersReducedMotion: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const velocityRef = useRef(0);
  const isHoveredRef = useRef(false);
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
        } else if (!prefersReducedMotion && !isHoveredRef.current && now >= pauseUntilRef.current) {
          velocityRef.current = 0;
          offsetRef.current = wrapOffset(offsetRef.current + dirSign * speedPxPerSec * dt, loopWidth);
          applyTransform();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform, dirSign, prefersReducedMotion, speedPxPerSec]);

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
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="w-full cursor-grab overflow-hidden select-none touch-pan-y data-[dragging=true]:cursor-grabbing"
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
        />
      </div>
    </section>
  );
}
