interface SectionEyebrowProps {
  children: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Standardized editorial eyebrow micro-label across all sections & subpages:
 * - Inter 11px uppercase, tracking 0.18em, restrained hairline accent in brand red.
 */
export function SectionEyebrow({
  children,
  align = 'left',
  className = '',
}: SectionEyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-umber ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`.trim()}
    >
      <span aria-hidden="true" className="block h-[1px] w-5 shrink-0 bg-brand-red" />
      <span>{children}</span>
    </p>
  );
}
