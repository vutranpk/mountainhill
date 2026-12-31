import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import type { Locale } from '../../data/types';
import { toAppUrl } from '../../hooks/useRoute';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { UnchartedButton } from '../ui/UnchartedButton';
import aboutPhoto from '../../../images/about.webp';

interface StatementSectionProps {
  locale: Locale;
}

const SCROLL_OFFSET: ['start 0.85', 'center 0.5'] = ['start 0.85', 'center 0.5'];
const IMAGE_OFFSET: ['start end', 'end start'] = ['start end', 'end start'];

function LitWord({
  word,
  progress,
  range,
  disabled,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  disabled: boolean;
}) {
  const opacity = useTransform(progress, range, [disabled ? 1 : 0.42, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

/**
 * Pure Full-Screen Editorial Statement (`min-h-[100svh]`):
 * - Monumental scroll-lit statement + single unboxed `Xem thêm ↗` link.
 * - Zero eyebrow, zero bottom stat clutter, zero unnecessary borders.
 */
export function StatementSection({ locale }: StatementSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: SCROLL_OFFSET,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.22,
    restDelta: 0.0005,
  });

  const { scrollYProgress: imgScroll } = useScroll({
    target: ref,
    offset: IMAGE_OFFSET,
  });

  const smoothImgScroll = useSpring(imgScroll, {
    stiffness: 140,
    damping: 28,
    mass: 0.25,
    restDelta: 0.0005,
  });

  const photoY = useTransform(smoothImgScroll, [0, 1], prefersReducedMotion ? [0, 0] : [20, -20]);

  const statement =
    locale === 'vi'
      ? 'Nơi ánh sáng vùng cao và đồi mây gặp nhau, có một nơi tĩnh lặng ở độ cao 1.050m đáng để bạn dừng lại vài ngày.'
      : 'Where highland light and morning mist agree, a private sanctuary above 1,050 meters is worth slowing down for.';

  const words = statement.split(' ');

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 flex min-h-[54svh] flex-col justify-center bg-transparent text-arabica lg:min-h-[100svh]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 px-5 py-20 sm:gap-10 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-20 lg:px-10 lg:py-36">
        {/* Eyebrow + Scroll-lit Statement + Text Link (below photo on Mobile, left on Desktop) */}
        <div
          data-parallax-title=""
          className="order-2 flex flex-col items-start gap-5 lg:order-1 lg:col-span-7 lg:gap-8"
        >
          <SectionEyebrow>
            {locale === 'vi' ? 'Về Mountain Hill' : 'About Mountain Hill'}
          </SectionEyebrow>
          <p className="max-w-[20ch] font-display text-[clamp(1.9rem,7.2vw,3.75rem)] font-medium leading-[1.28] tracking-[-0.02em] text-arabica sm:max-w-[22ch] lg:max-w-[19ch] lg:leading-[1.26]">
            {words.map((w, i) => {
              const start = i / words.length;
              const end = Math.min(1, start + 1.8 / words.length);
              return (
                <LitWord
                  key={`${w}-${i}`}
                  word={w}
                  progress={smoothProgress}
                  range={[start, end]}
                  disabled={prefersReducedMotion}
                />
              );
            })}
          </p>

          <UnchartedButton variant="link" href={toAppUrl('/ve-chung-toi', locale)}>
            {locale === 'vi' ? 'Về chúng tôi' : 'About us'}
          </UnchartedButton>
        </div>

        {/* Sharp 0px Photo (shown on Mobile & Desktop — courtyard in highland light) */}
        <figure className="order-1 w-full lg:order-2 lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-sand sm:aspect-[16/10] lg:aspect-[4/5]">
            <motion.img
              src={aboutPhoto}
              alt={
                locale === 'vi'
                  ? 'Không gian tĩnh lặng Phúc Sinh Mountain Hill giữa ánh sáng vùng cao và đồi mây'
                  : 'Quiet hillside sanctuary at Phuc Sinh Mountain Hill in soft highland light'
              }
              width={1400}
              height={788}
              loading="lazy"
              decoding="async"
              style={{ y: photoY }}
              className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-center will-change-transform"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
