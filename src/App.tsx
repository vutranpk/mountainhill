import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { FloatingNav } from './components/layout/FloatingNav';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { ChunkErrorBoundary } from './components/ui/ChunkErrorBoundary';
import { CustomCursor } from './components/ui/CustomCursor';
import { HeroElevationIntro } from './components/ui/HeroElevationIntro';
import { TopographicPattern } from './components/ui/TopographicPattern';
import { FaqLogisticsSection } from './components/sections/FaqLogisticsSection';
import { GalleryMarqueeSection } from './components/sections/GalleryMarqueeSection';
import { HeroHotelSection } from './components/sections/HeroHotelSection';
import { JournalIndexSection } from './components/sections/JournalIndexSection';
import { RoomsShowcaseSection } from './components/sections/RoomsShowcaseSection';
import { StatementSection } from './components/sections/StatementSection';
import { StickyLedgerSection } from './components/sections/StickyLedgerSection';
import { TrailRouteSection } from './components/sections/TrailRouteSection';
import { useRoute } from './hooks/useRoute';
import type { BookingPrefill, Locale } from './data/types';

const StayPage = lazy(() => import('./pages/StayPage').then((m) => ({ default: m.StayPage })));
const ExperiencesPage = lazy(() =>
  import('./pages/ExperiencesPage').then((m) => ({ default: m.ExperiencesPage }))
);
const ExplorePage = lazy(() =>
  import('./pages/ExplorePage').then((m) => ({ default: m.ExplorePage }))
);
const ArticleDetailPage = lazy(() =>
  import('./pages/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

/**
 * Pixel-faithful architectural & interactive flow of https://gouncharted.framer.website/
 * adapted 100% to Phuc Sinh Mountain Hill Hotel (Son La):
 * 01 Hero → 02 Lit Statement → 03 Partner Velocity Rail → 04 Asymmetric Hover-Blur Rooms Grid
 * → 05 Fly Through (Cloud Sea Scroll Glide) → 06 In Focus (Full-Bleed Season Strip)
 * → 07 Amenities Index (Cursor Preview) → 08 Sticky-Focus Ledger (Cream + Portrait)
 * → 09 Centered FAQ → Full-Bleed Landscape Footer
 */
export function App() {
  const { route, slug, navigate } = useRoute();
  const [locale, setLocale] = useState<Locale>('en');
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
    const path = base && window.location.pathname.startsWith(base)
      ? window.location.pathname.slice(base.length) || '/'
      : window.location.pathname || '/';
    if (path !== '/' && path !== '') return false;
    if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#') {
      return false;
    }
    try {
      return window.sessionStorage.getItem('mh_hero_intro_seen') !== '1';
    } catch {
      return true;
    }
  });
  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem('mh_hero_intro_seen', '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setShowIntro(false);
  }, []);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({
    mode: 'room',
    roomTierId: 'mountain-double',
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleOpenBooking = (prefill: BookingPrefill = { mode: 'room', roomTierId: 'mountain-double' }) => {
    setBookingPrefill(prefill);
    window.setTimeout(() => {
      document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-parchment text-arabica">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-arabica focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-parchment"
        >
          {locale === 'vi' ? 'Chuyển tới nội dung chính' : 'Skip to main content'}
        </a>

        <FloatingNav
          locale={locale}
          route={route}
          onNavigate={navigate}
          onToggleLocale={() => setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'))}
          onOpenBooking={handleOpenBooking}
        />

        <SmoothScroll route={slug ? `${route}/${slug}` : route} />
        <CustomCursor />
        {showIntro && route === '/' && (
          <HeroElevationIntro locale={locale} onComplete={handleIntroComplete} />
        )}

        <main id="main-content">
          {route === '/' && (
            <>
              <HeroHotelSection
                locale={locale}
                onOpenBooking={handleOpenBooking}
                introActive={showIntro}
              />
              {/* Shared light band so a SINGLE unbroken topographic SVG bridges #about ↔ #rooms seamlessly */}
              <div className="relative z-10 overflow-x-clip bg-parchment shadow-[0_-8px_24px_rgba(7,14,26,0.12)]">
                <TopographicPattern
                  variant="east"
                  placement="seam"
                  parallaxY={64}
                  className="top-[32svh] lg:top-[42svh]"
                />
                <StatementSection locale={locale} />
                <RoomsShowcaseSection locale={locale} onBookRoom={handleOpenBooking} />
                <GalleryMarqueeSection locale={locale} />
              </div>
              <TrailRouteSection locale={locale} />
              {/* Shared light band keeping contours strictly clear of bordered lists & FAQ dividers */}
              <div className="relative z-10 overflow-x-clip bg-parchment shadow-[0_-20px_56px_rgba(7,14,26,0.16)] motion-safe:-mt-[100svh]">
                <JournalIndexSection locale={locale} onBook={handleOpenBooking} />
                <StickyLedgerSection locale={locale} />
                <FaqLogisticsSection
                  locale={locale}
                  prefill={bookingPrefill}
                  onOpenBooking={handleOpenBooking}
                />
              </div>
            </>
          )}
          <ChunkErrorBoundary locale={locale} resetKey={slug ? `${route}/${slug}` : route}>
            <Suspense
              fallback={
                <div className="min-h-screen bg-parchment" aria-busy="true" aria-label="Loading page" />
              }
            >
              {route === '/luu-tru' && (
                <StayPage locale={locale} bookingPrefill={bookingPrefill} onOpenBooking={handleOpenBooking} />
              )}
              {route === '/trai-nghiem' && (
                <ExperiencesPage
                  locale={locale}
                  bookingPrefill={bookingPrefill}
                  onOpenBooking={handleOpenBooking}
                />
              )}
              {route === '/kham-pha' && !slug && (
                <ExplorePage locale={locale} bookingPrefill={bookingPrefill} onOpenBooking={handleOpenBooking} />
              )}
              {route === '/kham-pha' && slug && (
                <ArticleDetailPage
                  slug={slug}
                  locale={locale}
                  bookingPrefill={bookingPrefill}
                  onOpenBooking={handleOpenBooking}
                />
              )}
              {route === '/ve-chung-toi' && (
                <AboutPage locale={locale} bookingPrefill={bookingPrefill} onOpenBooking={handleOpenBooking} />
              )}
              {route === '/lien-he' && (
                <ContactPage locale={locale} bookingPrefill={bookingPrefill} onOpenBooking={handleOpenBooking} />
              )}
            </Suspense>
          </ChunkErrorBoundary>
        </main>
      </div>
    </MotionConfig>
  );
}
