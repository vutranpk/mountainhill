import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { toAppUrl } from '../../hooks/useRoute';

type Variant =
  | 'primary'
  | 'white'
  | 'dark'
  | 'secondary'
  | 'glass'
  | 'light'
  | 'link'
  | 'linkDark';

type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonMode = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkMode = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const OUTER_SIZE: Record<Size, string> = {
  sm: 'h-9 p-1 pl-3.5 text-[12px] gap-2.5',
  md: 'h-11 p-1.5 pl-4.5 text-[12.5px] gap-3',
  lg: 'h-12 p-1.5 pl-5 text-[13px] gap-3.5',
};

const INSET_SIZE: Record<Size, string> = {
  sm: 'h-7 w-7 rounded-[8px]',
  md: 'h-8 w-8 rounded-[6px]',
  lg: 'h-9 w-9 rounded-[6px]',
};

/**
 * Locked 3-Tier Button Hierarchy:
 * - Tier 1 (Primary — Accent Red `#D92233`): RESERVED strictly for the highest-value conversion CTAs
 *   (`FooterBookingForm` submit, `RoomDetailDialog` Reserve, `ExperiencesPage` Book 3D2N tour).
 * - Tier 2 (Secondary — Surface-adaptive White `#FFFFFF` / Deep Navy `#0B1526`):
 *   `white` on dark surfaces, `dark` on light surfaces (Header, Hero, StayPage, ArticleDetail, Menu).
 * - Tier 3 (Tertiary — Text Link `Contact desk ↗`): Unboxed label + `↗` + crisp 1px `border-b`.
 */
const OUTER_VARIANT: Record<Exclude<Variant, 'link' | 'linkDark'>, string> = {
  primary:
    'bg-brand-red text-alabaster hover:bg-brand-red-dark hover:text-alabaster',
  white:
    'bg-alabaster text-arabica hover:bg-brand-red hover:text-alabaster',
  dark:
    'bg-arabica text-alabaster hover:bg-brand-red hover:text-alabaster',
  secondary:
    'border border-arabica/22 bg-transparent text-arabica hover:border-arabica hover:bg-arabica hover:text-alabaster',
  light:
    'border border-arabica/18 bg-arabica/[0.04] text-arabica hover:border-arabica hover:bg-arabica hover:text-alabaster',
  glass:
    'border border-alabaster/30 bg-arabica-deep/20 text-alabaster backdrop-blur-md hover:border-alabaster hover:bg-alabaster hover:text-arabica',
};

const INSET_VARIANT: Record<Exclude<Variant, 'link' | 'linkDark'>, string> = {
  primary:
    'bg-alabaster text-brand-red group-hover:bg-alabaster group-hover:text-brand-red-dark',
  white:
    'bg-arabica text-alabaster group-hover:bg-alabaster group-hover:text-brand-red',
  dark:
    'bg-parchment text-arabica group-hover:bg-alabaster group-hover:text-brand-red',
  secondary:
    'bg-arabica/[0.07] text-arabica group-hover:bg-alabaster group-hover:text-arabica',
  light:
    'bg-arabica/10 text-arabica group-hover:bg-alabaster group-hover:text-arabica',
  glass:
    'bg-alabaster/18 text-alabaster group-hover:bg-alabica group-hover:text-alabaster',
};

export function UnchartedButton(props: ButtonMode | LinkMode) {
  const { variant = 'dark', size = 'md', children, className = '', ...rest } = props;

  // Tier 3: Unboxed editorial text link — exact `Contact desk ↗` standard (crisp 1px border-b on all DPI scales)
  if (variant === 'link' || variant === 'linkDark') {
    const toneClass =
      variant === 'linkDark'
        ? 'border-alabaster text-alabaster hover:border-crema hover:text-crema'
        : 'border-arabica text-arabica hover:border-brand-red hover:text-brand-red';

    const linkClasses =
      `group relative inline-flex min-h-8 items-center gap-1.5 border-b pb-0.5 font-sans text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer before:absolute before:-inset-y-2 before:inset-x-0 ${toneClass} ${className}`.trim();

    const linkInner = (
      <>
        <span>{children}</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      </>
    );

    if ('href' in props && props.href !== undefined) {
      const { href, ...linkRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
      const resolvedHref = href && href.startsWith('#/') ? toAppUrl(href) : href;
      return (
        <a href={resolvedHref} className={linkClasses} {...linkRest}>
          {linkInner}
        </a>
      );
    }

    const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button type={buttonRest.type ?? 'button'} className={linkClasses} {...buttonRest}>
        {linkInner}
      </button>
    );
  }

  const classes = `group inline-flex items-center justify-between rounded-xl font-semibold tracking-[0.005em] whitespace-nowrap transition-[transform,background-color,border-color,color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer ${OUTER_SIZE[size]} ${OUTER_VARIANT[variant]} ${className}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${INSET_SIZE[size]} ${INSET_VARIANT[variant]}`}
      >
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 motion-reduce:transition-none"
          strokeWidth={1.85}
        />
      </span>
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    const resolvedHref = href && href.startsWith('#/') ? toAppUrl(href) : href;
    return (
      <a href={resolvedHref} className={classes} {...linkRest}>
        {inner}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {inner}
    </button>
  );
}
