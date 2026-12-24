import type { Locale } from '../../data/types';

export type ArticleBlock =
  | { type: 'lead'; text: Record<Locale, string> }
  | { type: 'p'; text: Record<Locale, string> }
  | { type: 'h3'; text: Record<Locale, string> }
  | { type: 'h4'; text: Record<Locale, string> }
  | { type: 'quote'; text: Record<Locale, string>; author?: Record<Locale, string> }
  | { type: 'callout'; label: Record<Locale, string>; text: Record<Locale, string> }
  | { type: 'ul'; items: Record<Locale, string[]> }
  | { type: 'ol'; items: Record<Locale, string[]> }
  | {
      type: 'image';
      src: string;
      alt: Record<Locale, string>;
      caption?: Record<Locale, string>;
    }
  | {
      type: 'imageWide';
      src: string;
      alt: Record<Locale, string>;
      caption?: Record<Locale, string>;
    }
  | {
      type: 'imageGrid';
      images: Array<{
        src: string;
        alt: Record<Locale, string>;
        caption?: Record<Locale, string>;
      }>;
    }
  | {
      type: 'facts';
      rows: Array<{ label: Record<Locale, string>; value: Record<Locale, string> }>;
    }
  | { type: 'divider' };

/**
 * Tiny safe inline formatter for `**bold**`, `*italic*`, `` `code` ``, and `[label](href)`
 * without using `dangerouslySetInnerHTML`.
 */
function renderInline(text: string) {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-arabica">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-arabica/90">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-sand px-1.5 py-0.5 font-mono text-[13px] text-arabica"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          className="font-medium text-arabica underline decoration-arabica/35 underline-offset-4 transition-colors hover:text-brand-red hover:decoration-brand-red"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

export function ArticleRichBlocks({ blocks, locale }: { blocks: ArticleBlock[]; locale: Locale }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'lead':
            return (
              <p
                key={idx}
                className="font-sans text-[17.5px] font-normal leading-[1.68] text-arabica sm:text-[18.5px]"
              >
                {renderInline(block.text[locale])}
              </p>
            );

          case 'p':
            return (
              <p
                key={idx}
                className="font-sans text-[15.5px] leading-[1.78] text-arabica/90"
              >
                {renderInline(block.text[locale])}
              </p>
            );

          case 'h3':
            return (
              <h3
                key={idx}
                className="pt-4 font-display text-[clamp(1.25rem,1.9vw,1.5rem)] font-bold leading-[1.3] tracking-[-0.015em] text-arabica"
              >
                {block.text[locale]}
              </h3>
            );

          case 'h4':
            return (
              <h4
                key={idx}
                className="pt-2 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-red"
              >
                {block.text[locale]}
              </h4>
            );

          case 'quote':
            return (
              <blockquote
                key={idx}
                className="my-8 border-l-2 border-brand-red pl-6"
              >
                <p className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.4] tracking-[-0.015em] text-arabica">
                  “{block.text[locale]}”
                </p>
                {block.author && (
                  <footer className="mt-2.5 font-sans text-[12.5px] font-medium text-umber">
                    {block.author[locale]}
                  </footer>
                )}
              </blockquote>
            );

          case 'callout':
            return (
              <aside
                key={idx}
                className="my-6 rounded-none border-l-2 border-arabica bg-sand px-5 py-4 sm:px-6 sm:py-5"
              >
                <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-red">
                  {block.label[locale]}
                </p>
                <p className="mt-1.5 font-sans text-[14.5px] leading-[1.68] text-arabica/90">
                  {renderInline(block.text[locale])}
                </p>
              </aside>
            );

          case 'ul':
            return (
              <ul key={idx} className="space-y-2.5 pl-1 font-sans text-[15.5px] leading-[1.7] text-arabica/90">
                {block.items[locale].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                    />
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol key={idx} className="space-y-3 pl-0 font-sans text-[15.5px] leading-[1.7] text-arabica/90">
                {block.items[locale].map((item, i) => (
                  <li key={i} className="flex items-baseline gap-3.5">
                    <span className="font-mono text-[11.5px] font-semibold tabular-nums text-brand-red">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            );

          case 'image':
            return (
              <figure key={idx} className="my-8 space-y-2.5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-sand">
                  <img
                    src={block.src}
                    alt={block.alt[locale]}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                {block.caption && (
                  <figcaption className="font-sans text-[12.5px] leading-[1.55] text-umber">
                    {block.caption[locale]}
                  </figcaption>
                )}
              </figure>
            );

          case 'imageWide':
            return (
              <figure key={idx} className="my-10 space-y-2.5 lg:-mx-12">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-none bg-sand sm:aspect-[21/9]">
                  <img
                    src={block.src}
                    alt={block.alt[locale]}
                    width={1600}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                {block.caption && (
                  <figcaption className="font-sans text-[12.5px] leading-[1.55] text-umber">
                    {block.caption[locale]}
                  </figcaption>
                )}
              </figure>
            );

          case 'imageGrid':
            return (
              <div key={idx} className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {block.images.map((img, i) => (
                  <figure key={i} className="space-y-2">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-none bg-sand">
                      <img
                        src={img.src}
                        alt={img.alt[locale]}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="font-sans text-[12px] leading-[1.5] text-umber">
                        {img.caption[locale]}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            );

          case 'facts':
            return (
              <dl key={idx} className="my-6 divide-y divide-arabica/10 border-t border-arabica/10">
                {block.rows.map((row, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber sm:col-span-4">
                      {row.label[locale]}
                    </dt>
                    <dd className="font-sans text-[14.5px] font-medium text-arabica sm:col-span-8">
                      {row.value[locale]}
                    </dd>
                  </div>
                ))}
              </dl>
            );

          case 'divider':
            return <hr key={idx} className="my-8 border-t border-arabica/10" />;

          default:
            return null;
        }
      })}
    </div>
  );
}
