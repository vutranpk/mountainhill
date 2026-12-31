import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import { SiteFooter } from '../layout/SiteFooter';
import { toAppUrl } from '../../hooks/useRoute';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { TopographicPattern } from '../ui/TopographicPattern';
import { UnchartedButton } from '../ui/UnchartedButton';

interface FaqLogisticsSectionProps {
  locale: Locale;
  prefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

/**
 * Exact GoUncharted "09 FAQ" + Full-Bleed Landscape "Footer":
 * - Centered light-weight FAQ heading on #F5F1EA cream canvas.
 * - Full-width 1px rows with mono index left, light-weight question, minimal +/- right.
 * - Full-bleed atmospheric photograph Footer with centered CTA + 3 bottom columns.
 */
export function FaqLogisticsSection({ locale, prefill }: FaqLogisticsSectionProps) {
  return (
    <>
      <section id="logistics" className="relative overflow-hidden bg-transparent py-20 text-arabica sm:py-28 lg:py-36">
        <TopographicPattern variant="west" placement="left-open" parallaxY={48} className="top-0" />
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-10">
          {/* Left Sticky Editorial Intro */}
          <div
            data-reveal=""
            data-parallax-title=""
            className="space-y-4 lg:sticky lg:top-28 lg:col-span-4"
          >
            <SectionEyebrow>
              {locale === 'vi' ? 'Trước khi đến' : 'Before you go'}
            </SectionEyebrow>
            <h2 className="max-w-[13ch] font-display text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Giải Đáp Thường Gặp' : 'Questions, Answered'}
            </h2>
            <p className="max-w-[34ch] font-sans text-[14px] leading-[1.65] text-umber">
              {locale === 'vi'
                ? 'Những thông tin cần biết về nhận phòng, di chuyển và đặt dịch vụ tại Mountain Hill.'
                : 'Key details on check-in, getting here, and planning your stay at Mountain Hill.'}
            </p>
            <div className="pt-2">
              <UnchartedButton variant="link" href={toAppUrl('/lien-he', locale)}>
                {locale === 'vi' ? 'Liên hệ lễ tân' : 'Contact desk'}
              </UnchartedButton>
            </div>
          </div>

          {/* Right Readable Accordion Stack */}
          <div
            data-parallax-item=""
            className="divide-y divide-arabica/10 border-y border-arabica/10 lg:col-span-8"
          >
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.id} open={idx === 0} className="group">
                <summary className="flex min-h-20 w-full items-center justify-between gap-5 py-6 text-left transition-colors duration-200 hover:text-arabica/75 cursor-pointer select-none lg:py-7">
                  <span className="font-display text-[clamp(1.12rem,1.55vw,1.38rem)] font-semibold leading-[1.32] tracking-[-0.012em] text-arabica">
                    {item.question[locale]}
                  </span>
                  <span className="shrink-0 text-arabica">
                    <Plus
                      className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 motion-reduce:transition-none"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <div className="pb-7 pr-6">
                  <p className="max-w-[58ch] font-sans text-[14.5px] leading-[1.72] text-umber">
                    {item.answer[locale]}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter locale={locale} prefill={prefill} />
    </>
  );
}
