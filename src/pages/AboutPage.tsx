import { PageShell } from '../components/layout/PageShell';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import type { BookingPrefill, Locale } from '../data/types';
import aboutPhoto from '../../images/about.webp';
import coffeeHillPhoto from '../../images/vuon-caphe.webp';

interface AboutPageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const MILESTONES: Array<{
  year: Record<Locale, string>;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}> = [
  {
    year: { vi: '2001', en: '2001' },
    title: {
      vi: 'Nền tảng từ Phúc Sinh Group',
      en: 'Roots in Phuc Sinh Group',
    },
    detail: {
      vi: 'Hành trình bắt đầu từ một doanh nghiệp Việt theo đuổi nông sản bền vững và tình yêu với cà phê đặc sản.',
      en: 'Our story began with a Vietnamese family company committed to sustainable agriculture and specialty coffee.',
    },
  },
  {
    year: { vi: '2018', en: '2018' },
    title: {
      vi: 'Gắn bó với sườn đồi Chiềng Mung',
      en: 'Putting down roots in Chieng Mung',
    },
    detail: {
      vi: 'Phúc Sinh Sơn La chọn Mai Sơn làm nơi phát triển dòng Arabica Blue Son La cùng cộng đồng nông dân bản địa.',
      en: 'Phuc Sinh Son La made Mai Son home, partnering with local growers to nurture Blue Son La Arabica.',
    },
  },
  {
    year: { vi: '2024–Nay', en: '2024–Now' },
    title: {
      vi: 'Mountain Hill mở cửa đón khách',
      en: 'Mountain Hill welcomes guests',
    },
    detail: {
      vi: 'Khách sạn nghỉ dưỡng trên đồi đi vào hoạt động với 15 phòng nghỉ, nhà hàng Tây Bắc, K Coffee Lounge và hành trình Farm to Cup.',
      en: 'Our hillside hotel opened with 15 quiet keys, Northwest dining, K Coffee Lounge, and immersive Farm-to-Cup stays.',
    },
  },
];

export function AboutPage({ locale, bookingPrefill, onOpenBooking }: AboutPageProps) {
  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Về chúng tôi' : 'About'}
      breadcrumbLabel={locale === 'vi' ? 'Về chúng tôi' : 'About'}
      title={locale === 'vi' ? 'Về Mountain Hill' : 'About Mountain Hill'}
      lead={
        locale === 'vi'
          ? 'Thuộc Công ty Cổ phần Phúc Sinh Sơn La – Tập đoàn Phúc Sinh, tọa lạc tại Bản Mạt, xã Chiềng Mung, tỉnh Sơn La — vùng trồng cà phê Arabica trọng điểm của Việt Nam.'
          : 'Part of Phuc Sinh Son La Corp – Phuc Sinh Group, located in Mat Hamlet, Chieng Mung Commune, Son La Province — one of Vietnam’s premier Arabica growing regions.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/lien-he', label: { vi: 'Liên hệ & Đường đi', en: 'Contact & Directions' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] space-y-24 px-5 sm:px-8 lg:space-y-32 lg:px-10">
        {/* 1. Main Hotel Story Split */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-none bg-sand lg:col-span-7">
            <img
              src={aboutPhoto}
              alt={
                locale === 'vi'
                  ? 'Mặt tiền khách sạn Phúc Sinh Mountain Hill'
                  : 'Phuc Sinh Mountain Hill hotel facade'
              }
              width={1600}
              height={1200}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-arabica">
              {locale === 'vi'
                ? 'Kết nối nông dân, du khách và thiên nhiên.'
                : 'Connecting growers, travelers, and nature.'}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Phúc Sinh Mountain Hill (thuộc Công ty Cổ phần Phúc Sinh Sơn La – Tập đoàn Phúc Sinh) tọa lạc tại Bản Mạt, xã Chiềng Mung, tỉnh Sơn La — một trong những vùng trồng cà phê Arabica trọng điểm của Việt Nam.'
                : 'Phuc Sinh Mountain Hill (part of Phuc Sinh Son La Corp – Phuc Sinh Group) sits in Mat Hamlet, Chieng Mung Commune, Son La Province — one of Vietnam’s key Arabica coffee regions.'}
            </p>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Được xây dựng theo mô hình trung tâm kiểu mẫu kết hợp giữa nông nghiệp bền vững, du lịch trải nghiệm giáo dục và giao lưu văn hóa bản địa, kết nối trực tiếp người nông dân, du khách và thiên nhiên qua chuỗi giá trị minh bạch “From Farm to Cup”.'
                : 'Built as a model center combining sustainable agriculture, educational travel experiences, and local cultural exchange, linking farmers, travelers, and nature directly through a transparent “From Farm to Cup” value chain.'}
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

        {/* 3. Concise Timeline (Hotel as the centerpiece) */}
        <section className="space-y-10">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-arabica">
            {locale === 'vi' ? 'Hành trình đến hôm nay' : 'Our journey'}
          </h2>

          <ol className="divide-y divide-arabica/8">
            {MILESTONES.map((item) => (
              <li
                key={item.year.en}
                className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-none text-brand-red tabular-nums sm:col-span-3">
                  {item.year[locale]}
                </span>
                <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.015em] text-arabica sm:col-span-4">
                  {item.title[locale]}
                </h3>
                <p className="max-w-[54ch] font-sans text-[14.5px] leading-[1.68] text-umber sm:col-span-5">
                  {item.detail[locale]}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. Estate Highlight */}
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
              <UnchartedButton variant="link" href="#/luu-tru">
                {locale === 'vi' ? 'Xem phòng' : 'Rooms'}
              </UnchartedButton>
              <UnchartedButton variant="link" href="#/trai-nghiem">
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
