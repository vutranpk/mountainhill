import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { HOTEL_FACILITIES, PHOTOS } from '../data/mountainhill';
import type { BookingPackageId, BookingPrefill, Locale } from '../data/types';
import coffeeHillPhoto from '../../images/vuon-caphe.webp';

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
      vi: 'Nhà máy, vườn thực nghiệm & Coffee Show',
      en: 'Wet mill, Organic farm & Coffee Show',
    },
    summary: {
      vi: 'Tham quan nhà máy chế biến ướt Arabica Sơn La, vườn thực nghiệm Organic, thưởng thức Coffee Show, ăn tối và nghỉ đêm tại khu lưu trú.',
      en: 'Tour the wet-processing mill and Organic experimental farm, enjoy the Coffee Show, dinner, and stay overnight on the hill.',
    },
    stops: {
      vi: [
        { time: 'Chiều', detail: 'Tham quan nhà máy chế biến ướt & vườn cà phê thực nghiệm Organic' },
        { time: 'Cuối chiều', detail: 'Trải nghiệm Coffee Show & thử nếm Arabica Blue Sơn La' },
        { time: 'Tối', detail: 'Bữa tối ẩm thực bản địa & nghỉ đêm tại khách sạn Mountain Hill' },
      ],
      en: [
        { time: 'Afternoon', detail: 'Guided visit to the wet-processing mill & Organic experimental farm' },
        { time: 'Late PM', detail: 'Interactive Coffee Show & Arabica Blue Son La tasting' },
        { time: 'Evening', detail: 'Local Son La dinner & overnight stay at Mountain Hill' },
      ],
    },
    photo: PHOTOS.heroHighlands.src,
  },
  {
    id: 'day-2',
    tabLabel: { vi: 'Ngày 2', en: 'Day 2' },
    title: {
      vi: 'Văn hóa vùng nguyên liệu cà phê',
      en: 'Growing-region culture & tasting',
    },
    summary: {
      vi: 'Khám phá đời sống văn hóa vùng nguyên liệu cà phê, thưởng thức trọn bộ bữa sáng – trưa – tối và nghỉ đêm thứ hai.',
      en: 'Explore the local coffee-growing community with full-day meals (breakfast, lunch & dinner) and your second overnight stay.',
    },
    stops: {
      vi: [
        { time: 'Sáng', detail: 'Bữa sáng trên đồi & tham quan vùng nguyên liệu cà phê bản địa' },
        { time: 'Trưa', detail: 'Ẩm thực bản địa Sơn La & nghỉ trưa tại khu lưu trú' },
        { time: 'Tối', detail: 'Bữa tối giao lưu văn hóa & nghỉ đêm thứ hai trên đồi' },
      ],
      en: [
        { time: 'Morning', detail: 'Hillside breakfast & guided walk into local growing communities' },
        { time: 'Midday', detail: 'Local Son La lunch & relaxed afternoon break' },
        { time: 'Evening', detail: 'Cultural dinner & second overnight on the hill' },
      ],
    },
    photo: PHOTOS.farmerBucket.src,
  },
  {
    id: 'day-3',
    tabLabel: { vi: 'Ngày 3', en: 'Day 3' },
    title: {
      vi: 'Trải nghiệm văn hóa & check-in Sơn La',
      en: 'Local culture & Son La highlights',
    },
    summary: {
      vi: 'Tiếp nối hành trình văn hóa bản địa và ghé các điểm du lịch nổi tiếng Sơn La trước khi kết thúc tour.',
      en: 'Immerse in local traditions and visit iconic Son La landmarks before heading home.',
    },
    stops: {
      vi: [
        { time: 'Sáng', detail: 'Bữa sáng & trải nghiệm văn hóa vùng cao bản địa' },
        { time: 'Trưa', detail: 'Check-in các điểm du lịch nổi tiếng Sơn La & mua quà mang về' },
        { time: 'Chiều', detail: 'Kết thúc hành trình From Farm to Cup 3N2Đ' },
      ],
      en: [
        { time: 'Morning', detail: 'Breakfast & local highland cultural experience' },
        { time: 'Midday', detail: 'Iconic Son La landmarks & specialty coffee gifts' },
        { time: 'Afternoon', detail: 'End of the 3D2N From Farm to Cup journey' },
      ],
    },
    photo: PHOTOS.cloudSea.src,
  },
];

const TOUR_INCLUDES: Record<Locale, string[]> = {
  vi: [
    '02 đêm phòng tiêu chuẩn (~33 m²)',
    'Bữa ăn theo lịch trình (sáng – trưa – tối)',
    'Tham quan vườn Organic & nhà máy',
    'Coffee Show & thử nếm Arabica',
    'Giấy phép & bảo hiểm du lịch đầy đủ',
    'Hỗ trợ ấn phẩm song ngữ Việt – Anh',
  ],
  en: [
    '2 nights in standard key (~33 m²)',
    'Scheduled meals (breakfast, lunch & dinner)',
    'Organic farm & wet-mill access',
    'Coffee Show & Arabica tasting',
    'Licensed operator & travel insurance',
    'Bilingual (VI / EN) guest materials',
  ],
};

interface ShorterTour {
  id: Exclude<BookingPackageId, 'room-stay'>;
  duration: Record<Locale, string>;
  title: Record<Locale, string>;
  price: Record<Locale, string>;
  unit: Record<Locale, string>;
  discount?: Record<Locale, string>;
  summary: Record<Locale, string>;
  photo: string;
  alt: Record<Locale, string>;
}

const SHORTER_TOURS: ShorterTour[] = [
  {
    id: 'farm-basic',
    duration: { vi: '2 – 2,5 giờ', en: '2 – 2.5 hrs' },
    title: { vi: 'Farm Tour Basic', en: 'Farm Tour Basic' },
    price: { vi: '125.000₫', en: '125,000₫' },
    unit: { vi: '/ vé', en: '/ ticket' },
    summary: {
      vi: 'Tham quan vườn cà phê, thu hái theo mùa, tìm hiểu quy trình chế biến và thưởng thức cà phê.',
      en: 'Orchard walk, seasonal cherry picking, processing overview, and fresh coffee tasting.',
    },
    photo: PHOTOS.coffeePathRidge.src,
    alt: {
      vi: 'Lối mòn đất đỏ xuyên qua đồi cà phê chín Sơn La',
      en: 'Red dirt trail winding through ripe Son La coffee hills',
    },
  },
  {
    id: 'farm-half-day',
    duration: { vi: 'Nửa ngày', en: 'Half day' },
    title: { vi: 'From Farm to Cup ½ Ngày', en: 'From Farm to Cup ½ Day' },
    price: { vi: '514.000₫', en: '514,000₫' },
    unit: { vi: '/ khách', en: '/ guest' },
    discount: { vi: 'Đoàn >10: −35%', en: 'Group >10: −35%' },
    summary: {
      vi: 'Vườn thực nghiệm, trải nghiệm rang xay, thu hái theo mùa, văn hóa và ẩm thực bản địa.',
      en: 'Experimental farm, roasting workshop, seasonal picking, local culture, and dining.',
    },
    photo: PHOTOS.harvestDrone.src,
    alt: {
      vi: 'Góc nhìn từ trên cao hoạt động thu hái cà phê tại vườn',
      en: 'Overhead view of seasonal coffee cherry picking in the orchard',
    },
  },
  {
    id: 'tour-2d1n',
    duration: { vi: '2 ngày · 1 đêm', en: '2 days · 1 night' },
    title: { vi: 'From Farm to Cup 2N1Đ', en: 'From Farm to Cup 2D1N' },
    price: { vi: '1.200.000₫', en: '1,200,000₫' },
    unit: { vi: '/ khách', en: '/ guest' },
    discount: { vi: 'Đoàn >10: −40%', en: 'Group >10: −40%' },
    summary: {
      vi: 'Ngày 1: nhà máy, vườn thực nghiệm, Coffee Show, ăn tối & lưu trú. Ngày 2: văn hóa & ẩm thực.',
      en: 'Day 1: mill, farm, Coffee Show, dinner & stay. Day 2: local culture & dining.',
    },
    photo: PHOTOS.balconyCloudsWide.src,
    alt: {
      vi: 'Biển mây sớm nhìn thẳng từ ban công phòng nghỉ',
      en: 'Morning sea of clouds viewed straight from a room balcony',
    },
  },
];

export function ExperiencesPage({ locale, bookingPrefill, onOpenBooking }: ExperiencesPageProps) {
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    captured: boolean;
    startX: number;
    startScrollLeft: number;
  }>({
    active: false,
    captured: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const activeDay = TOUR_DAYS[activeDayIdx] ?? TOUR_DAYS[0];

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = carouselRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      captured: false,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = carouselRef.current;
    if (!el) return;
    const dx = e.clientX - dragStateRef.current.startX;
    // Only capture pointer after real horizontal drag (> 5px) so plain clicks are never swallowed
    if (!dragStateRef.current.captured && Math.abs(dx) > 5) {
      dragStateRef.current.captured = true;
      setIsDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    if (dragStateRef.current.captured) {
      el.scrollLeft = dragStateRef.current.startScrollLeft - dx;
    }
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    dragStateRef.current.captured = false;
    setIsDragging(false);
    const el = carouselRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    updateScrollState();
  };

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = carouselRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.62), behavior: 'smooth' });
  };

  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Trải nghiệm' : 'Experiences'}
      breadcrumbLabel={locale === 'vi' ? 'Trải nghiệm' : 'Experiences'}
      title={locale === 'vi' ? 'Trải nghiệm & Tour' : 'Tours & Experiences'}
      lead={
        locale === 'vi'
          ? 'Bốn chương trình From Farm to Cup từ 2 giờ đến 3 ngày 2 đêm, kèm không gian cà phê Organic, ẩm thực bản địa và BBQ sân vườn.'
          : 'Four From Farm to Cup programs from 2 hours to 3 days 2 nights, paired with Organic coffee, local dining, and garden BBQ.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/kham-pha', label: { vi: 'Khám phá Sơn La', en: 'Explore Son La' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-24 px-5 sm:px-8 lg:space-y-32 lg:px-10">
        {/* 1. Signature 3D2N Program — 7/5 Editorial Split + Inline Itinerary Tabs */}
        <section className="space-y-14 lg:space-y-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-none bg-sand lg:col-span-7">
              <img
                src={coffeeHillPhoto}
                alt={
                  locale === 'vi'
                    ? 'Vườn cà phê Arabica trong hành trình From Farm to Cup 3N2Đ'
                    : 'Arabica coffee hills on the 3D2N From Farm to Cup tour'
                }
                width={1600}
                height={1200}
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-2.5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
                  {locale === 'vi' ? 'CHƯƠNG TRÌNH CHỦ LỰC · 3 NGÀY 2 ĐÊM' : 'SIGNATURE · 3 DAYS 2 NIGHTS'}
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.14] tracking-[-0.025em] text-arabica">
                  From Farm to Cup 3N2Đ
                </h2>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
                  <span className="font-display text-[1.85rem] font-bold leading-none text-brand-red tabular-nums">
                    {locale === 'vi' ? '2.400.000₫' : '2,400,000₫'}
                  </span>
                  <span className="font-sans text-[13px] text-umber">
                    {locale === 'vi' ? '/ khách' : '/ guest'}
                  </span>
                  <span className="font-sans text-[12px] font-semibold text-arabica">
                    {locale === 'vi' ? '· Đoàn >10 giảm 40%' : '· Group >10: −40%'}
                  </span>
                </div>
              </div>

              <p className="max-w-[46ch] font-sans text-[14.5px] leading-[1.68] text-umber">
                {locale === 'vi'
                  ? 'Hành trình trọn vẹn qua nhà máy chế biến ướt, vườn thực nghiệm Organic, Coffee Show, 2 đêm nghỉ tại Mountain Hill và các điểm văn hóa nổi tiếng Sơn La.'
                  : 'Complete immersion across the wet-processing mill, Organic experimental farm, Coffee Show, two nights at Mountain Hill, and Son La cultural landmarks.'}
              </p>

              <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {TOUR_INCLUDES[locale].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-arabica"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <UnchartedButton
                  variant="primary"
                  size="lg"
                  onClick={() => onOpenBooking({ mode: 'package', packageId: 'tour-3d2n' })}
                >
                  {locale === 'vi' ? 'Đặt tour 3N2Đ' : 'Book 3D2N tour'}
                </UnchartedButton>
              </div>
            </div>
          </div>

          {/* Interactive 3-Day Itinerary — Balanced 6/6 Vertical Timeline Split */}
          <div className="grid grid-cols-1 gap-10 border-t border-arabica/10 pt-12 lg:grid-cols-12 lg:items-stretch lg:gap-14">
            {/* Left: Heading + Anchored Day Tabs + Vertical Timeline Rail */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div className="space-y-5">
                <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-arabica">
                  {locale === 'vi' ? 'Lịch trình 3 ngày' : 'Three-day itinerary'}
                </h3>

                <div
                  role="tablist"
                  aria-label={locale === 'vi' ? 'Chọn ngày lịch trình' : 'Select itinerary day'}
                  className="flex items-center gap-6 border-b border-arabica/10"
                >
                  {TOUR_DAYS.map((day, idx) => {
                    const isActive = idx === activeDayIdx;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveDayIdx(idx)}
                        className={`relative min-h-11 pb-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          isActive ? 'text-arabica' : 'text-umber/55 hover:text-arabica'
                        }`}
                      >
                        <span className="mr-1.5 font-mono text-[10.5px] font-medium tabular-nums text-umber/60">
                          {`0${idx + 1}`}
                        </span>
                        {day.tabLabel[locale]}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-brand-red transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-bold leading-[1.22] tracking-[-0.015em] text-arabica">
                  {activeDay.title[locale]}
                </h4>

                <ol className="relative space-y-6 border-l border-arabica/14 pl-6">
                  {activeDay.stops[locale].map((stop) => (
                    <li key={`${activeDay.id}-${stop.time}`} className="relative space-y-1">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-brand-red ring-4 ring-alabaster"
                      />
                      <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.15em] text-brand-red">
                        {stop.time}
                      </p>
                      <p className="font-sans text-[14.5px] leading-[1.6] text-arabica">
                        {stop.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right: Crossfading 16:10 Photograph (matches left column height cleanly) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-sand lg:col-span-6">
              {TOUR_DAYS.map((day, idx) => (
                <img
                  key={day.id}
                  src={day.photo}
                  alt={idx === activeDayIdx ? day.title[locale] : ''}
                  width={1280}
                  height={800}
                  aria-hidden={idx !== activeDayIdx}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeDayIdx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-arabica-deep/65 to-transparent"
              />
              <p className="absolute bottom-5 left-5 z-10 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-alabaster tabular-nums sm:bottom-6 sm:left-6">
                {locale === 'vi'
                  ? `NGÀY 0${activeDayIdx + 1} / 0${TOUR_DAYS.length}`
                  : `DAY 0${activeDayIdx + 1} / 0${TOUR_DAYS.length}`}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Three Shorter Programs — Open 3-Column Visual Grid (Zero Excel table, Zero 3D2N repeat) */}
        <section className="space-y-10 border-t border-arabica/10 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Các gói tour ngắn hơn' : 'Shorter farm tours'}
            </h2>
            <p className="font-sans text-[13.5px] text-umber">
              {locale === 'vi'
                ? 'Chọn nhanh theo quỹ thời gian. Ưu đãi trực tiếp 35%–40% cho đoàn >10 khách.'
                : 'Pick by your schedule. 35%–40% off for groups of 10+ guests.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {SHORTER_TOURS.map((tour) => (
              <article key={tour.id} className="flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-none bg-sand">
                    <img
                      src={tour.photo}
                      alt={tour.alt[locale]}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
                      {tour.duration[locale]}
                      {tour.discount && (
                        <span className="ml-2 font-semibold text-brand-red">
                          · {tour.discount[locale]}
                        </span>
                      )}
                    </p>
                    <h3 className="font-display text-[1.45rem] font-bold leading-[1.2] tracking-[-0.015em] text-arabica">
                      {tour.title[locale]}
                    </h3>
                    <p className="font-display text-[1.4rem] font-bold leading-none text-arabica tabular-nums">
                      {tour.price[locale]}
                      <span className="ml-1 font-sans text-[12px] font-normal text-umber">
                        {tour.unit[locale]}
                      </span>
                    </p>
                    <p className="pt-1 font-sans text-[14px] leading-[1.62] text-umber">
                      {tour.summary[locale]}
                    </p>
                  </div>
                </div>

                <div>
                  <UnchartedButton
                    variant="link"
                    onClick={() => onOpenBooking({ mode: 'package', packageId: tour.id })}
                  >
                    {locale === 'vi' ? 'Tư vấn gói này' : 'Inquire tour'}
                  </UnchartedButton>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Tailor-Made Programs — Structured Editorial Index Rows (per-program CTA) */}
        <section className="space-y-8 border-t border-arabica/10 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi'
                ? 'Thiết kế riêng cho đoàn & chuyên gia'
                : 'Tailor-made programs'}
            </h2>
            <p className="font-sans text-[13.5px] text-umber">
              {locale === 'vi'
                ? 'Lịch trình linh hoạt theo quy mô đoàn và mục tiêu chuyến đi.'
                : 'Flexible itineraries built around your group size and focus.'}
            </p>
          </div>

          <div className="divide-y divide-arabica/10 border-y border-arabica/10">
            {[
              {
                num: '01',
                tag: { vi: 'QUỐC TẾ & CHUYÊN GIA', en: 'SPECIALISTS & INTL' },
                title: {
                  vi: 'Chuyên đề Cà phê đặc sản',
                  en: 'Specialty Coffee Immersion',
                },
                desc: {
                  vi: 'Tham quan vùng nguyên liệu bền vững, ăn trưa bản địa, thăm nhà máy chế biến ướt, phiên rang mẫu và thử nếm (cupping / blind cupping) các dòng Arabica Sơn La.',
                  en: 'Sustainable farm visit, local lunch, wet-processing mill tour, sample roasting, and private cupping / blind cupping of Son La Arabica lots.',
                },
                note: {
                  vi: 'Quan tâm chương trình Chuyên đề Cà phê đặc sản (cupping / nhà máy / vùng nguyên liệu).',
                  en: 'Interested in the Specialty Coffee Immersion (cupping / wet mill / sustainable farm).',
                },
              },
              {
                num: '02',
                tag: { vi: '16 – 50 KHÁCH', en: '16 – 50 GUESTS' },
                title: {
                  vi: 'Liên tuyến Tây Bắc 3 Ngày 2 Đêm',
                  en: 'Northwest Circuit 3D2N',
                },
                desc: {
                  vi: 'Kết nối cung đường Mộc Châu – Sơn La – Điện Biên – Sa Pa; kết hợp trekking nhẹ, giao lưu văn hóa bản địa và tiệc BBQ ngoài trời buổi tối tại nông trại.',
                  en: 'Links Moc Chau – Son La – Dien Bien – Sa Pa with light trekking, cultural exchange, and evening farm BBQ.',
                },
                note: {
                  vi: 'Quan tâm chương trình Liên tuyến Tây Bắc 3N2Đ (16–50 khách).',
                  en: 'Interested in the Northwest Circuit 3D2N (16–50 guests).',
                },
              },
            ].map((item) => (
              <div
                key={item.num}
                className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-9"
              >
                <div className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col lg:gap-1.5">
                  <span className="font-display text-[1.5rem] font-bold leading-none text-brand-red tabular-nums">
                    {item.num}
                  </span>
                  <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-umber">
                    {item.tag[locale]}
                  </span>
                </div>

                <div className="space-y-2 lg:col-span-6">
                  <h3 className="font-display text-[clamp(1.35rem,2vw,1.65rem)] font-bold leading-[1.2] tracking-[-0.015em] text-arabica">
                    {item.title[locale]}
                  </h3>
                  <p className="max-w-[58ch] font-sans text-[14.5px] leading-[1.68] text-umber">
                    {item.desc[locale]}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:flex lg:justify-end">
                  <UnchartedButton
                    variant="link"
                    onClick={() =>
                      onOpenBooking({
                        mode: 'package',
                        packageId: 'group-buyout',
                        note: item.note[locale],
                      })
                    }
                  >
                    {locale === 'vi' ? 'Tư vấn chương trình' : 'Inquire program'}
                  </UnchartedButton>
                </div>
              </div>
            ))}
          </div>

          <p className="max-w-[74ch] border-l-2 border-brand-red/70 pl-4 font-sans text-[13.5px] leading-[1.65] text-umber">
            <strong className="font-semibold text-arabica">
              {locale === 'vi' ? 'Lưu ý chung cho các tour: ' : 'General tour note: '}
            </strong>
            {locale === 'vi'
              ? 'Chuẩn bị giày thể thao, trang phục thoải mái (tránh giày cao gót), kem chống nắng, nước uống và máy ảnh. Các hoạt động ngoài trời vui lòng đăng ký trước.'
              : 'Please wear sneakers and comfortable clothes (avoid heels), and bring sunscreen, water, and a camera. Register outdoor activities in advance.'}
          </p>
        </section>
      </div>

      {/* 4. Dining & Facilities — Borderless Horizontal Peek Carousel (independent of tours) */}
      <section className="relative mt-24 lg:mt-32">
        {/* Conditional edge arrows (desktop): only visible when more slides exist in that direction */}
        <button
          type="button"
          onClick={() => scrollCarousel(-1)}
          aria-label={locale === 'vi' ? 'Xem mục trước' : 'Scroll previous'}
          aria-hidden={!canScrollLeft}
          tabIndex={canScrollLeft ? 0 : -1}
          className={`hidden lg:inline-flex absolute left-6 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-arabica/14 bg-alabaster/95 text-arabica backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-arabica hover:bg-arabica hover:text-alabaster cursor-pointer ${
            canScrollLeft ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-95'
          }`}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollCarousel(1)}
          aria-label={locale === 'vi' ? 'Xem mục tiếp' : 'Scroll next'}
          aria-hidden={!canScrollRight}
          tabIndex={canScrollRight ? 0 : -1}
          className={`hidden lg:inline-flex absolute right-6 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-arabica/14 bg-alabaster/95 text-arabica backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-arabica hover:bg-arabica hover:text-alabaster cursor-pointer ${
            canScrollRight ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-95'
          }`}
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>

        {/* Horizontal Peek Track (4:5 sharp 0px resort cards — supports mouse drag + touch swipe) */}
        <div
          ref={carouselRef}
          data-cursor-type={canScrollLeft || canScrollRight ? 'drag' : undefined}
          data-cursor-label={canScrollLeft || canScrollRight ? (locale === 'vi' ? 'KÉO' : 'DRAG') : undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label={locale === 'vi' ? 'Danh sách ẩm thực và tiện ích' : 'Dining and facilities carousel'}
          className={`flex gap-5 overflow-x-auto px-5 scroll-pl-5 sm:px-8 sm:scroll-pl-8 lg:gap-7 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:scroll-pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'snap-none cursor-grabbing select-none' : 'snap-x snap-mandatory cursor-grab'
          }`}
        >
          {HOTEL_FACILITIES.map((fac) => {
            const photo = PHOTOS[fac.photoId];
            return (
              <article
                key={fac.id}
                className="group relative aspect-[4/5] w-[74vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-none bg-arabica-deep sm:w-[44vw] lg:w-[30vw] lg:max-w-[400px]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt[locale]}
                  width={800}
                  height={1000}
                  loading="lazy"
                  draggable={false}
                  className="pointer-events-none h-full w-full select-none object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-arabica-deep/88 via-arabica-deep/44 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 space-y-1.5 p-5 sm:p-6">
                  <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.16em] text-alabaster/78 tabular-nums">
                    {fac.hours[locale]}
                  </p>
                  <h3 className="font-display text-[clamp(1.35rem,2vw,1.65rem)] font-bold leading-[1.2] tracking-[-0.015em] text-alabaster">
                    {fac.name[locale]}
                  </h3>
                  <p className="line-clamp-2 font-sans text-[13.5px] leading-[1.55] text-alabaster/84">
                    {fac.tagline[locale]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
