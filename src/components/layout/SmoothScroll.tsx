import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  route?: string;
}

/**
 * Global Momentum Scroll (Lenis) + GSAP ScrollTrigger Choreography:
 * - Liquid inertia scrolling on Desktop (`lerp: 0.09`, `smoothWheel: true`).
 * - Preserves crisp native touch scrolling on Mobile (`syncTouch: false`).
 * - Automatically bypassed for `prefers-reduced-motion: reduce`.
 * - Drives subtle GPU-only `[data-parallax-inner]`, `[data-parallax-bg]`, and `[data-reveal]` scenes.
 */
export function SmoothScroll({ route = '/' }: SmoothScrollProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smoothly route same-page anchor links through Lenis inertia (ignore hash routes `#/...`)
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#' || hash.startsWith('#/')) return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    };
    document.addEventListener('click', onAnchorClick);

    // Register GSAP ScrollTrigger parallax & editorial reveal scenes inside one clean context
    const ctx = gsap.context(() => {
      // Subtle vertical reveal on editorial headings marked `[data-reveal]`
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // GPU-only inner image parallax (`yPercent`) for room/card frames
      gsap.utils.toArray<HTMLElement>('[data-parallax-inner]').forEach((img) => {
        const trigger = img.parentElement ?? img;
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      // Layered parallax drift on section headings
      gsap.utils.toArray<HTMLElement>('[data-parallax-title]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });

      // Deeper counter-depth parallax on section subtitles
      gsap.utils.toArray<HTMLElement>('[data-parallax-sub]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      });

      // Tactile floating depth on editorial items & cards
      gsap.utils.toArray<HTMLElement>('[data-parallax-item]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      });

      // Deep background parallax for full-bleed Footer (`bien may.png`)
      gsap.utils.toArray<HTMLElement>('[data-parallax-bg]').forEach((bg) => {
        const trigger = bg.parentElement ?? bg;
        gsap.fromTo(
          bg,
          { yPercent: -12, scale: 1.18 },
          {
            yPercent: 12,
            scale: 1.18,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });

    // Keep ScrollTrigger measurements accurate once web fonts & images settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [route]);

  return null;
}
