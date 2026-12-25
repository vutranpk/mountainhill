import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { RoomSpecs } from '../components/ui/RoomSpecs';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { PHOTOS, ROOM_TIERS, SITE_META } from '../data/mountainhill';
import type { BookingPrefill, Locale, RoomTier } from '../data/types';

interface StayPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

function getRoomSlides(tier: RoomTier) {
  return tier.photoId === 'roomGarden'
    ? [
        PHOTOS.roomGarden,
        PHOTOS.roomBalconyMorning,
        PHOTOS.roomBalcony,
        PHOTOS.roomBathroom,
        PHOTOS.roomEntry,
      ]
    : [
        PHOTOS[tier.photoId],
        PHOTOS.roomBalcony,
        PHOTOS.roomBalconyMorning,
        PHOTOS.roomBathroom,
        PHOTOS.roomEntry,
      ];
}

function RoomPhotoSlider({
  tier,
  locale,
  eager,
  className = '',
}: {
  tier: RoomTier;
  locale: Locale;
  eager: boolean;
  className?: string;
}) {
  const slides = getRoomSlides(tier);
  const [activeIdx, setActiveIdx] = useState(0);
  const total = slides.length;
  const activeSlide = slides[activeIdx] ?? slides[0];

  const step = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + total) % total);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-sand">
        {slides.map((photo, idx) => {
          const isShown = idx === activeIdx;
          return (
            <img
              key={photo.id}
              src={photo.src}
              alt={isShown ? photo.alt[locale] : ''}
              width={1600}
              height={1200}
              loading={eager && idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              aria-hidden={!isShown}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,scale] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isShown ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
              }`}
            />
          );
        })}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-arabica-deep/55 to-transparent"
        />

        <div className="absolute right-4 bottom-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous photo'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-alabaster/25 bg-arabica-deep/50 text-alabaster backdrop-blur-md transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={locale === 'vi' ? 'Ảnh tiếp theo' : 'Next photo'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-alabaster/25 bg-arabica-deep/50 text-alabaster backdrop-blur-md transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="truncate font-sans text-[12.5px] text-umber">
          {activeSlide.alt[locale]}
        </p>
        <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-umber">
          {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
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
          ? '15 phòng tiêu chuẩn hướng đồi xanh: 03 Double và 12 Twin. Đặt trực tiếp ưu đãi nhất.'
          : '15 standard keys facing the green hills: 03 Double and 12 Twin. Best rate when booked direct.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/trai-nghiem', label: { vi: 'Trải nghiệm & Tiện ích', en: 'Experiences & Estate' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-20 px-5 sm:px-8 lg:space-y-28 lg:px-10">
        {ROOM_TIERS.map((tier, idx) => {
          const reverse = idx % 2 === 1;

          return (
            <article
              key={tier.id}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16"
            >
              <RoomPhotoSlider
                tier={tier}
                locale={locale}
                eager={idx === 0}
                className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}
              />

              <div className={`space-y-5 lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
                      {tier.name[locale]}
                    </h2>
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber">
                      {tier.category[locale]}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 pt-1">
                    <span className="font-display text-[1.75rem] font-bold leading-none text-brand-red tabular-nums">
                      {tier.rateNote[locale]}
                    </span>
                    <span className="font-sans text-[13px] text-umber">
                      {locale === 'vi' ? '/ đêm · Đặt trực tiếp' : '/ night · Direct rate'}
                    </span>
                    <span className="font-sans text-[12px] text-umber/65 line-through tabular-nums">
                      {locale === 'vi' ? '999.000₫' : '999,000₫'}
                    </span>
                  </div>
                </div>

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

        {/* Room Interiors & Balcony Gallery (real photos 15–18) */}
        <section className="space-y-6 pt-2">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Không gian bên trong phòng' : 'Inside every room'}
            </h2>
            <p className="font-sans text-[13px] text-umber">
              {locale === 'vi'
                ? 'Ban công riêng nhìn ra hồ & đồi xanh, phòng tắm đứng và minibar tiện nghi.'
                : 'Private hillside balcony, walk-in rain shower, and in-room minibar.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {[
              {
                photo: PHOTOS.roomBalcony,
                caption: { vi: 'Cửa kính & tầm nhìn sớm mai', en: 'Window & morning mist' },
              },
              {
                photo: PHOTOS.roomBalconyMorning,
                caption: { vi: 'Ban công riêng hướng đồi & hồ', en: 'Private hillside balcony' },
              },
              {
                photo: PHOTOS.roomBathroom,
                caption: { vi: 'Phòng tắm đứng ốp đá', en: 'Walk-in stone bathroom' },
              },
              {
                photo: PHOTOS.roomEntry,
                caption: { vi: 'Tủ áo, minibar & ấm nước', en: 'Wardrobe & minibar' },
              },
            ].map((item) => (
              <figure key={item.photo.id} className="group space-y-2.5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-none bg-sand">
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt[locale]}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="font-sans text-[12.5px] font-medium text-umber">
                  {item.caption[locale]}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Official Room Rate Table (VAT & Service Charge Included) */}
        <section className="space-y-6 pt-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Bảng giá phòng nghỉ' : 'Official room rates'}
            </h2>
            <p className="font-sans text-[13px] text-umber">
              {locale === 'vi'
                ? 'Đã bao gồm VAT, phí phục vụ & bữa sáng cho 02 khách/phòng.'
                : 'Includes VAT, service charge & breakfast for up to 2 guests.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left font-sans text-[14px]">
              <thead>
                <tr className="border-b border-arabica/18 text-[11px] uppercase tracking-[0.14em] text-umber">
                  <th className="py-3.5 pl-4 pr-4 font-semibold">{locale === 'vi' ? 'Gói giá' : 'Rate tier'}</th>
                  <th className="py-3.5 px-4 font-semibold">{locale === 'vi' ? 'Mã' : 'Code'}</th>
                  <th className="py-3.5 px-4 font-semibold">{locale === 'vi' ? 'Mức giá / đêm' : 'Rate / night'}</th>
                  <th className="py-3.5 pl-4 pr-4 font-semibold">{locale === 'vi' ? 'Ghi chú' : 'Notes'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-arabica/10 text-arabica">
                <tr>
                  <td className="py-4 pl-4 pr-4 font-medium">{locale === 'vi' ? 'Giá công bố (Rack Rate)' : 'Rack Rate'}</td>
                  <td className="py-4 px-4 text-umber">RA</td>
                  <td className="py-4 px-4 font-display text-[1.15rem] font-bold tabular-nums">999.000₫</td>
                  <td className="py-4 pl-4 pr-4 text-umber">{locale === 'vi' ? 'Sgl / Dbl / Twn' : 'Sgl / Dbl / Twn'}</td>
                </tr>
                <tr>
                  <td className="py-4 pl-4 pr-4 font-medium">{locale === 'vi' ? 'Khách vãng lai (Walk-in)' : 'Walk-in'}</td>
                  <td className="py-4 px-4 text-umber">WI</td>
                  <td className="py-4 px-4 font-display text-[1.15rem] font-bold tabular-nums">900.000₫</td>
                  <td className="py-4 pl-4 pr-4 text-umber">—</td>
                </tr>
                <tr className="bg-cherry-tint/55">
                  <td className="py-4 pl-4 pr-4 font-semibold text-arabica">
                    {locale === 'vi' ? 'Đặt trực tiếp (Direct Booking)' : 'Direct Booking'}
                  </td>
                  <td className="py-4 px-4 font-medium text-brand-red">DB</td>
                  <td className="py-4 px-4 font-display text-[1.2rem] font-bold text-brand-red tabular-nums">850.000₫</td>
                  <td className="py-4 pl-4 pr-4 text-arabica/85">
                    {locale === 'vi' ? 'Qua điện thoại, Zalo, website' : 'Via phone, Zalo, or website'}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pl-4 pr-4 font-medium">{locale === 'vi' ? 'Lưu trú dài (Longstay ≥5 đêm)' : 'Longstay (5+ nights)'}</td>
                  <td className="py-4 px-4 text-umber">LS</td>
                  <td className="py-4 px-4 font-display text-[1.15rem] font-bold tabular-nums">550.000₫</td>
                  <td className="py-4 pl-4 pr-4 text-umber">
                    {locale === 'vi' ? 'Áp dụng từ 5 đêm liên tiếp' : 'Applies to 5+ consecutive nights'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Official Policies & Surcharges */}
        <section className="grid grid-cols-1 gap-8 border-t border-arabica/10 pt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'NHẬN & TRẢ PHÒNG' : 'CHECK-IN & OUT'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-arabica tabular-nums">
              {SITE_META.checkInTime} / {SITE_META.checkOutTime}
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-umber">
              {locale === 'vi'
                ? 'Nhận sớm: trước 05:00 (100%), 05:00–09:00 (50%), 09:00–14:00 (20%). Trả muộn: 12:01–16:00 (20%), 16:01–18:00 (50%), sau 18:00 (100%).'
                : 'Early check-in: before 05:00 (100%), 05:00–09:00 (50%), 09:00–14:00 (20%). Late check-out: 12:01–16:00 (20%), 16:01–18:00 (50%), after 18:00 (100%).'}
            </p>
          </div>
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'PHỤ THU & TRẺ EM' : 'EXTRA GUESTS & KIDS'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-arabica">
              {locale === 'vi' ? 'Từ 50.000₫' : 'From 50,000₫'}
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-umber">
              {locale === 'vi'
                ? 'Dưới 6 tuổi miễn phí (tối đa 2 bé/phòng); ăn sáng trẻ em 50.000đ/bé; 6–<12 tuổi phụ thu 150.000đ/đêm; ≥12 tuổi tính người lớn. Giường phụ 200.000đ · người thứ 3: 150.000đ.'
                : 'Under 6 free (max 2 kids/room); extra child breakfast 50,000₫; ages 6–11 surcharge 150,000₫/night; 12+ adult rate. Extra bed 200,000₫ · 3rd adult 150,000₫.'}
            </p>
          </div>
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'KHÁCH LẺ & ĐOÀN' : 'FIT & GROUP POLICY'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-arabica">
              {locale === 'vi' ? 'Từ 8 phòng' : 'From 8 keys'}
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-umber">
              {locale === 'vi'
                ? 'Khách lẻ (FIT) áp dụng dưới 8 phòng; khách đoàn (GIT) từ 8 phòng trở lên (phát sinh đến sớm/trả muộn cùng đoàn vẫn áp dụng giá đoàn).'
                : 'Individual (FIT) applies under 8 keys; group rates (GIT) apply for 8+ keys (including group early check-in/late check-out adjustments).'}
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
