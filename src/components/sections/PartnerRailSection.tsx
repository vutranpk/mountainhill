import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import type { Locale } from '../../data/types';

interface PartnerRailSectionProps {
  locale: Locale;
}

const PARTNER_NAMES = [
  'PHÚC SINH GROUP',
  'MOUNTAIN HILL',
  'BLUE SƠN LA',
  'RAINFOREST ALLIANCE',
  'K COFFEE MOUNTAIN HILL',
  'CASCARA SƠN LA',
  'MAI SƠN · 1,050M',
];

/**
 * Exact GoUncharted "03 Partners — Logos scroll speed (code)":
 * Rectangular hairline-bordered sand cards gliding horizontally with scroll velocity.
 */
export function PartnerRailSection({ locale }: PartnerRailSectionProps) {
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (paused || prefersReducedMotion) return;

    let moveBy = directionFactor.current * 2.0 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 3);

    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <section
      aria-label={locale === 'vi' ? 'Bảo chứng thương hiệu' : 'Brand & heritage marks'}
      className="bg-parchment py-10 text-arabica sm:py-14"
    >
      <div className="relative overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex w-max items-stretch gap-4 px-2 will-change-transform"
        >
          {[...PARTNER_NAMES, ...PARTNER_NAMES].map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              aria-hidden={idx >= PARTNER_NAMES.length}
              className="flex h-[108px] w-[210px] shrink-0 items-center justify-center rounded-[16px] border border-arabica/10 bg-sand/50 px-5 text-center sm:h-[124px] sm:w-[230px]"
            >
              <span className="font-sans text-xs font-bold uppercase tracking-[0.06em] text-arabica">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-4 flex max-w-[1400px] justify-end px-5 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={
            paused
              ? locale === 'vi'
                ? 'Tiếp tục chạy dải logo'
                : 'Resume logo rail'
              : locale === 'vi'
                ? 'Tạm dừng dải logo'
                : 'Pause logo rail'
          }
          className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-umber transition-colors hover:text-arabica cursor-pointer"
        >
          {paused ? (
            <Play className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{paused ? (locale === 'vi' ? 'Chạy' : 'Play') : locale === 'vi' ? 'Tạm dừng' : 'Pause'}</span>
        </button>
      </div>
    </section>
  );
}
