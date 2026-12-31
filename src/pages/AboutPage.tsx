import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toAppUrl } from '../hooks/useRoute';
import { PageShell } from '../components/layout/PageShell';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { PHOTOS } from '../data/mountainhill';
import type { BookingPrefill, Locale } from '../data/types';
import coffeeHillPhoto from '../../images/vuon-caphe.webp';

interface AboutPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const ABOUT_HOTEL_SLIDES = [
  PHOTOS.hotelPalmEntrance,
  PHOTOS.hotelFacade,
  PHOTOS.hotelGardenWalk,
  PHOTOS.hotelStiltHouse,
  PHOTOS.hotelCorridor,
  PHOTOS.kCoffeeTerrace,
  PHOTOS.espressoCrema,
];

export function AboutPage({ locale, bookingPrefill, onOpenBooking }: AboutPageProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const totalSlides = ABOUT_HOTEL_SLIDES.length;
  const activeSlide = ABOUT_HOTEL_SLIDES[slideIdx] ?? ABOUT_HOTEL_SLIDES[0];

  const stepSlide = (delta: number) => {
    setSlideIdx((prev) => (prev + delta + totalSlides) % totalSlides);
  };

  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Về chúng tôi' : 'About'}
      breadcrumbLabel={locale === 'vi' ? 'Về chúng tôi' : 'About'}
      title={locale === 'vi' ? 'Về Mountain Hill' : 'About Mountain Hill'}
      lead={
        locale === 'vi'
          ? 'Nằm giữa vùng cà phê Arabica trọng điểm tại Chiềng Mung, Sơn La. Một chốn nghỉ bình yên gắn liền với câu chuyện từ nông trại đến ly cà phê.'
          : 'Set in Vietnam’s premier Arabica growing region in Chieng Mung, Son La. A quiet hillside stay rooted in the journey from farm to cup.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/lien-he', label: { vi: 'Liên hệ & Đường đi', en: 'Contact & Directions' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-24 px-5 sm:px-8 lg:space-y-32 lg:px-10">
        {/* 1. Main Hotel Story Split + 7-Photo Real Hotel Slider (20–26.webp) */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-3 lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-sand">
              {ABOUT_HOTEL_SLIDES.map((photo, idx) => {
                const isShown = idx === slideIdx;
                return (
                  <img
                    key={photo.id}
                    src={photo.src}
                    alt={isShown ? photo.alt[locale] : ''}
                    width={1400}
                    height={1050}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    aria-hidden={!isShown}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,scale] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isShown ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
                    }`}
                  />
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-arabica-deep/55 to-transparent" />

              <div className="absolute right-4 bottom-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous photo'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-alabaster/25 bg-arabica-deep/50 text-alabaster backdrop-blur-md transition-colors hover:border-brand-red hover:bg-brand-red cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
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
                {String(slideIdx + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-arabica">
              {locale === 'vi'
                ? 'Kết nối nông dân, du khách và thiên nhiên.'
                : 'Connecting growers, travelers, and nature.'}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Phúc Sinh Mountain Hill (thuộc Công ty Cổ phần Phúc Sinh Sơn La – Tập đoàn Phúc Sinh) tọa lạc tại Bản Mạt, xã Chiềng Mung, tỉnh Sơn La, một trong những vùng trồng cà phê Arabica trọng điểm của Việt Nam.'
                : 'Phuc Sinh Mountain Hill (part of Phuc Sinh Son La Corp – Phuc Sinh Group) sits in Mat Hamlet, Chieng Mung Commune, Son La Province, one of Vietnam’s key Arabica coffee regions.'}
            </p>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Nơi đây kết hợp nông nghiệp bền vững, du lịch trải nghiệm giáo dục và văn hóa bản địa. Mọi hành trình đều nối liền người nông dân, du khách và thiên nhiên qua chuỗi giá trị minh bạch “From Farm to Cup”.'
                : 'Here, sustainable farming meets educational travel and local culture. Every stay connects growers, travelers, and nature through a transparent “From Farm to Cup” journey.'}
            </p>
          </div>
        </section>

        {/* 2. 3 Official PDF Pillars */}
        <section className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:gap-14">
          <div>
            <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-arabica tabular-nums">
              15
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Phòng tiêu chuẩn (~33 m²) có ban công hướng đồi xanh: 03 giường đơn lớn & 12 hai giường đơn.'
                : 'Standard keys (~33 m²) with green hillside balconies: 03 Double & 12 Twin.'}
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-arabica tabular-nums">
              30–50
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Lượt khách đón tiếp ổn định mỗi tháng (FIT, GIT, đoàn học sinh, chuyên gia quốc tế).'
                : 'Guests welcomed steadily every month (FIT, GIT, student groups, international specialists).'}
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-arabica">
              {locale === 'vi' ? 'Đầy đủ' : 'Licensed'}
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Giấy phép điều hành du lịch & bảo hiểm đầy đủ cho cả du khách Việt Nam và quốc tế.'
                : 'Full tour operator license and travel insurance for domestic and international guests.'}
            </p>
          </div>
        </section>

        {/* 3. Official Licensing, Safety & Visitor Flow */}
        <section className="grid grid-cols-1 gap-8 border-t border-arabica/10 pt-10 sm:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'PHÁP LÝ & ĐIỀU HÀNH' : 'LICENSED OPERATOR'}
            </p>
            <p className="mt-2 text-[14px] leading-[1.65] text-arabica">
              {locale === 'vi'
                ? 'Đã được cấp giấy phép điều hành du lịch đầy đủ theo quy định pháp luật.'
                : 'Fully licensed tour operator compliant with national travel regulations.'}
            </p>
          </div>
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'AN TOÀN DU KHÁCH' : 'GUEST INSURANCE'}
            </p>
            <p className="mt-2 text-[14px] leading-[1.65] text-arabica">
              {locale === 'vi'
                ? 'Hợp đồng bảo hiểm du lịch đầy đủ cho cả du khách Việt Nam và quốc tế.'
                : 'Comprehensive travel insurance for both domestic and international guests.'}
            </p>
          </div>
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
              {locale === 'vi' ? 'LƯU LƯỢNG ĐÓN TIẾP' : 'STEADY ATTENDANCE'}
            </p>
            <p className="mt-2 text-[14px] leading-[1.65] text-arabica">
              {locale === 'vi'
                ? 'Ổn định từ 30 – 50 lượt khách/tháng gồm khách lẻ (FIT), đoàn (GIT), đoàn học sinh và chuyên gia quốc tế.'
                : 'Steady flow of 30–50 guests per month across FIT, GIT groups, student delegations, and international experts.'}
            </p>
          </div>
        </section>

        {/* 3. Estate Highlight */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-arabica">
              {locale === 'vi'
                ? 'Nghỉ giữa đồi cà phê, chậm lại theo nhịp riêng.'
                : 'Slow days on the hill, fresh coffee close at hand.'}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Dù bạn chỉ muốn ngủ một đêm yên tĩnh hay khám phá sâu hành trình Farm to Cup cùng vùng cà phê Sơn La, Mountain Hill luôn giữ nhịp điệu thong thả, chân thành và tôn trọng trải nghiệm của từng vị khách.'
                : 'Whether you arrive for a single quiet night or an immersive Farm-to-Cup journey across Son La’s coffee hills, Mountain Hill keeps the pace unhurried and deeply personal.'}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <UnchartedButton variant="link" href={toAppUrl('/luu-tru', locale)}>
                {locale === 'vi' ? 'Xem phòng' : 'Rooms'}
              </UnchartedButton>
              <UnchartedButton variant="link" href={toAppUrl('/trai-nghiem', locale)}>
                {locale === 'vi' ? 'Hành trình 3N2Đ' : '3D2N journey'}
              </UnchartedButton>
            </div>
          </div>

          <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-sand lg:col-span-7">
            <img
              src={coffeeHillPhoto}
              alt={locale === 'vi' ? 'Đồi cà phê Arabica Sơn La' : 'Son La Arabica coffee hills'}
              width={1600}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
