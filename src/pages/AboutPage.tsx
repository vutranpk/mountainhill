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
      en: 'Our hillside hotel opened with 15 quiet rooms, Northwest dining, K Coffee Lounge, and immersive Farm-to-Cup stays.',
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
          ? 'Khách sạn nghỉ dưỡng trên sườn đồi Chiềng Mung, Mai Sơn, Sơn La — một chốn dừng tĩnh lặng thuộc Phúc Sinh Sơn La.'
          : 'A quiet hillside hotel in Chieng Mung, Mai Son, Son La, part of Phuc Sinh Son La.'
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
                ? 'Tối giản để nhường chỗ cho núi mây.'
                : 'Quiet architecture framed by hills and mist.'}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Nằm tách biệt trên khuôn viên đồi xanh 11 ha, Mountain Hill được thiết kế để mỗi căn phòng đều mở thẳng ra ánh sáng sớm, biển mây thung lũng và sự yên tĩnh mà phố thị khó có được.'
                : 'Set across 11 hectares of quiet green hills, Mountain Hill is designed so every room opens directly to morning light, drifting valley mist, and calm rarely found in the city.'}
            </p>
            <p className="text-[14.5px] leading-[1.7] text-umber">
              {locale === 'vi'
                ? 'Chúng tôi đón khách như đón người quen lên chơi đồi: phòng sạch ấm, bữa sáng đậm vị vùng cao và ly cà phê Arabica hái từ chính sườn đồi sau hiên phòng.'
                : 'We host like welcoming friends to the hills: warm quiet rooms, honest Northwest breakfasts, and fresh Arabica poured steps from the slopes where it grows.'}
            </p>
          </div>
        </section>

        {/* 2. 3 Hotel-First Pillars */}
        <section className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:gap-14">
          <div>
            <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-arabica tabular-nums">
              15
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Phòng nghỉ hướng núi và sân vườn, giữ trọn sự riêng tư và yên tĩnh.'
                : 'Mountain and garden-view rooms crafted for privacy and quiet rest.'}
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-arabica tabular-nums">
              11 ha
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Khuôn viên đồi xanh và vườn cà phê riêng bao quanh khách sạn.'
                : 'Private green hills and coffee gardens wrapping around the hotel.'}
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-arabica tabular-nums">
              1,050m
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-umber">
              {locale === 'vi'
                ? 'Độ cao lý tưởng giúp khí hậu Chiềng Mung mát lành và nhiều sương sớm.'
                : 'Elevation bringing cool highland air and drifting morning clouds.'}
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
