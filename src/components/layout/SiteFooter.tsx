import { NAV_ITEMS, SITE_META } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import { FooterBookingForm } from '../booking/FooterBookingForm';
import { BrandLogo } from '../ui/BrandLogo';
import { UnchartedButton } from '../ui/UnchartedButton';
import footerCloudPhoto from '../../../images/bien-may.webp';

const MAPS_URL =
  'https://www.google.com/maps/place/K+COFFEE+Mountain+Hill/@21.2548832,103.9629346,17z/data=!4m6!3m5!1s0x31325f1985337bb3:0xcab58cd17167fa4d!8m2!3d21.2548832!4d103.9629346';

interface SiteFooterProps {
  locale: Locale;
  prefill?: BookingPrefill;
}

/**
 * Single shared full-height Footer across Homepage, all 5 subpages, and Article Detail pages.
 * Keeps `bien may.png` dawn cloud backdrop, `FooterBookingForm` (auto-prefilled from room/package selection),
 * both phone numbers, email, and direct Google Maps link 100% consistent site-wide.
 */
export function SiteFooter({ locale, prefill }: SiteFooterProps) {
  return (
    <footer
      id="contact-section"
      data-header-theme="dark"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-arabica-deep text-alabaster"
    >
      <img
        src={footerCloudPhoto}
        alt={locale === 'vi' ? 'Biển mây Sơn La lúc bình minh' : 'Son La sea of clouds at dawn'}
        width={1800}
        height={1100}
        loading="lazy"
        decoding="async"
        data-parallax-bg=""
        className="absolute inset-x-0 -top-[14%] h-[128%] w-full object-cover will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-arabica-deep/24 via-arabica-deep/28 to-arabica-deep/72"
      />

      <div className="relative z-30 flex flex-1 flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
        <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.18] tracking-[-0.02em] text-alabaster [text-shadow:0_2px_24px_rgba(7,14,26,0.35)]">
          {locale === 'vi' ? 'Kỳ Nghỉ Trên Mây Bắt Đầu Từ Đây' : 'Your Highland Stay Starts Here'}
        </h2>
        <p className="mt-3 max-w-[44ch] font-sans text-[14.5px] leading-[1.6] text-alabaster/90">
          {locale === 'vi'
            ? 'Để lại tên và số điện thoại. Lễ tân sẽ liên hệ tư vấn phòng trống và giá theo mùa.'
            : 'Leave your name and number. Our desk will reach out with availability and seasonal rates.'}
        </p>
        <FooterBookingForm locale={locale} prefill={prefill} />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <a
            href="#/"
            className="inline-flex items-center text-alabaster transition-opacity hover:opacity-80"
          >
            <BrandLogo size="footer" />
          </a>
          <p className="mt-2 max-w-[38ch] text-xs leading-[1.6] text-alabaster/75">
            {locale === 'vi'
              ? 'Khu nghỉ dưỡng trên đồi tại Mai Sơn, Sơn La, trực thuộc Công ty CP Phúc Sinh Sơn La.'
              : 'Hillside sanctuary hotel in Mai Son, Son La, operated by Phuc Sinh Son La Corp.'}
          </p>
          <p className="mt-4 font-sans text-[10px] uppercase tracking-[0.14em] text-alabaster/55">
            © {new Date().getFullYear()} Mountain Hill. All rights reserved.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:justify-self-end lg:gap-16">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-alabaster/55">
              {locale === 'vi' ? 'KHÁM PHÁ' : 'EXPLORE'}
            </p>
            <ul className="mt-3 space-y-0.5 text-xs text-alabaster/85">
              {NAV_ITEMS.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="inline-flex min-h-11 items-center hover:text-alabaster sm:min-h-9">
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-alabaster/55">
              {locale === 'vi' ? 'THÔNG TIN' : 'INFO'}
            </p>
            <ul className="mt-3 space-y-0.5 text-xs text-alabaster/85">
              {NAV_ITEMS.slice(3).map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="inline-flex min-h-11 items-center hover:text-alabaster sm:min-h-9">
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-alabaster/55">
              {locale === 'vi' ? 'LIÊN HỆ' : 'CONTACT'}
            </p>
            <ul className="mt-3 space-y-0.5 text-xs text-alabaster/85">
              <li>
                <a href={`mailto:${SITE_META.email}`} className="inline-flex min-h-10 items-center hover:text-alabaster sm:min-h-8">
                  {SITE_META.email}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE_META.phones[0].replace(/[^+\d]/g, '')}`} className="inline-flex min-h-10 items-center hover:text-alabaster sm:min-h-8">
                  {SITE_META.phones[0]}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE_META.phones[1].replace(/[^+\d]/g, '')}`} className="inline-flex min-h-10 items-center hover:text-alabaster sm:min-h-8">
                  {SITE_META.phones[1]}
                </a>
              </li>
              <li className="pt-1">
                <UnchartedButton
                  variant="linkDark"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  {locale === 'vi' ? 'Chỉ đường Google Maps' : 'Open Google Maps'}
                </UnchartedButton>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
