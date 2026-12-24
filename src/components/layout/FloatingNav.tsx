import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe, MapPin, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, PHOTOS, SITE_META, UI_STRINGS } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import type { AppRoute } from '../../hooks/useRoute';
import { BrandLogo } from '../ui/BrandLogo';
import { UnchartedButton } from '../ui/UnchartedButton';

interface FloatingNavProps {
  locale: Locale;
  route: AppRoute;
  onNavigate: (next: AppRoute | string) => void;
  onToggleLocale: () => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

type HeaderSurface = 'hero-top' | 'dark' | 'light';

const NAV_PREVIEW_PHOTO: Record<string, string> = {
  stay: 'villaForest',
  experiences: 'cloudSea',
  explore: 'mistyDawn',
  about: 'sunriseHills',
  contact: 'sapaRidge',
};

/**
 * Minimal Luxury Resort Header + Zero-Scroll Full-Screen Flat Menu Overlay (`100dvh`):
 * - 3 symmetrical anchors: `≡ MENU` (left) · `|| MOUNTAIN HILL` (center) · `EN` + `Đặt phòng` (right).
 * - Transparent throughout pinned Hero (#top) & Facilities (#facilities); switches to Deep Midnight Navy
 *   frosted bar the instant progress exits, and Pure Gallery White (`#FAFAFA/92`) over light sections.
 * - Flat 5-item Menu Overlay (NO submenus, NO scrollbar) with GPU curtain open/close choreography
 *   and staggered item entrance/exit.
 */
export function FloatingNav({ locale, route, onNavigate, onToggleLocale, onOpenBooking }: FloatingNavProps) {
  const [surface, setSurface] = useState<HeaderSurface>(route === '/' ? 'hero-top' : 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [previewPhotoId, setPreviewPhotoId] = useState<string>('villaForest');

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const t = UI_STRINGS[locale];

  // rAF-throttled adaptive light/dark surface detection
  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const probeY = 30;

      let nextSurface: HeaderSurface = 'light';
      // Check all foreground light sections (`z-10`) first so header stays crisp dark-on-light even when a shorter
      // curtain section (`#about` 54svh on mobile) hands off to `#rooms` while `#top` still extends underneath.
      const curtainLight = document.querySelectorAll<HTMLElement>(
        '#about, #rooms, #gallery, #journal, #notes, #logistics'
      );
      let coveredByLight = false;
      for (const el of curtainLight) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          coveredByLight = true;
          break;
        }
      }

      if (!coveredByLight) {
        // Check foreground dark sections FIRST (footer `#contact-section`, `#facilities`)
        // because sticky `#top` Hero always reports `rect.top === 0` throughout the entire page!
        const foregroundDark = document.querySelectorAll<HTMLElement>(
          '[data-header-theme="dark"]:not(#top)'
        );
        let matchedDark = false;
        for (const el of foregroundDark) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > probeY) {
            nextSurface = el.id === 'facilities' ? 'hero-top' : 'dark';
            matchedDark = true;
            break;
          }
        }

        if (!matchedDark) {
          const heroEl = document.getElementById('top');
          if (heroEl && window.scrollY < window.innerHeight * 0.85) {
            nextSurface = 'hero-top';
          }
        }
      }

      setSurface((prev) => (prev === nextSurface ? prev : nextSurface));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [route]);

  // Curtain open/close lifecycle with body-scroll lock (zero double scrollbar)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      if (!dialog.open) dialog.showModal();
      // Trigger CSS transition on next paint after showModal()
      const raf = window.requestAnimationFrame(() => setMenuVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    document.body.style.overflow = '';
    setMenuVisible(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (dialog.open) {
      closeTimerRef.current = window.setTimeout(() => {
        if (dialog.open) dialog.close();
      }, reduced ? 0 : 380);
    }
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      document.body.style.overflow = '';
    };
  }, []);

  const handleOpen = () => setMenuOpen(true);
  const handleClose = () => setMenuOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (href.startsWith('#/')) {
      window.setTimeout(() => {
        onNavigate(href);
      }, 220);
      return;
    }
    const target = document.querySelector<HTMLElement>(href);
    if (!target) {
      window.setTimeout(() => {
        onNavigate(href);
      }, 220);
      return;
    }
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth' });
    }, 240);
  };

  const isDarkTone = surface === 'hero-top' || surface === 'dark';

  const barThemeClass =
    surface === 'hero-top'
      ? 'bg-transparent text-alabaster'
      : surface === 'dark'
        ? 'bg-arabica-deep/88 text-alabaster backdrop-blur-md'
        : 'bg-parchment/92 text-arabica backdrop-blur-md';

  const uniquePreviewIds = Array.from(new Set(Object.values(NAV_PREVIEW_PHOTO)));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${barThemeClass}`}
      >
        {/* Desktop >= 1024px: Symmetrical 3-anchor bar | Mobile < 1024px: [HBG + Logo] ---- [Book] */}
        <div className="relative mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:grid lg:h-[68px] lg:grid-cols-3 lg:px-10">
          {/* Desktop LEFT ANCHOR: Minimal MENU trigger */}
          <div className="hidden items-center justify-start lg:flex">
            <button
              type="button"
              onClick={handleOpen}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-label={t.menu}
              className="group inline-flex min-h-11 items-center gap-2.5 pr-3 text-left transition-opacity duration-200 hover:opacity-75 cursor-pointer"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em]">
                Menu
              </span>
            </button>
          </div>

          {/* LEFT ON MOBILE (HBG + Logo) | CENTERED ON DESKTOP (Logo) */}
          <div className="flex items-center justify-start gap-1.5 lg:justify-center">
            <button
              type="button"
              onClick={handleOpen}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-label={t.menu}
              className="inline-flex h-11 w-10 items-center justify-start transition-opacity duration-200 hover:opacity-75 cursor-pointer lg:hidden"
            >
              <Menu className="h-[20px] w-[20px]" strokeWidth={1.7} aria-hidden="true" />
            </button>

            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex min-h-11 items-center gap-2.5 transition-opacity duration-200 hover:opacity-80 whitespace-nowrap"
            >
              <BrandLogo />
            </a>
          </div>

          {/* RIGHT ANCHOR: EN (Desktop) + Primary Book Button */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 lg:gap-4">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={locale === 'vi' ? 'Switch language to English' : 'Chuyển sang Tiếng Việt'}
              className="hidden min-h-11 items-center gap-1.5 px-2 font-sans text-[11px] uppercase tracking-[0.14em] opacity-80 transition-opacity hover:opacity-100 cursor-pointer lg:inline-flex"
            >
              <Globe className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{locale === 'vi' ? 'EN' : 'VI'}</span>
            </button>

            <div className="hidden lg:block">
              <UnchartedButton
                variant={isDarkTone ? 'white' : 'dark'}
                size="sm"
                onClick={() => onOpenBooking({ mode: 'room', roomTierId: 'mountain-double' })}
              >
                {t.bookNow}
              </UnchartedButton>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking({ mode: 'room', roomTierId: 'mountain-double' })}
              className={`inline-flex h-11 items-center justify-center rounded-xl px-4 text-[12.5px] font-semibold tracking-[0.01em] transition-colors duration-250 hover:bg-brand-red hover:text-alabaster cursor-pointer whitespace-nowrap lg:hidden ${
                isDarkTone ? 'bg-alabaster text-arabica' : 'bg-arabica text-alabaster'
              }`}
            >
              {t.bookNow}
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN FLAT ZERO-SCROLL MENU OVERLAY (`100dvh`, Curtain Wipe + Stagger) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="luxury-menu-title"
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        className={`m-0 h-dvh w-screen max-w-none overflow-hidden bg-arabica-deep p-0 text-alabaster transition-[clip-path,opacity] will-change-[clip-path,opacity] open:flex open:flex-col motion-reduce:transition-none ${
          menuVisible
            ? '[clip-path:inset(0_0_0%_0)] opacity-100 duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            : '[clip-path:inset(0_0_100%_0)] opacity-0 duration-[360ms] ease-[cubic-bezier(0.7,0,0.3,1)]'
        }`}
      >
        {/* Top Bar: Mobile [× + Logo] --- [VI] | Desktop 3-anchor symmetry */}
        <div className="mx-auto flex h-[60px] w-full max-w-[1440px] shrink-0 items-center justify-between px-4 sm:px-6 lg:grid lg:h-[68px] lg:grid-cols-3 lg:px-10">
          <div className="flex items-center justify-start gap-1.5">
            <button
              type="button"
              onClick={handleClose}
              aria-label={t.close}
              className="inline-flex h-11 w-10 items-center justify-start transition-opacity hover:opacity-75 cursor-pointer lg:w-auto lg:gap-2.5 lg:pr-3"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden font-sans text-[11px] uppercase tracking-[0.18em] lg:inline">
                {locale === 'vi' ? 'Đóng' : 'Close'}
              </span>
            </button>

            <BrandLogo className="lg:hidden" />
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <span id="luxury-menu-title">
              <BrandLogo />
            </span>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 font-sans text-[11px] uppercase tracking-[0.14em] text-alabaster/80 transition-opacity hover:text-alabaster cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{locale === 'vi' ? 'EN' : 'VI'}</span>
            </button>
          </div>
        </div>

        {/* Single-Screen Body — ZERO scrollbars, ZERO submenus */}
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-8 overflow-hidden px-5 pb-8 pt-2 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:gap-16 lg:px-10 lg:pb-12">
          <div className="flex h-full flex-col justify-between lg:col-span-7">
            <nav aria-label={locale === 'vi' ? 'Danh mục trang' : 'Site navigation'} className="my-auto w-full">
              <ul className="divide-y divide-alabaster/10 border-y border-alabaster/10">
                <li
                  style={{
                    transitionDelay: menuVisible ? '80ms' : '0ms',
                  }}
                  className={`transition-[transform,opacity] duration-[460ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
                  }`}
                >
                  <a
                    href="#/"
                    aria-current={route === '/' ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, '#/')}
                    className="group flex min-h-14 items-center justify-between py-3.5 sm:py-4 lg:py-4.5"
                  >
                    <span
                      className={`font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold leading-[1.2] tracking-[-0.02em] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 ${
                        route === '/' ? 'text-brand-red' : 'text-alabaster/80 group-hover:text-alabaster'
                      }`}
                    >
                      {locale === 'vi' ? 'Trang chủ' : 'Home'}
                    </span>
                    {route === '/' ? (
                      <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 text-alabaster/45 transition-[transform,color] duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-red"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>

                {NAV_ITEMS.map((item, idx) => {
                  const targetRoute = item.href.replace(/^#/, '');
                  const isCurrent = route === targetRoute;
                  return (
                    <li
                      key={item.id}
                      onMouseEnter={() =>
                        setPreviewPhotoId(NAV_PREVIEW_PHOTO[item.id] ?? 'villaForest')
                      }
                      style={{
                        transitionDelay: menuVisible ? `${120 + idx * 45}ms` : '0ms',
                      }}
                      className={`transition-[transform,opacity] duration-[460ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
                      }`}
                    >
                      <a
                        href={item.href}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="group flex min-h-14 items-center justify-between py-3.5 sm:py-4 lg:py-4.5"
                      >
                        <span
                          className={`font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold leading-[1.2] tracking-[-0.02em] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 ${
                            isCurrent ? 'text-brand-red' : 'text-alabaster'
                          }`}
                        >
                          {item.label[locale]}
                        </span>
                        {isCurrent ? (
                          <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight
                            className="h-4 w-4 text-alabaster/45 transition-[transform,color] duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-red"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Contact & Booking Row (flush left on mobile, bottom-aligned with right address on desktop) */}
            <div
              style={{ transitionDelay: menuVisible ? '340ms' : '0ms' }}
              className={`flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 transition-[transform,opacity] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:min-h-[44px] ${
                menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              <UnchartedButton
                variant="white"
                size="md"
                onClick={() => {
                  handleClose();
                  window.setTimeout(
                    () => onOpenBooking({ mode: 'room', roomTierId: 'mountain-double' }),
                    260
                  );
                }}
              >
                {t.bookNow}
              </UnchartedButton>

              <a
                href={`tel:${SITE_META.phones[0].replace(/[^+\d]/g, '')}`}
                className="inline-flex h-11 items-center gap-2 font-sans text-[12px] text-alabaster/80 transition-colors hover:text-alabaster"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE_META.phones[0]}</span>
              </a>

              <a
                href="https://www.google.com/maps/place/K+COFFEE+Mountain+Hill/@21.2548832,103.9629346,17z/data=!4m6!3m5!1s0x31325f1985337bb3:0xcab58cd17167fa4d!8m2!3d21.2548832!4d103.9629346"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 w-full items-center gap-2 font-sans text-[11px] uppercase tracking-[0.12em] text-crema/75 transition-colors hover:text-alabaster lg:hidden"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE_META.address[locale]}</span>
              </a>
            </div>
          </div>

          {/* Right Live Preview Column (Desktop only, bottom address link aligned flush with left row) */}
          <div
            style={{ transitionDelay: menuVisible ? '160ms' : '0ms' }}
            className={`hidden flex-col justify-between transition-[transform,opacity] duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:col-span-5 lg:flex motion-reduce:transition-none ${
              menuVisible ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
            }`}
          >
            <div className="relative my-auto h-[min(64vh,540px)] w-full overflow-hidden rounded-none bg-arabica">
              {uniquePreviewIds.map((pid) => {
                const photo = PHOTOS[pid];
                if (!photo) return null;
                const isShown = pid === previewPhotoId;
                return (
                  <img
                    key={pid}
                    src={photo.src}
                    alt={photo.alt[locale]}
                    width={960}
                    height={1200}
                    loading="eager"
                    decoding="async"
                    aria-hidden={!isShown}
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      pid === 'villaForest'
                        ? isShown
                          ? 'scale-[1.09] object-[center_62%] opacity-100'
                          : 'scale-[1.13] object-[center_62%] opacity-0'
                        : isShown
                          ? 'scale-100 object-center opacity-100'
                          : 'scale-[1.04] object-center opacity-0'
                    }`}
                  />
                );
              })}
            </div>
            <a
              href="https://www.google.com/maps/place/K+COFFEE+Mountain+Hill/@21.2548832,103.9629346,17z/data=!4m6!3m5!1s0x31325f1985337bb3:0xcab58cd17167fa4d!8m2!3d21.2548832!4d103.9629346"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-11 items-center gap-2 font-sans text-[11px] uppercase tracking-[0.14em] text-crema/75 transition-colors hover:text-alabaster"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="underline-offset-4 group-hover:underline">{SITE_META.address[locale]}</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
