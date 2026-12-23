interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  lead?: string;
  tone?: 'light' | 'dark';
}

export function SectionHeader({
  eyebrow,
  heading,
  lead,
  tone = 'light',
}: SectionHeaderProps) {
  const eyebrowColor = tone === 'dark' ? 'text-crema' : 'text-umber';
  const headingColor = tone === 'dark' ? 'text-parchment' : 'text-arabica';
  const leadColor = tone === 'dark' ? 'text-crema' : 'text-umber';

  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <p className={`font-sans text-[11px] uppercase tracking-[0.16em] ${eyebrowColor}`}>{eyebrow}</p>
        <h2
          className={`mt-2.5 text-balance font-sans text-[clamp(1.85rem,4vw,3.4rem)] font-bold leading-[1.18] tracking-[-0.028em] ${headingColor}`}
        >
          {heading}
        </h2>
      </div>
      {lead && (
        <p className={`max-w-[38ch] text-sm leading-[1.6] ${leadColor} lg:pb-1 lg:text-right`}>
          {lead}
        </p>
      )}
    </div>
  );
}
