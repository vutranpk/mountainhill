import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'light' | 'outline' | 'outlineDark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type AsButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsLinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = AsButtonProps | AsLinkProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-red text-alabaster hover:bg-brand-red-dark active:scale-[0.985] border border-transparent',
  secondary:
    'bg-arabica text-parchment hover:bg-arabica-deep active:scale-[0.985] border border-transparent',
  light:
    'bg-alabaster text-arabica hover:bg-sand active:scale-[0.985] border border-transparent',
  outline:
    'bg-transparent text-arabica border border-arabica/25 hover:border-arabica hover:bg-arabica/5 active:scale-[0.985]',
  outlineDark:
    'bg-transparent text-parchment border border-parchment/30 hover:border-parchment hover:bg-parchment/10 active:scale-[0.985]',
  ghost:
    'bg-transparent text-arabica hover:bg-arabica/6 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-xs tracking-[0.04em]',
  md: 'min-h-11 px-6 text-xs uppercase tracking-[0.1em]',
  lg: 'min-h-12 px-7 text-xs uppercase tracking-[0.12em]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-[scale,transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', children, className = '', ...rest } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const linkRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...linkRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
