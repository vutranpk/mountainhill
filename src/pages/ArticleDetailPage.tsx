import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Link2, Mail, Share2 } from 'lucide-react';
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
}: ArticleDetailPageProps) {
  const articleRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  useEffect(() => {
    if (!shareOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!shareMenuRef.current?.contains(e.target as Node)) {
        setShareOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShareOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [shareOpen]);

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
      window.setTimeout(() => {
        setCopied(false);
        setShareOpen(false);
      }, 1600);
    } catch {
      // Silently ignore if clipboard permission is unavailable
    }
  };

  const handleShareClick = async () => {
    const shareUrl = window.location.href;
    const shareTitle = article.title[locale];
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarsePointer && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: shareTitle, text: article.summary[locale], url: shareUrl });
        return;
      } catch {
        // User cancelled or native share unavailable; fall back to popover
      }
    }
    setShareOpen((prev) => !prev);
  };

  const encodedUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
  const encodedTitle = encodeURIComponent(article.title[locale]);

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

          <div className="flex flex-wrap items-center justify-end gap-4 pt-1">
            <div ref={shareMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={shareOpen}
                aria-haspopup="menu"
                onClick={handleShareClick}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-arabica/14 px-3.5 font-sans text-[12px] font-medium text-arabica transition-colors hover:border-arabica hover:bg-arabica hover:text-alabaster cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                <span>{locale === 'vi' ? 'Chia sẻ' : 'Share'}</span>
              </button>

              {shareOpen && (
                <div
                  role="menu"
                  aria-label={locale === 'vi' ? 'Tùy chọn chia sẻ' : 'Share options'}
                  className="absolute right-0 top-[calc(100%+8px)] z-30 w-52 rounded-xl border border-arabica/10 bg-alabaster p-1.5 shadow-[0_14px_36px_rgba(7,14,26,0.14)]"
                >
                  <a
                    role="menuitem"
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setShareOpen(false)}
                    className="flex min-h-10 items-center justify-between rounded-lg px-3 font-sans text-[13px] font-medium text-arabica transition-colors hover:bg-sand"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-umber" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                  <a
                    role="menuitem"
                    href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setShareOpen(false)}
                    className="flex min-h-10 items-center justify-between rounded-lg px-3 font-sans text-[13px] font-medium text-arabica transition-colors hover:bg-sand"
                  >
                    <span>X (Twitter)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-umber" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                  <a
                    role="menuitem"
                    href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
                    onClick={() => setShareOpen(false)}
                    className="flex min-h-10 items-center justify-between rounded-lg px-3 font-sans text-[13px] font-medium text-arabica transition-colors hover:bg-sand"
                  >
                    <span>Email</span>
                    <Mail className="h-3.5 w-3.5 text-umber" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                  <div aria-hidden="true" className="my-1 border-t border-arabica/8" />
                  <button
                    role="menuitem"
                    type="button"
                    onClick={handleCopyLink}
                    className="flex min-h-10 w-full items-center justify-between rounded-lg px-3 font-sans text-[13px] font-medium text-arabica transition-colors hover:bg-sand cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <span className="text-brand-red">
                          {locale === 'vi' ? 'Đã sao chép link' : 'Link copied'}
                        </span>
                        <Check className="h-3.5 w-3.5 text-brand-red" strokeWidth={2} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>{locale === 'vi' ? 'Sao chép liên kết' : 'Copy link'}</span>
                        <Link2 className="h-3.5 w-3.5 text-umber" strokeWidth={1.6} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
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

            {/* Plain editorial hashtags (`#text, #text, ...`) + article meta underneath */}
            <div className="space-y-2.5 border-t border-arabica/10 pt-6">
              <p className="font-sans text-[13.5px] leading-[1.6] text-umber">
                {[
                  ...article.category[locale]
                    .split('·')
                    .map((tag) => tag.trim())
                    .filter(Boolean),
                  locale === 'vi' ? 'Sơn La' : 'Son La',
                ].map((tag, idx, arr) => (
                  <span key={tag}>
                    <a
                      href="#/kham-pha"
                      className="transition-colors hover:text-brand-red"
                    >
                      #{tag}
                    </a>
                    {idx < arr.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>

              <p className="font-sans text-[12px] text-umber">
                <span className="font-medium text-arabica">
                  {locale === 'vi' ? 'Ban biên tập Mountain Hill' : 'Mountain Hill Editorial'}
                </span>
                {' · '}
                {article.category[locale]}
              </p>
            </div>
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
                  {item.category[locale]}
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
