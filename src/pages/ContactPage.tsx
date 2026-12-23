import { Mail, MapPin, Phone } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { SITE_META } from '../data/mountainhill';
import type { BookingPrefill, Locale } from '../data/types';
import hotelCourtyardPhoto from '../../images/about.webp';

interface ContactPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const MAPS_EMBED_BASE =
  'https://www.google.com/maps?q=21.2548832,103.9629346&z=16&output=embed';

export function ContactPage({ locale, bookingPrefill, onOpenBooking }: ContactPageProps) {
  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Liên hệ' : 'Contact'}
      breadcrumbLabel={locale === 'vi' ? 'Liên hệ' : 'Contact'}
      title={locale === 'vi' ? 'Liên hệ & Đường đi' : 'Contact & Directions'}
      lead={
        locale === 'vi'
          ? 'Đội ngũ lễ tân tại Mai Sơn, Sơn La luôn sẵn sàng tư vấn hạng phòng, lộ trình di chuyển và lịch trình cho đoàn.'
          : 'Our desk in Mai Son, Son La is ready to help with room choices, directions, and group stays.'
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
                    {locale === 'vi' ? 'Điện thoại / Zalo' : 'Phone / WhatsApp'}
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-[15px] font-medium text-arabica sm:flex-row sm:gap-5">
                    <a
                      href={`tel:${SITE_META.phones[0].replace(/[^+\d]/g, '')}`}
                      className="hover:text-brand-red"
                    >
                      {SITE_META.phones[0]}
                    </a>
                    <a
                      href={`tel:${SITE_META.phones[1].replace(/[^+\d]/g, '')}`}
                      className="hover:text-brand-red"
                    >
                      {SITE_META.phones[1]}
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

            <div className="space-y-4 pt-2">
              <h2 className="font-display text-2xl font-bold text-arabica">
                {locale === 'vi' ? 'Lộ trình di chuyển' : 'Getting here'}
              </h2>
              <ul className="space-y-3 text-[14.5px] leading-[1.68] text-umber">
                <li>
                  <strong className="font-semibold text-arabica">
                    {locale === 'vi' ? 'Từ Hà Nội: ' : 'From Hanoi: '}
                  </strong>
                  {locale === 'vi'
                    ? 'Khoảng 260–280 km (5–6 giờ ô tô) theo Quốc lộ 6, đường nhựa rộng thuận tiện mọi dòng xe.'
                    : '260–280 km (5–6 hrs) along paved Highway 6, accessible for all sedans, SUVs, and vans.'}
                </li>
                <li>
                  <strong className="font-semibold text-arabica">
                    {locale === 'vi' ? 'Từ Mộc Châu: ' : 'From Moc Chau: '}
                  </strong>
                  {locale === 'vi'
                    ? 'Khoảng 95–100 km (2 giờ chạy xe), dễ dàng kết hợp hành trình 2 điểm trong cùng chuyến đi.'
                    : '95–100 km (2 hrs drive), ideal to pair with Moc Chau in one trip.'}
                </li>
                <li>
                  <strong className="font-semibold text-arabica">
                    {locale === 'vi' ? 'Nhận / Trả phòng: ' : 'Check-in / Check-out: '}
                  </strong>
                  {locale === 'vi'
                    ? '14:00 / 12:00. Bãi đỗ xe riêng miễn phí ngay trong khuôn viên.'
                    : '14:00 / 12:00. Complimentary on-site parking available.'}
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Editorial-styled sharp 0px Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-sand">
              <iframe
                title={
                  locale === 'vi'
                    ? 'Bản đồ K COFFEE Mountain Hill Sơn La'
                    : 'K COFFEE Mountain Hill Son La Map'
                }
                src={`${MAPS_EMBED_BASE}&hl=${locale}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[0.72] contrast-[1.04] brightness-[1.02] transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:grayscale-0 focus:grayscale-0"
              />
            </div>
          </div>
        </div>

        {/* Clean Arrival Photograph */}
        <figure className="aspect-[16/9] w-full overflow-hidden rounded-none bg-sand sm:aspect-[21/9]">
          <img
            src={hotelCourtyardPhoto}
            alt={
              locale === 'vi'
                ? 'Khuôn viên đón khách tại Phúc Sinh Mountain Hill Hotel'
                : 'Arrival courtyard at Phuc Sinh Mountain Hill Hotel'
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
