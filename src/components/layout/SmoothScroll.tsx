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

    const onTick = () => {
      lenis.raf(performance.now());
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
      if (window.location.hash !== hash) {
        window.history.replaceState(null, '', hash);
      }

      // Compute absolute document Y explicitly so sticky wrappers (like #top Hero) never offset the scroll
      const startY = window.scrollY;
      const top = Math.max(0, target.getBoundingClientRect().top + startY - 24);
      lenis.resize();
      lenis.scrollTo(top, {
        duration: 1.0,
        force: true,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });

      // Fallback guarantee: if Lenis doesn't start moving within 120ms, scroll natively
      window.setTimeout(() => {
        if (Math.abs(window.scrollY - startY) < 4 && Math.abs(top - startY) > 10) {
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 120);
    };
    document.addEventListener('click', onAnchorClick);

    // Register GSAP ScrollTrigger parallax & editorial reveal scenes inside one clean context.
    // Uses a WeakSet + MutationObserver so lazy-loaded subpages (`React.lazy` + `Suspense`) ALWAYS
    // receive footer `[data-parallax-bg]` and all scroll animations as soon as they mount!
    const bound = new WeakSet<HTMLElement>();
    const ctx = gsap.context(() => {});

    const bindScenes = () => {
      let added = false;

      ctx.add(() => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          if (bound.has(el)) return;
          bound.add(el);
          added = true;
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

        gsap.utils.toArray<HTMLElement>('[data-parallax-inner]').forEach((img) => {
          if (bound.has(img)) return;
          bound.add(img);
          added = true;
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

        gsap.utils.toArray<HTMLElement>('[data-parallax-title]').forEach((el) => {
          if (bound.has(el)) return;
          bound.add(el);
          added = true;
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

        gsap.utils.toArray<HTMLElement>('[data-parallax-sub]').forEach((el) => {
          if (bound.has(el)) return;
          bound.add(el);
          added = true;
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

        gsap.utils.toArray<HTMLElement>('[data-parallax-item]').forEach((el) => {
          if (bound.has(el)) return;
          bound.add(el);
          added = true;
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

        gsap.utils.toArray<HTMLElement>('[data-parallax-bg]').forEach((bg) => {
          if (bound.has(bg)) return;
          bound.add(bg);
          added = true;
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

      if (added) {
        ScrollTrigger.refresh();
      }
    };

    bindScenes();

    let observeRaf = 0;
    const mainEl = document.getElementById('main-content');
    const observer = mainEl
      ? new MutationObserver(() => {
          if (!observeRaf) {
            observeRaf = window.requestAnimationFrame(() => {
              observeRaf = 0;
              bindScenes();
            });
          }
        })
      : null;
    if (observer && mainEl) {
      observer.observe(mainEl, { childList: true, subtree: true });
    }

    // Keep ScrollTrigger measurements accurate once web fonts & images settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      if (observeRaf) window.cancelAnimationFrame(observeRaf);
      observer?.disconnect();
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [route]);

  return null;
}
