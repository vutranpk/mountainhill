import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import type { BookingPrefill, Locale } from '../../data/types';
import { toAppUrl } from '../../hooks/useRoute';
import { TopographicPattern } from '../ui/TopographicPattern';
import { SiteFooter } from './SiteFooter';

interface PageShellProps {
  locale: Locale;
  eyebrow?: string;
  title: string;
  lead: string;
  breadcrumbLabel?: string;
  bookingPrefill?: BookingPrefill;
  nextPage?: {
    href: string;
    label: Record<Locale, string>;
  };
  onOpenBooking: (prefill?: BookingPrefill) => void;
  children: ReactNode;
}

/**
 * Shared subpage wrapper keeping #FAFAFA Pure Gallery White, Barlow 700 + Inter,
 * clean Home / Page breadcrumb, optional continuation link, and the single shared SiteFooter.
 */
export function PageShell({
  locale,
  eyebrow,
  title,
  lead,
  breadcrumbLabel,
  bookingPrefill,
  nextPage,
  children,
}: PageShellProps) {
  return (
    <div className="relative min-h-screen bg-parchment text-arabica">
      <TopographicPattern variant="east" placement="header" parallaxY={44} className="opacity-90" />
      <section className="relative z-10 mx-auto max-w-[1400px] px-5 pt-28 pb-8 sm:px-8 sm:pt-32 sm:pb-10 lg:px-10 lg:pt-36 lg:pb-12">
        {/* Clean editorial breadcrumb for clear orientation on mobile & desktop */}
        <nav
          aria-label={locale === 'vi' ? 'Đường dẫn trang' : 'Breadcrumb'}
          className="mb-8 flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber"
        >
          <a href={toAppUrl('/', locale)} className="-my-3 inline-flex min-h-11 items-center transition-colors hover:text-arabica">
            {locale === 'vi' ? 'Trang chủ' : 'Home'}
          </a>
          <span aria-hidden="true" className="text-arabica/30">
            /
          </span>
          <span aria-current="page" className="text-arabica">
            {breadcrumbLabel ?? eyebrow ?? title}
          </span>
        </nav>

        <div className="flex flex-col justify-between gap-8 pb-4 lg:flex-row lg:items-end lg:gap-16">
          <div>
            <h1 className="max-w-[16ch] font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.16] tracking-[-0.025em] text-arabica">
              {title}
            </h1>
          </div>
          <p className="max-w-[44ch] font-sans text-[15px] leading-[1.65] text-umber lg:text-right">
            {lead}
          </p>
        </div>
      </section>

      <div className={`relative z-10 ${nextPage ? 'pb-14 sm:pb-20' : 'pb-24 sm:pb-32 lg:pb-36'}`}>{children}</div>

      {nextPage && (
        <div className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
          <div className="flex items-center justify-between border-t border-arabica/12 pt-8">
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-umber">
              {locale === 'vi' ? 'Tiếp theo' : 'Next page'}
            </span>
            <a
              href={toAppUrl(nextPage.href, locale)}
              className="group inline-flex min-h-11 items-center gap-2 font-display text-[clamp(1.2rem,2.4vw,1.65rem)] font-bold tracking-[-0.015em] text-arabica transition-colors hover:text-brand-red"
            >
              <span>{nextPage.label[locale]}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      )}

      <SiteFooter locale={locale} prefill={bookingPrefill} />
    </div>
  );
}
