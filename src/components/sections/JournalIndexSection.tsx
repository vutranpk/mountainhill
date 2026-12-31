import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../../data/journal';
import type { BookingPrefill, Locale } from '../../data/types';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { toAppUrl } from '../../hooks/useRoute';
import { UnchartedButton } from '../ui/UnchartedButton';

interface JournalIndexSectionProps {
  locale: Locale;
  onBook: (prefill?: BookingPrefill) => void;
}

/**
 * Editorial "Ghi chú trước hành trình" (distinct from FAQ accordion right below):
 * - Desktop (`>= 1024px` — 3A): Magazine Split — large featured story left + 5-item index right.
 *   Hover/focus switches featured story instantaneously (all 5 photos mounted); click opens `#/kham-pha/:slug`.
 * - Mobile (`< 1024px` — 3B): Horizontal swipe slider showing 1 full story + ~40% peek of the next card.
 */
export function JournalIndexSection({ locale }: JournalIndexSectionProps) {
  const homeArticles = JOURNAL_ARTICLES.slice(0, 5);
  const [activeId, setActiveId] = useState<string>(homeArticles[0].id);
  const activeArticle =
    homeArticles.find((article) => article.id === activeId) ?? homeArticles[0];

  return (
    <section
      id="journal"
      className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-x-clip bg-transparent py-20 text-arabica sm:py-28 lg:py-36"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div
          data-reveal=""
          className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end lg:gap-12 lg:pb-16"
        >
          <div data-parallax-title="">
            <SectionEyebrow className="mb-3.5">
              {locale === 'vi' ? 'Khám phá' : 'Explore'}
            </SectionEyebrow>
            <h2 className="max-w-[14ch] font-display text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Cẩm Nang & Mùa Vụ' : 'Stories to Explore'}
            </h2>
          </div>
          <div data-parallax-sub="" className="flex flex-col items-start gap-2 sm:items-end">
            <p className="max-w-[40ch] font-sans text-[14px] leading-[1.6] text-umber sm:text-right">
              {locale === 'vi'
                ? 'Tổng hợp thời tiết theo mùa, cung đường di chuyển và những trải nghiệm đáng thử quanh Mountain Hill.'
                : 'Seasonal highlights, driving notes, and local experiences worth making time for around Mountain Hill.'}
            </p>
            <UnchartedButton variant="link" href={toAppUrl('/kham-pha', locale)}>
              {locale === 'vi' ? 'Xem tất cả' : 'View all'}
            </UnchartedButton>
          </div>
        </div>

        {/* DESKTOP (>= 1024px) — Balanced 6/6 Magazine Split */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Left: Featured Story Preview */}
          <article data-parallax-item="" className="flex flex-col lg:col-span-6">
            <a
              href={toAppUrl(`/kham-pha/${activeArticle.slug}`, locale)}
              data-cursor-label={locale === 'vi' ? 'ĐỌC' : 'READ'}
              className="group flex h-full flex-col justify-between gap-5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-sand">
                {homeArticles.map((article) => {
                  const isShown = article.id === activeArticle.id;
                  return (
                    <img
                      key={article.id}
                      src={article.photo}
                      alt={isShown ? article.photoAlt[locale] : ''}
                      width={1280}
                      height={800}
                      loading="eager"
                      decoding="async"
                      aria-hidden={!isShown}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isShown ? 'scale-100 opacity-100 group-hover:scale-[1.03]' : 'scale-[1.03] opacity-0'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-brand-red">
                  {activeArticle.category[locale]}
                </p>
                <h3 className="max-w-[24ch] font-display text-[clamp(1.65rem,2.2vw,2.05rem)] font-bold leading-[1.2] tracking-[-0.02em] text-arabica transition-colors group-hover:text-brand-red">
                  {activeArticle.title[locale]}
                </h3>
                <p className="max-w-[54ch] font-sans text-[14.5px] leading-[1.65] text-umber">
                  {activeArticle.summary[locale]}
                </p>
                <div className="pt-1">
                  <span className="inline-flex min-h-8 items-center gap-1.5 border-b border-arabica pb-0.5 font-sans text-[13px] font-semibold tracking-[0.01em] text-arabica transition-colors duration-200 group-hover:border-brand-red group-hover:text-brand-red">
                    <span>{locale === 'vi' ? 'Khám phá' : 'Explore'}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </a>
          </article>

          {/* Right: 5-Item Balanced Index with Compact Thumbnails */}
          <div
            data-parallax-sub=""
            className="flex flex-col justify-between divide-y divide-arabica/10 lg:col-span-6"
          >
            {homeArticles.map((article) => {
              const isActive = article.id === activeArticle.id;
              return (
                <a
                  key={article.id}
                  href={toAppUrl(`/kham-pha/${article.slug}`, locale)}
                  data-cursor-label={locale === 'vi' ? 'ĐỌC' : 'READ'}
                  onMouseEnter={() => setActiveId(article.id)}
                  onFocus={() => setActiveId(article.id)}
                  className={`group flex flex-1 items-center justify-between gap-5 py-5 transition-colors duration-200 lg:py-6 ${
                    isActive ? 'text-arabica' : 'text-arabica/72 hover:text-arabica'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-umber">
                      {article.category[locale]}
                    </p>
                    <h3 className="font-display text-[1.18rem] font-semibold leading-[1.28] tracking-[-0.015em]">
                      {article.title[locale]}
                    </h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <div className="aspect-[4/3] w-20 overflow-hidden rounded-none bg-sand">
                      <img
                        src={article.photo}
                        alt=""
                        width={160}
                        height={120}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover object-center transition-[opacity,transform] duration-300 ${
                          isActive ? 'scale-[1.04] opacity-100' : 'opacity-70 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-[transform,opacity,color] duration-250 ${
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-brand-red opacity-100'
                          : 'text-umber opacity-40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100'
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET (< 1024px) — 3B: 1 Full Card + ~40% Peek Horizontal Slider */}
      <div
        className="relative z-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 pt-1 sm:scroll-px-8 sm:px-8 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label={locale === 'vi' ? 'Danh sách khám phá' : 'Explore stories carousel'}
      >
        {homeArticles.map((article) => (
          <a
            key={article.id}
            href={toAppUrl(`/kham-pha/${article.slug}`, locale)}
            className="group block w-[67vw] max-w-[300px] shrink-0 snap-start space-y-3"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-none bg-sand">
              <img
                src={article.photo}
                alt={article.photoAlt[locale]}
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-active:scale-[1.03]"
              />
            </div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-brand-red">
              {article.category[locale]}
            </p>
            <h3 className="font-display text-[1.28rem] font-bold leading-[1.26] tracking-[-0.015em] text-arabica">
              {article.title[locale]}
            </h3>
            <p className="line-clamp-2 font-sans text-[13.5px] leading-[1.58] text-umber">
              {article.summary[locale]}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
