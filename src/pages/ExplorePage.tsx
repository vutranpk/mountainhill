import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { toAppUrl } from '../hooks/useRoute';
import { PageShell } from '../components/layout/PageShell';
import { UnchartedButton } from '../components/ui/UnchartedButton';
import { JOURNAL_ARTICLES, type JournalArticle } from '../data/journal';
import { SEASONS_FOCUS } from '../data/mountainhill';
import type { BookingPrefill, Locale } from '../data/types';

interface ExplorePageProps {
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

type TopicFilter = 'all' | 'season' | 'coffee' | 'guide' | 'culture';

const FILTER_TABS: Array<{ id: TopicFilter; label: Record<Locale, string> }> = [
  { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
  { id: 'season', label: { vi: 'Mùa vụ & Thời tiết', en: 'Seasons' } },
  { id: 'coffee', label: { vi: 'Cà phê', en: 'Coffee' } },
  { id: 'guide', label: { vi: 'Di chuyển', en: 'Travel' } },
  { id: 'culture', label: { vi: 'Văn hóa', en: 'Culture' } },
];

const ARTICLE_TOPIC: Record<string, TopicFilter> = {
  'san-may-ta-xua-chieng-mung': 'season',
  'cung-duong-ql6-ha-noi-mai-son': 'guide',
  'mua-thu-hoach-ca-phe-chieng-mung': 'coffee',
  'am-thuc-son-la-dem-lua-trai': 'culture',
  'hoa-ca-phe-thang-nam-mai-son': 'season',
};

const PAGE_SIZE = 4;

function StoryCard({ story, locale }: { story: JournalArticle; locale: Locale }) {
  return (
    <article>
      <a
        href={toAppUrl(`/kham-pha/${story.slug}`, locale)}
        data-cursor-label={locale === 'vi' ? 'ĐỌC' : 'READ'}
        className="group block space-y-4"
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-sand">
          <img
            src={story.photo}
            alt={story.photoAlt[locale]}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
          {story.category[locale]}
        </p>
        <h3 className="flex items-start justify-between gap-3 font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-bold leading-[1.24] tracking-[-0.02em] text-arabica transition-colors group-hover:text-brand-red">
          <span className="text-balance">{story.title[locale]}</span>
          <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
        </h3>
        <p className="max-w-[54ch] text-[14.5px] leading-[1.68] text-umber">
          {story.summary[locale]}
        </p>
      </a>
    </article>
  );
}

export function ExplorePage({ locale, bookingPrefill, onOpenBooking }: ExplorePageProps) {
  const [filter, setFilter] = useState<TopicFilter>('all');
  const [page, setPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const filtered =
    filter === 'all'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => ARTICLE_TOPIC[a.id] === filter);

  const hasFeatured = filter === 'all' && filtered.length >= 3;
  const featured = hasFeatured ? filtered[0] : null;
  const listPool = hasFeatured ? filtered.slice(1) : filtered;
  const totalPages = Math.max(1, Math.ceil(listPool.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const gridStories = listPool.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleFilterChange = (next: TopicFilter) => {
    setFilter(next);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === safePage) return;
    setPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageShell
      locale={locale}
      eyebrow={locale === 'vi' ? 'Khám phá' : 'Explore'}
      breadcrumbLabel={locale === 'vi' ? 'Khám phá' : 'Explore'}
      title={locale === 'vi' ? 'Khám phá Sơn La' : 'Explore Son La'}
      lead={
        locale === 'vi'
          ? 'Cẩm nang thời tiết theo mùa, câu chuyện đồi cà phê Phúc Sinh và những trải nghiệm bản địa đáng nhớ quanh Mountain Hill.'
          : 'Seasonal weather notes, Phuc Sinh coffee stories, and local experiences surrounding Mountain Hill.'
      }
      bookingPrefill={bookingPrefill}
      nextPage={{ href: '#/ve-chung-toi', label: { vi: 'Về Mountain Hill', en: 'About Mountain Hill' } }}
      onOpenBooking={onOpenBooking}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Clean Topic Filter Tabs sitting tightly under the page header */}
        <div
          ref={gridTopRef}
          role="tablist"
          aria-label={locale === 'vi' ? 'Lọc chủ đề bài viết' : 'Filter journal topics'}
          className="mb-8 flex scroll-mt-24 items-center gap-6 overflow-x-auto pb-1 sm:mb-10 sm:gap-8"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(tab.id)}
                className={`min-h-10 shrink-0 border-b-[2px] font-sans text-[12.5px] font-semibold tracking-[0.02em] transition-colors cursor-pointer ${
                  isActive
                    ? 'border-brand-red text-arabica'
                    : 'border-transparent text-umber hover:text-arabica'
                }`}
              >
                {tab.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Story (7/5 Magazine Split) when viewing All, Page 1 */}
        {featured && safePage === 1 && (
          <section className="mb-16 lg:mb-24">
            <a
              href={toAppUrl(`/kham-pha/${featured.slug}`, locale)}
              data-cursor-label={locale === 'vi' ? 'ĐỌC' : 'READ'}
              className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-sand lg:col-span-7">
                <img
                  src={featured.photo}
                  alt={featured.photoAlt[locale]}
                  width={1400}
                  height={875}
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="space-y-5 lg:col-span-5">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brand-red">
                  {locale === 'vi' ? 'Nổi bật' : 'Featured'} · {featured.category[locale]}
                </p>
                <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica transition-colors group-hover:text-brand-red">
                  {featured.title[locale]}
                </h2>
                <p className="max-w-[44ch] font-sans text-[15px] leading-[1.68] text-umber">
                  {featured.summary[locale]}
                </p>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 border-b border-arabica pb-0.5 font-sans text-[13px] font-semibold tracking-[0.01em] text-arabica transition-colors duration-200 group-hover:border-brand-red group-hover:text-brand-red">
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
          </section>
        )}

        {/* Balanced 2x2 Stories Grid (Zero orphan cards!) */}
        <section className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {gridStories.map((story) => (
            <StoryCard key={story.id} story={story} locale={locale} />
          ))}
        </section>

        {/* Minimal Editorial Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label={locale === 'vi' ? 'Phân trang bài viết' : 'Articles pagination'}
            className="mt-14 flex items-center justify-between gap-4 border-t border-arabica/10 pt-8 sm:mt-16"
          >
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex min-h-11 items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-arabica transition-colors hover:text-brand-red disabled:pointer-events-none disabled:opacity-30 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{locale === 'vi' ? 'Trước' : 'Previous'}</span>
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
                const isCurrent = num === safePage;
                return (
                  <button
                    key={num}
                    type="button"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => handlePageChange(num)}
                    className={`inline-flex h-11 min-w-10 items-center justify-center border-b-2 font-display text-[14px] font-semibold tabular-nums transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-brand-red text-arabica'
                        : 'border-transparent text-umber hover:text-arabica'
                    }`}
                  >
                    {String(num).padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex min-h-11 items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-arabica transition-colors hover:text-brand-red disabled:pointer-events-none disabled:opacity-30 cursor-pointer"
            >
              <span>{locale === 'vi' ? 'Sau' : 'Next'}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Four Seasons Planning Guide */}
        <section className="mt-20 space-y-10 lg:mt-28">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Chọn mùa lên đồi' : 'When to visit'}
            </h2>
            <UnchartedButton
              variant="link"
              onClick={() => onOpenBooking({ mode: 'room', roomTierId: 'mountain-double' })}
            >
              {locale === 'vi' ? 'Giữ phòng theo mùa' : 'Check seasonal dates'}
            </UnchartedButton>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONS_FOCUS.map((s) => (
              <div key={s.id} className="space-y-2">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-brand-red">
                  {s.months[locale]}
                </p>
                <h3 className="font-display text-2xl font-bold text-arabica">
                  {s.title[locale]}
                </h3>
                <p className="font-sans text-[12px] font-medium text-umber">
                  {s.weather[locale]}
                </p>
                <p className="pt-1 text-[13.5px] leading-[1.65] text-umber">
                  {s.headline[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
