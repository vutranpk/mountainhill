interface BrandLogoProps {
  /** Use compact size in footer lockups if needed. */
  size?: 'default' | 'footer';
  className?: string;
}

/**
 * Single shared Mountain Hill wordmark + official Phuc Sinh vertical bar mark (`||`).
 * Ensures Header, Menu Overlay, and Footer stay 100% visually identical.
 */
export function BrandLogo({ size = 'default', className = '' }: BrandLogoProps) {
  const textClass =
    size === 'footer'
      ? 'font-display text-[17px] font-bold uppercase tracking-[0.09em]'
      : 'font-display text-[15px] font-bold uppercase tracking-[0.09em] sm:text-[16px]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <span className="flex items-end gap-[2.5px]" aria-hidden="true">
        <span className="block h-[14px] w-[2.5px] rounded-none bg-brand-red" />
        <span className="block h-[9px] w-[2.5px] rounded-none bg-brand-cyan" />
      </span>
      <span className={textClass}>Mountain Hill</span>
    </span>
  );
}
