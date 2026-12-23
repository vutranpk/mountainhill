interface BrandWordmarkProps {
  variant?: 'onLight' | 'onDark';
  compact?: boolean;
}

export function BrandWordmark({ variant = 'onLight', compact = false }: BrandWordmarkProps) {
  const titleColor = variant === 'onDark' ? 'text-parchment' : 'text-arabica';
  const subColor = variant === 'onDark' ? 'text-crema' : 'text-umber';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Official two-tone brand color signature bar (#D92233 + #00A3D7) */}
      <span className="flex flex-col gap-[3px]" aria-hidden="true">
        <span className="block h-[10px] w-[3px] rounded-none bg-brand-red" />
        <span className="block h-[6px] w-[3px] rounded-none bg-brand-cyan" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-sans text-sm font-bold uppercase tracking-[0.06em] ${titleColor}`}>
          Mountain Hill
        </span>
        {!compact && (
          <span className={`mt-0.5 font-sans text-[10px] uppercase tracking-[0.14em] ${subColor}`}>
            Hotel · By Phúc Sinh
          </span>
        )}
      </span>
    </span>
  );
}
