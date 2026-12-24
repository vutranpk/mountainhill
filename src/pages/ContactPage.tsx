import { Mail, MapPin, Phone } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { SITE_META } from '../data/mountainhill';
import type { BookingPrefill, Locale } from '../data/types';
import dawnBalconyPhoto from '../../images/hero-2.webp';

interface ContactPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const MAPS_EMBED_BASE =
  'https://www.google.com/maps?q=21.2548832,103.9629346&z=15&output=embed';
const MAPS_PLACE_URL =
  'https://www.google.com/maps/place/K+COFFEE+Mountain+Hill/@21.2548832,103.9629346,17z/data=!4m6!3m5!1s0x31325f1985337bb3:0xcab58cd17167fa4d!8m2!3d21.2548832!4d103.9629346';

export function ContactPage({ locale, bookingPrefill, onOpenBooking }: ContactPageProps) {
  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Liên hệ' : 'Contact'}
      breadcrumbLabel={locale === 'vi' ? 'Liên hệ' : 'Contact'}
      title={locale === 'vi' ? 'Liên hệ & Đường đi' : 'Contact & Directions'}
      lead={
        locale === 'vi'
          ? 'Đội ngũ tại Chiềng Mung, Sơn La luôn sẵn sàng tư vấn hạng phòng, lộ trình di chuyển và lịch trình cho đoàn.'
          : 'Our team in Chieng Mung, Son La is ready to help with room choices, directions, and group stays.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/luu-tru', label: { vi: 'Xem hạng phòng', en: 'Spaces to stay' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-16 px-5 sm:px-8 lg:space-y-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Direct Contact Details & Routes */}
          <div className="space-y-10 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-brand-red"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
                    {locale === 'vi' ? 'Địa chỉ' : 'Address'}
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-arabica">
                    {SITE_META.address[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="mt-1 h-4 w-4 shrink-0 text-brand-red"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
                    {locale === 'vi'
                      ? `${SITE_META.contactPerson} · Hotline / Zalo (B2B & khách lẻ)`
                      : `${SITE_META.contactPerson} · Hotline / Zalo (B2B & FIT)`}
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-[15px] font-medium text-arabica sm:flex-row sm:gap-5">
                    <a
                      href={`tel:${SITE_META.phones[0].replace(/[^+\d]/g, '')}`}
                      className="hover:text-brand-red"
                    >
                      {SITE_META.phones[0]}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail
                  className="mt-1 h-4 w-4 shrink-0 text-brand-red"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="mt-1 block text-[15px] font-medium text-arabica hover:text-brand-red"
                  >
                    {SITE_META.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-arabica/10 pt-8">
              <h2 className="font-display text-2xl font-bold text-arabica">
                {locale === 'vi' ? 'Lộ trình di chuyển' : 'Getting here'}
              </h2>
              <ul className="space-y-3 text-[14.5px] leading-[1.68] text-umber">
                <li>
                  <strong className="font-semibold text-arabica">
                    {locale === 'vi' ? 'Từ TP. Sơn La: ' : 'From Son La City: '}
                  </strong>
                  {locale === 'vi'
                    ? 'Di chuyển theo tuyến đường về hướng Mai Sơn cũ / xã Chiềng Mung.'
                    : 'Follow the main road south toward former Mai Son / Chieng Mung Commune.'}
                </li>
                <li>
                  <strong className="font-semibold text-arabica">
                    {locale === 'vi' ? 'Từ Hà Nội / các tỉnh khác: ' : 'From Hanoi & other provinces: '}
                  </strong>
                  {locale === 'vi'
                    ? 'Đi xe khách giường nằm hoặc limousine tuyến Hà Nội – Sơn La (dừng tại khu vực Mai Sơn), hoặc tự lái xe cá nhân dọc theo Quốc lộ 6.'
                    : 'Take a sleeper bus or limousine on the Hanoi – Son La route (drop off at Mai Son), or drive directly along National Highway 6.'}
                </li>
                <li>
                  <strong className="font-semibold text-arabica">
                    {locale === 'vi' ? 'Nhận / Trả phòng: ' : 'Check-in / Check-out: '}
                  </strong>
                  {locale === 'vi'
                    ? '14:00 / 12:00. Hỗ trợ nhận sớm / trả muộn tùy tình trạng phòng.'
                    : '14:00 / 12:00. Early check-in / late check-out subject to availability.'}
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Sharp 0px Embedded Google Map with non-overlapping place footer */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-none border border-arabica/12 bg-sand">
              <div className="relative aspect-[4/3] w-full">
                <iframe
                  title={
                    locale === 'vi'
                      ? 'Bản đồ K COFFEE Mountain Hill Sơn La'
                      : 'K COFFEE Mountain Hill Son La Map'
                  }
                  src={`${MAPS_EMBED_BASE}&hl=${locale}`}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 block h-full w-full border-0 grayscale-[0.22] contrast-[1.03] transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:grayscale-0 focus:grayscale-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-arabica/10 bg-alabaster px-4 py-3 sm:px-5 sm:py-3.5">
                <div>
                  <p className="font-display text-[14px] font-bold leading-tight text-arabica">
                    K COFFEE Mountain Hill
                  </p>
                  <p className="mt-0.5 font-sans text-[11.5px] text-umber">
                    {locale === 'vi' ? 'Bản Mạt, Chiềng Mung, Sơn La' : 'Mat Hamlet, Chieng Mung, Son La'}
                  </p>
                </div>
                <UnchartedButton
                  variant="link"
                  href={MAPS_PLACE_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  {locale === 'vi' ? 'Chỉ đường' : 'Directions'}
                </UnchartedButton>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Arrival Photograph (Desktop only to keep Mobile contact concise) */}
        <figure className="hidden aspect-[21/9] w-full overflow-hidden rounded-none bg-sand lg:block">
          <img
            src={dawnBalconyPhoto}
            alt={
              locale === 'vi'
                ? 'Ban công đón biển mây sớm tại Phúc Sinh Mountain Hill Hotel'
                : 'Balcony opening onto morning clouds at Phuc Sinh Mountain Hill Hotel'
            }
            width={1600}
            height={700}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </figure>
      </div>
    </PageShell>
  );
}
