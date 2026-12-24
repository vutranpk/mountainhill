import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PHOTOS, UI_STRINGS } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import type { AppRoute } from '../../hooks/useRoute';
import { BrandLogo } from '../ui/BrandLogo';
import { TOPO_RIDGE_EAST } from '../ui/topoPaths';
import { UnchartedButton } from '../ui/UnchartedButton';

interface FloatingNavProps {
  locale: Locale;
  route: AppRoute;
  onNavigate: (next: AppRoute | string) => void;
  onToggleLocale: () => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

type HeaderSurface = 'hero-top' | 'light';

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
        const facilitiesEl = document.getElementById('facilities');
        const facilitiesRect = facilitiesEl?.getBoundingClientRect();
        const inFacilities = Boolean(
          facilitiesRect && facilitiesRect.top <= probeY && facilitiesRect.bottom > probeY
        );

        const footerEl = document.getElementById('contact-section');
        const footerRect = footerEl?.getBoundingClientRect();
        const inFooter = Boolean(
          footerRect && footerRect.top <= probeY && footerRect.bottom > probeY
        );

        const heroEl = document.getElementById('top');
        const inHero = Boolean(heroEl && window.scrollY < window.innerHeight * 0.85);

        if (inFacilities) {
          nextSurface = 'hero-top';
        } else if (inFooter) {
          nextSurface = 'light';
        } else if (inHero) {
          nextSurface = 'hero-top';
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

  const isDarkTone = surface === 'hero-top';

  const barThemeClass =
    surface === 'hero-top'
      ? 'bg-transparent text-alabaster'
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

      {/* FULL-SCREEN TOPOGRAPHIC CONTOUR MENU (`100dvh`, Zero Scroll, Matches Hero Intro) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="luxury-menu-title"
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        className={`fixed inset-0 m-0 h-dvh w-screen max-w-none overflow-hidden bg-arabica-deep p-0 text-alabaster transition-[clip-path,opacity] will-change-[clip-path,opacity] open:flex open:flex-col motion-reduce:transition-none ${
          menuVisible
            ? '[clip-path:inset(0_0_0%_0)] opacity-100 duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            : '[clip-path:inset(0_0_100%_0)] opacity-0 duration-[360ms] ease-[cubic-bezier(0.7,0,0.3,1)]'
        }`}
      >
        {/* Subtle Organic Topographic Contour Backdrop (coherent with HeroElevationIntro) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {TOPO_RIDGE_EAST.map((path, idx) => (
            <path
              key={idx}
              d={path.d}
              fill="none"
              stroke="#FAFAFA"
              strokeOpacity={path.index ? 0.1 : 0.05}
              strokeWidth={path.index ? 1.05 : 0.75}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* Top Bar: Mobile [× + Logo] --- [VI] | Desktop 3-anchor symmetry */}
        <div className="relative z-10 mx-auto flex h-[60px] w-full max-w-[1440px] shrink-0 items-center justify-between px-4 sm:px-6 lg:grid lg:h-[68px] lg:grid-cols-3 lg:px-10">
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

        {/* Single-Screen Body — Ultra-minimal borderless stack + small 16:10 preview card */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1080px] flex-1 items-center overflow-hidden px-5 pb-12 pt-4 sm:px-8 lg:px-10">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <nav
              aria-label={locale === 'vi' ? 'Danh mục trang' : 'Site navigation'}
              className="lg:col-span-6"
            >
              <ul className="group/menu flex flex-col gap-1 sm:gap-1.5">
                {[
                  { id: 'home', href: '#/', targetRoute: '/', label: locale === 'vi' ? 'Trang chủ' : 'Home' },
                  ...NAV_ITEMS.map((item) => ({
                    id: item.id,
                    href: item.href,
                    targetRoute: item.href.replace(/^#/, ''),
                    label: item.label[locale],
                  })),
                ].map((entry, idx) => {
                  const isCurrent = route === entry.targetRoute;
                  return (
                    <li
                      key={entry.id}
                      onMouseEnter={() =>
                        setPreviewPhotoId(
                          entry.id === 'home'
                            ? 'cloudSea'
                            : (NAV_PREVIEW_PHOTO[entry.id] ?? 'villaForest')
                        )
                      }
                      style={{
                        transitionDelay: menuVisible ? `${70 + idx * 40}ms` : '0ms',
                      }}
                      className={`transition-[transform,opacity] duration-[460ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                      }`}
                    >
                      <a
                        href={entry.href}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => handleNavClick(e, entry.href)}
                        className="group/link inline-flex min-h-12 items-center gap-4 py-1.5 transition-opacity duration-250 lg:group-has-[a:hover]/menu:opacity-35 lg:hover:!opacity-100"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-[2px] origin-left bg-brand-red transition-[width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? 'w-7 opacity-100'
                              : 'w-0 opacity-0 group-hover/link:w-7 group-hover/link:opacity-100'
                          }`}
                        />
                        <span className="font-mono text-[10.5px] font-medium tabular-nums text-alabaster/42">
                          {`0${idx + 1}`}
                        </span>
                        <span
                          className={`font-display text-[clamp(2rem,4.6vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.025em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1.5 ${
                            isCurrent ? 'text-brand-red' : 'text-alabaster'
                          }`}
                        >
                          {entry.label}
                        </span>
                        {!isCurrent && (
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-alabaster/35 opacity-0 transition-[transform,opacity,color] duration-250 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-brand-red group-hover/link:opacity-100"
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

            {/* Compact Floating 16:10 Preview Card (Desktop only) */}
            <div
              style={{ transitionDelay: menuVisible ? '180ms' : '0ms' }}
              className={`hidden flex-col items-end transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:col-span-6 lg:flex motion-reduce:transition-none ${
                menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="w-full max-w-[440px] space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-arabica">
                  {uniquePreviewIds.map((pid) => {
                    const photo = PHOTOS[pid];
                    if (!photo) return null;
                    const isShown = pid === previewPhotoId;
                    return (
                      <img
                        key={pid}
                        src={photo.src}
                        alt={photo.alt[locale]}
                        width={880}
                        height={550}
                        loading="eager"
                        decoding="async"
                        aria-hidden={!isShown}
                        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          pid === 'villaForest'
                            ? isShown
                              ? 'scale-[1.08] object-[center_62%] opacity-100'
                              : 'scale-[1.12] object-[center_62%] opacity-0'
                            : isShown
                              ? 'scale-100 object-center opacity-100'
                              : 'scale-[1.04] object-center opacity-0'
                        }`}
                      />
                    );
                  })}
                </div>
                <p className="flex items-center justify-between font-sans text-[10.5px] uppercase tracking-[0.16em] text-alabaster/52 tabular-nums">
                  <span>{locale === 'vi' ? 'CHIỀNG MUNG · SƠN LA' : 'CHIENG MUNG · SON LA'}</span>
                  <span>1,050M ASL</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
