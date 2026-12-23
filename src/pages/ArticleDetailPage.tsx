import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Link2 } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { BookingPrefill, Locale } from '../data/types';
import { SiteFooter } from '../components/layout/SiteFooter';
import { UnchartedButton } from '../components/ui/UnchartedButton';

interface ArticleDetailPageProps {
  slug: string;
  locale: Locale;
  bookingPrefill?: BookingPrefill;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

/**
 * Magazine-grade Editorial Article Detail page (`#/kham-pha/:slug`):
 * - 2px red GPU reading-progress bar pinned under the viewport top edge.
 * - Consistent `HOME / EXPLORE / {Title}` breadcrumb + Copy Link share control.
 * - Desktop 3/9 layout with sticky Table of Contents (`In this note`) + Pull Quote + shared SiteFooter.
 */
export function ArticleDetailPage({
  slug,
  locale,
  bookingPrefill,
  onOpenBooking,
}: ArticleDetailPageProps) {
  const articleRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  // GPU-only reading progress indicator (`transform: scaleX(...)`)
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = articleRef.current;
      const bar = progressBarRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.85);
      const passed = Math.max(0, -rect.top);
      const ratio = Math.min(1, passed / total);
      bar.style.transform = `scaleX(${ratio})`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently ignore if clipboard permission is unavailable
    }
  };

  return (
    <div className="min-h-screen bg-parchment text-arabica">
      {/* 2px GPU Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          className="h-full w-full bg-brand-red will-change-transform"
        />
      </div>

      <article
        ref={articleRef}
        className="mx-auto max-w-[1400px] px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10"
      >
        {/* Consistent Editorial Breadcrumb */}
        <nav
          aria-label={locale === 'vi' ? 'Đường dẫn trang' : 'Breadcrumb'}
          className="mb-8 flex flex-wrap items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber"
        >
          <a href="#/" className="transition-colors hover:text-arabica">
            {locale === 'vi' ? 'Trang chủ' : 'Home'}
          </a>
          <span aria-hidden="true" className="text-arabica/30">
            /
          </span>
          <a href="#/kham-pha" className="transition-colors hover:text-arabica">
            {locale === 'vi' ? 'Khám phá' : 'Explore'}
          </a>
          <span aria-hidden="true" className="text-arabica/30">
            /
          </span>
          <span aria-current="page" className="max-w-[26ch] truncate text-arabica">
            {article.title[locale]}
          </span>
        </nav>

        {/* Title & Editorial Metadata */}
        <header className="max-w-4xl space-y-5">
          <h1 className="max-w-[22ch] font-display text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold leading-[1.16] tracking-[-0.025em] text-arabica">
            {article.title[locale]}
          </h1>
          <p className="max-w-[58ch] font-sans text-[16px] leading-[1.68] text-umber">
            {article.summary[locale]}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="font-sans text-[12px] text-umber">
              <span className="font-medium text-arabica">
                {locale === 'vi' ? 'Ban biên tập Mountain Hill' : 'Mountain Hill Editorial'}
              </span>
              {' · '}
              {article.category[locale]}
              {' · '}
              {article.readTime[locale]}
            </p>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-9 items-center gap-1.5 font-sans text-[11.5px] font-medium text-umber transition-colors hover:text-arabica cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-brand-red" strokeWidth={2} aria-hidden="true" />
                  <span className="text-brand-red">
                    {locale === 'vi' ? 'Đã sao chép' : 'Link copied'}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Sao chép link' : 'Copy link'}</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Refined 0px Hero Photograph (capped height so headline & opening flow cleanly) */}
        <div className="mt-8 aspect-[16/10] max-h-[540px] w-full overflow-hidden rounded-none bg-sand sm:mt-10 lg:aspect-[21/9]">
          <img
            src={article.photo}
            alt={article.photoAlt[locale]}
            width={1600}
            height={900}
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* 3/9 Desktop Editorial Layout: Sticky Table of Contents + Reading Column */}
        <div className="mt-14 grid grid-cols-1 gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-16">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-4">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-umber">
                {locale === 'vi' ? 'Trong bài này' : 'In this note'}
              </p>
              <nav aria-label={locale === 'vi' ? 'Mục lục bài viết' : 'Article sections'}>
                <ul className="space-y-2.5">
                  {article.sections.map((section, idx) => (
                    <li key={idx}>
                      <a
                        href={`#sec-${idx}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(`sec-${idx}`)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="block font-sans text-[13px] leading-[1.45] text-umber transition-colors hover:text-arabica"
                      >
                        {section.heading[locale]}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div className="max-w-[66ch] space-y-12 lg:col-span-9">
            {article.sections.map((section, idx) => (
              <section key={idx} id={`sec-${idx}`} className="scroll-mt-28 space-y-4">
                <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.24] tracking-[-0.02em] text-arabica">
                  {section.heading[locale]}
                </h2>
                <div className="space-y-4 font-sans text-[15.5px] leading-[1.78] text-arabica/90">
                  {section.paragraphs[locale].map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {/* Editorial pull quote after the opening section for visual rhythm */}
                {idx === 0 && (
                  <blockquote className="my-8 border-l-2 border-brand-red pl-6 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.4] tracking-[-0.015em] text-arabica">
                    {article.summary[locale]}
                  </blockquote>
                )}
              </section>
            ))}

            {/* Topic Tags derived from article category */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {article.category[locale]
                .split('·')
                .map((tag) => tag.trim())
                .filter(Boolean)
                .map((tag) => (
                  <a
                    key={tag}
                    href="#/kham-pha"
                    className="inline-flex items-center rounded-md bg-sand px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-arabica transition-colors hover:bg-arabica hover:text-alabaster"
                  >
                    {tag}
                  </a>
                ))}
              <a
                href="#/kham-pha"
                className="inline-flex items-center rounded-md bg-sand px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-arabica transition-colors hover:bg-arabica hover:text-alabaster"
              >
                {locale === 'vi' ? 'Sơn La' : 'Son La'}
              </a>
            </div>

            {article.cta && (
              <div className="pt-4">
                {article.cta.href ? (
                  <UnchartedButton variant="dark" size="md" href={article.cta.href}>
                    {article.cta.label[locale]}
                  </UnchartedButton>
                ) : (
                  <UnchartedButton
                    variant="dark"
                    size="md"
                    onClick={() => onOpenBooking(article.cta?.prefill)}
                  >
                    {article.cta.label[locale]}
                  </UnchartedButton>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Stories */}
        <section className="mt-24 pt-4 sm:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Đọc tiếp' : 'More notes'}
            </h2>
            <UnchartedButton variant="link" href="#/kham-pha">
              {locale === 'vi' ? 'Tất cả bài viết' : 'All notes'}
            </UnchartedButton>
          </div>

          {/* Mobile: horizontal peek carousel matching Homepage #journal | Desktop: 3-col grid */}
          <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
            {related.map((item) => (
              <a
                key={item.id}
                href={`#/kham-pha/${item.slug}`}
                className="group block w-[72vw] shrink-0 snap-start space-y-3 sm:w-[46vw] md:w-auto"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-sand">
                  <img
                    src={item.photo}
                    alt={item.photoAlt[locale]}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-umber">
                  {item.category[locale]} · {item.readTime[locale]}
                </p>
                <h3 className="flex items-start justify-between gap-2 font-display text-[1.25rem] font-bold leading-[1.28] tracking-[-0.015em] text-arabica transition-colors group-hover:text-brand-red">
                  <span>{item.title[locale]}</span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </h3>
              </a>
            ))}
          </div>
        </section>
      </article>

      <SiteFooter locale={locale} prefill={bookingPrefill} />
    </div>
  );
}
