import { useState } from 'react';
import { Check } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { HOTEL_FACILITIES, PHOTOS, STAY_PACKAGES } from '../data/mountainhill';
import type { BookingPrefill, Locale } from '../data/types';
import coffeeHillPhoto from '../../images/vuon-caphe.webp';
import dawnBalconyPhoto from '../../images/hero-2.webp';

interface ExperiencesPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

interface ItineraryDay {
  id: string;
  tabLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  stops: Record<Locale, { time: string; detail: string }[]>;
  photo: string;
}

const TOUR_DAYS: ItineraryDay[] = [
  {
    id: 'day-1',
    tabLabel: { vi: 'Ngày 1', en: 'Day 1' },
    title: {
      vi: 'Lên đồi & Khám phá nhà máy Phúc Sinh',
      en: 'Arrive on the ridge & tour the mill',
    },
    summary: {
      vi: 'Khởi hành đến Chiềng Mung, nhận phòng nhìn thẳng ra thung lũng và tìm hiểu quy trình sơ chế cà phê Arabica.',
      en: 'Travel to Chieng Mung, check in to valley views, and visit the Phuc Sinh Arabica processing mill.',
    },
    stops: {
      vi: [
        { time: 'Sáng', detail: 'Xe ô tô đón khách khởi hành đi Mai Sơn, Sơn La' },
        { time: 'Trưa', detail: 'Dùng bữa trưa đặc sản Tây Bắc & nhận phòng nghỉ ngơi' },
        { time: 'Chiều', detail: 'Tham quan nhà máy chế biến cà phê Phúc Sinh Sơn La' },
        { time: 'Tối', detail: 'Bữa tối ấm cúng tại nhà hàng & nghỉ đêm trên đồi' },
      ],
      en: [
        { time: 'Morning', detail: 'Private car pickup and scenic drive to Mai Son, Son La' },
        { time: 'Midday', detail: 'Northwest lunch and check-in to hillside rooms' },
        { time: 'Afternoon', detail: 'Guided visit to the Phuc Sinh coffee processing mill' },
        { time: 'Evening', detail: 'Dinner at the hotel restaurant and overnight on the hill' },
      ],
    },
    photo: dawnBalconyPhoto,
  },
  {
    id: 'day-2',
    tabLabel: { vi: 'Ngày 2', en: 'Day 2' },
    title: {
      vi: 'Hành trình Hái · Rang · Pha tại đồi 11 ha',
      en: 'Pick, roast & brew on the 11-ha hills',
    },
    summary: {
      vi: 'Ngày trọn vẹn trên vườn thực nghiệm 11 ha: tự tay hái trái chín theo mùa, rang xay và thưởng thức ly Arabica của riêng bạn.',
      en: 'Spend the day across the 11-hectare experimental estate hand-picking cherries, roasting, and brewing your own cup.',
    },
    stops: {
      vi: [
        { time: 'Sáng', detail: 'Đón mây sớm, ăn sáng & dạo vườn thực nghiệm cà phê 11 ha' },
        { time: 'Trưa', detail: 'Thưởng thức bữa trưa & trà Cascara thanh nhẹ' },
        { time: 'Chiều', detail: 'Workshop tự tay rang, xay và pha chế cà phê tại chỗ' },
        { time: 'Tối', detail: 'Giao lưu văn hóa bản địa & lửa trại sân vườn' },
      ],
      en: [
        { time: 'Morning', detail: 'Cloud-sea sunrise, breakfast, and walk through 11-ha coffee hills' },
        { time: 'Midday', detail: 'Lunch and fresh Son La Cascara tea tasting' },
        { time: 'Afternoon', detail: 'Hands-on roasting, grinding, and pour-over brewing workshop' },
        { time: 'Evening', detail: 'Local Thai culture evening and garden campfire' },
      ],
    },
    photo: coffeeHillPhoto,
  },
  {
    id: 'day-3',
    tabLabel: { vi: 'Ngày 3', en: 'Day 3' },
    title: {
      vi: 'Vùng nguyên liệu 2.000 ha & Trở về',
      en: '2,000-ha growing region & departure',
    },
    summary: {
      vi: 'Thăm vùng nguyên liệu rộng lớn quanh Mai Sơn, chọn mua cà phê đặc sản làm quà trước khi xe đưa đoàn về lại điểm đón.',
      en: 'Explore the expansive growing region around Mai Son and pick up specialty coffee gifts before returning.',
    },
    stops: {
      vi: [
        { time: 'Sáng', detail: 'Bữa sáng & tham quan vùng nguyên liệu cà phê 2.000 ha' },
        { time: 'Cuối sáng', detail: 'Mua sắm cà phê đặc sản & quà lưu niệm Phúc Sinh' },
        { time: 'Trưa', detail: 'Bữa trưa chia tay tại nhà hàng & làm thủ tục trả phòng' },
        { time: 'Chiều', detail: 'Xe ô tô đưa khách về lại điểm đón ban đầu' },
      ],
      en: [
        { time: 'Morning', detail: 'Breakfast and visit to the 2,000-ha Arabica growing region' },
        { time: 'Late AM', detail: 'Select specialty coffee beans and Phuc Sinh souvenirs' },
        { time: 'Midday', detail: 'Farewell lunch and room check-out' },
        { time: 'Afternoon', detail: 'Return transfer by private car to pickup point' },
      ],
    },
    photo: PHOTOS.sunriseHills.src,
  },
];

const TOUR_INCLUDES: Record<Locale, string[]> = {
  vi: [
    'Xe ô tô đưa đón khứ hồi',
    '02 đêm phòng tiêu chuẩn (double/twin)',
    '02 bữa sáng tại khách sạn',
    '04 bữa ăn chính tại nhà hàng',
    'Hướng dẫn viên địa phương đồng hành',
    'Workshop hái, rang, xay & pha cà phê',
  ],
  en: [
    'Round-trip private car transfer',
    '2 nights in standard double/twin room',
    '2 daily breakfasts at the hotel',
    '4 main meals at the restaurant',
    'Dedicated local tour guide',
    'Hands-on picking, roasting & brewing workshop',
  ],
};

export function ExperiencesPage({ locale, bookingPrefill, onOpenBooking }: ExperiencesPageProps) {
  const [activeDayId, setActiveDayId] = useState<string>('day-1');
  const activeDay = TOUR_DAYS.find((d) => d.id === activeDayId) ?? TOUR_DAYS[0];
  const otherPackages = STAY_PACKAGES.filter((p) => p.id !== 'tour-3d2n');

  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Trải nghiệm' : 'Experiences'}
      breadcrumbLabel={locale === 'vi' ? 'Trải nghiệm' : 'Experiences'}
      title={locale === 'vi' ? 'Trải nghiệm & Hành trình' : 'Experiences & Journeys'}
      lead={
        locale === 'vi'
          ? 'Từ hành trình Farm to Cup 3N2Đ trọn gói trên đồi cà phê 11 ha đến kỳ nghỉ tự do và thuê trọn khu cho đoàn.'
          : 'From the all-inclusive 3D2N Farm-to-Cup coffee journey to independent stays and private group retreats.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/kham-pha', label: { vi: 'Khám phá Sơn La', en: 'Explore Son La' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-24 px-5 sm:px-8 lg:space-y-32 lg:px-10">
        {/* 1. Signature Highlight: Farm to Cup 3D2N */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-sand lg:col-span-7">
            <img
              src={coffeeHillPhoto}
              alt={
                locale === 'vi'
                  ? 'Đồi cà phê Arabica 11 ha trong hành trình Farm to Cup'
                  : '11-hectare Arabica hills featured in the Farm-to-Cup journey'
              }
              width={1400}
              height={875}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brand-red">
              {locale === 'vi' ? 'Hành trình đặc trưng' : 'Signature journey'}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Farm to Cup Coffee Tour 3N2Đ' : '3D2N Farm-to-Cup Coffee Tour'}
            </h2>
            <p className="max-w-[44ch] font-sans text-[15px] leading-[1.68] text-umber">
              {locale === 'vi'
                ? 'Hành trình trọn gói kết nối thiên nhiên, văn hóa Tây Bắc và câu chuyện hạt cà phê Arabica Sơn La từ nông trại đến tách cà phê.'
                : 'An all-inclusive highland journey connecting nature, Northwest culture, and Son La Arabica from farm to cup.'}
            </p>

            {/* 4 concise key facts (no boxy borders) */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-1">
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.14em] text-umber">
                  {locale === 'vi' ? 'Thời lượng' : 'Duration'}
                </dt>
                <dd className="mt-1 font-display text-[1.15rem] font-semibold text-arabica">
                  {locale === 'vi' ? '3 ngày 2 đêm' : '3 days, 2 nights'}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.14em] text-umber">
                  {locale === 'vi' ? 'Khởi hành' : 'Departure'}
                </dt>
                <dd className="mt-1 font-display text-[1.15rem] font-semibold text-arabica">
                  {locale === 'vi' ? 'Hằng ngày' : 'Daily'}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.14em] text-umber">
                  {locale === 'vi' ? 'Quy mô vùng trồng' : 'Coffee estate'}
                </dt>
                <dd className="mt-1 font-display text-[1.15rem] font-semibold text-arabica">
                  {locale === 'vi' ? '11 ha & 2.000 ha' : '11 ha & 2,000 ha'}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.14em] text-umber">
                  {locale === 'vi' ? 'Di chuyển' : 'Transfers'}
                </dt>
                <dd className="mt-1 font-display text-[1.15rem] font-semibold text-arabica">
                  {locale === 'vi' ? 'Xe đưa đón 2 chiều' : 'Round-trip car'}
                </dd>
              </div>
            </dl>

            <div className="pt-2">
              <UnchartedButton
                variant="primary"
                size="lg"
                onClick={() => onOpenBooking({ mode: 'package', packageId: 'tour-3d2n' })}
              >
                {locale === 'vi' ? 'Đặt gói 3N2Đ' : 'Book 3D2N tour'}
              </UnchartedButton>
            </div>
          </div>
        </section>

        {/* 2. Interactive 3-Day Itinerary */}
        <section className="space-y-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Lịch trình chi tiết' : 'Detailed itinerary'}
            </h2>

            <div
              role="tablist"
              aria-label={locale === 'vi' ? 'Chọn ngày trong lịch trình' : 'Select itinerary day'}
              className="flex items-center gap-6"
            >
              {TOUR_DAYS.map((day) => {
                const isActive = day.id === activeDay.id;
                return (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDayId(day.id)}
                    className={`min-h-11 border-b-[2px] font-sans text-[13px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'border-brand-red text-arabica'
                        : 'border-transparent text-umber hover:text-arabica'
                    }`}
                  >
                    {day.tabLabel[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
          >
            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-3">
                <h3 className="font-display text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold leading-[1.22] tracking-[-0.02em] text-arabica">
                  {activeDay.title[locale]}
                </h3>
                <p className="max-w-[50ch] font-sans text-[14.5px] leading-[1.68] text-umber">
                  {activeDay.summary[locale]}
                </p>
              </div>

              <ul className="divide-y divide-arabica/8">
                {activeDay.stops[locale].map((stop) => (
                  <li
                    key={stop.time}
                    className="grid grid-cols-12 items-baseline gap-4 py-4"
                  >
                    <span className="col-span-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-red sm:col-span-2">
                      {stop.time}
                    </span>
                    <span className="col-span-9 font-sans text-[14.5px] leading-[1.58] text-arabica sm:col-span-10">
                      {stop.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="aspect-[4/3] w-full overflow-hidden rounded-none bg-sand lg:col-span-6">
              <img
                src={activeDay.photo}
                alt={activeDay.title[locale]}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-opacity duration-300"
              />
            </div>
          </div>
        </section>

        {/* 3. What's Included + Other Packages */}
        <section className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Dịch vụ bao gồm' : "What's included"}
            </h2>
            <ul className="space-y-3">
              {TOUR_INCLUDES[locale].map((item) => (
                <li key={item} className="flex items-start gap-3 font-sans text-[14.5px] text-arabica">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Lựa chọn lưu trú khác' : 'Other ways to stay'}
            </h2>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              {otherPackages.map((pkg) => (
                <article key={pkg.id} className="flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
                      {pkg.duration[locale]} · {pkg.audience[locale]}
                    </p>
                    <h3 className="font-display text-[1.45rem] font-bold leading-[1.24] tracking-[-0.015em] text-arabica">
                      {pkg.title[locale]}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.65] text-umber">
                      {pkg.summary[locale]}
                    </p>
                  </div>
                  <div>
                    <UnchartedButton
                      variant="link"
                      onClick={() =>
                        onOpenBooking(
                          pkg.id === 'room-stay'
                            ? { mode: 'room', roomTierId: 'mountain-double' }
                            : { mode: 'package', packageId: pkg.id }
                        )
                      }
                    >
                      {locale === 'vi' ? 'Tư vấn gói này' : 'Inquire package'}
                    </UnchartedButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Estate Amenities Index (open, zero index numbers) */}
        <section className="space-y-10">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-arabica">
            {locale === 'vi' ? 'Tiện ích trong khuôn viên' : 'Estate amenities'}
          </h2>

          <ul className="divide-y divide-arabica/8">
            {HOTEL_FACILITIES.map((fac) => (
              <li
                key={fac.id}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <h3 className="font-display text-[1.3rem] font-semibold tracking-[-0.015em] text-arabica sm:col-span-4">
                  {fac.name[locale]}
                </h3>
                <p className="text-[14px] leading-[1.6] text-umber sm:col-span-6">
                  {fac.tagline[locale]}
                </p>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber tabular-nums sm:col-span-2 sm:text-right">
                  {fac.hours[locale]}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
