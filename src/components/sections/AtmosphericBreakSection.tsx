import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PHOTOS } from '../../data/mountainhill';
import type { Locale } from '../../data/types';

interface AtmosphericBreakSectionProps {
  locale: Locale;
}

/**
 * Exact GoUncharted "05 Fly Through":
 * Warm cream #F5F1EA canvas with centered light display text + a sweeping
 * horizontal parallax photo frame gliding across on scroll.
 */
export function AtmosphericBreakSection({ locale }: AtmosphericBreakSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const frameX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-28%', '28%']);
  const frameOpacity = useTransform(scrollYProgress, [0.1, 0.45, 0.8], prefersReducedMotion ? [1, 1, 1] : [0.25, 1, 0.25]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[72svh] flex-col items-center justify-center overflow-hidden bg-parchment py-20 text-arabica"
    >
      <div className="relative z-10 px-6 text-center">
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-umber">
          {locale === 'vi' ? 'ĐƯỜNG LÊN MAI SƠN · QL6' : 'GETTING THERE · HIGHWAY 6'}
        </p>
        <h2 className="mt-3 font-sans text-[clamp(2.25rem,6vw,5.2rem)] font-light leading-[1.05] tracking-[-0.03em] text-arabica">
          {locale === 'vi' ? 'Năm giờ rời phố lên mây.' : 'Five hours to the clouds.'}
        </h2>
      </div>

      {/* Sweeping horizontal scroll-driven photo passage */}
      <motion.div
        style={{ x: frameX, opacity: frameOpacity }}
        aria-hidden="true"
        className="pointer-events-none relative mt-10 w-[85vw] max-w-[820px] overflow-hidden rounded-[24px] border border-arabica/12 bg-sand will-change-transform"
      >
        <img
          src={PHOTOS.cloudSea.src}
          alt=""
          width={1200}
          height={600}
          loading="lazy"
          className="aspect-[16/7] w-full object-cover"
        />
      </motion.div>
    </section>
  );
}
