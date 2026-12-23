import { Check } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { RoomSpecs } from '../components/ui/RoomSpecs';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { PHOTOS, ROOM_TIERS, SITE_META } from '../data/mountainhill';
import type { BookingPrefill, Locale } from '../data/types';

interface StayPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function StayPage({ locale, bookingPrefill, onOpenBooking }: StayPageProps) {
  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Lưu trú' : 'Stay'}
      breadcrumbLabel={locale === 'vi' ? 'Lưu trú' : 'Stay'}
      title={locale === 'vi' ? 'Không gian lưu trú' : 'Spaces to stay'}
      lead={
        locale === 'vi'
          ? 'Ba hạng phòng mở thẳng ra sườn đồi Chiềng Mung và vườn xanh yên tĩnh. Thiết kế tối giản, tràn ngập ánh sáng tự nhiên.'
          : 'Three room categories opening onto Chieng Mung ridges and garden greenery. Minimalist spaces filled with highland light.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/trai-nghiem', label: { vi: 'Trải nghiệm & Tiện ích', en: 'Experiences & Estate' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-20 px-5 sm:px-8 lg:space-y-28 lg:px-10">
        {ROOM_TIERS.map((tier, idx) => {
          const photo = PHOTOS[tier.photoId];
          const reverse = idx % 2 === 1;

          return (
            <article
              key={tier.id}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-none bg-sand lg:col-span-7 ${
                  reverse ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt[locale]}
                  width={1600}
                  height={1200}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`h-full w-full object-cover ${
                    tier.photoId === 'villaForest'
                      ? 'scale-[1.09] object-[center_62%]'
                      : 'object-center'
                  }`}
                />
              </div>

              <div className={`space-y-5 lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.2] tracking-[-0.02em] text-arabica">
                  {tier.name[locale]}
                </h2>

                <p className="max-w-[46ch] font-sans text-[14.5px] leading-[1.65] text-umber">
                  {tier.summary[locale]}
                </p>

                <div className="pt-1">
                  <RoomSpecs room={tier} locale={locale} tone="light" />
                </div>

                <ul className="space-y-2.5 pt-2">
                  {tier.amenities[locale].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-arabica"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-red"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <UnchartedButton
                    variant="dark"
                    size="md"
                    onClick={() => onOpenBooking({ mode: 'room', roomTierId: tier.id })}
                  >
                    {locale === 'vi' ? 'Đặt phòng' : 'Reserve'}
                  </UnchartedButton>
                </div>
              </div>
            </article>
          );
        })}

        {/* Concise Policies Strip */}
        <section className="grid grid-cols-1 gap-8 pt-6 sm:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'NHẬN & TRẢ PHÒNG' : 'CHECK-IN & OUT'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-arabica tabular-nums">
              {SITE_META.checkInTime} / {SITE_META.checkOutTime}
            </p>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Hỗ trợ gửi hành lý miễn phí tại lễ tân 24/7 nếu bạn đến sớm.'
                : 'Complimentary luggage storage at our 24/7 front desk for early arrivals.'}
            </p>
          </div>
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'DI CHUYỂN & ĐỖ XE' : 'PARKING & ACCESS'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-arabica">
              {locale === 'vi' ? 'Miễn phí' : 'Complimentary'}
            </p>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Bãi đỗ xe ô tô ngay trong khuôn viên khách sạn, mặt đường nhựa thuận tiện.'
                : 'Secure on-site parking with direct paved highway access via QL6.'}
            </p>
          </div>
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'GIÁ & BỮA SÁNG' : 'RATES & BREAKFAST'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-arabica">
              {locale === 'vi' ? 'Theo mùa' : 'Seasonal'}
            </p>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Gọi trực tiếp hoặc gửi yêu cầu đặt phòng để nhận báo giá tốt nhất theo ngày.'
                : 'Call directly or send an inquiry for the best available seasonal rates.'}
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
