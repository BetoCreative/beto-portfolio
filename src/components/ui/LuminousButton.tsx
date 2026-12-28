import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'subtle';
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };
type LinkProps = BaseProps & { to: string };

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2.5 px-5 py-2.5 font-mono text-[11px] tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap';

const VARIANT_CLASSES: Record<'primary' | 'subtle', string> = {
  primary:
    'border border-white/45 bg-[#111111]/80 text-[#FFFFFF] hover:border-white hover:bg-white/[0.06] hover:shadow-[0_0_16px_rgba(255,255,255,0.35)]',
  subtle:
    'border border-white/[0.14] bg-transparent text-[#F5F5F5] hover:border-white/55 hover:text-white hover:shadow-[0_0_12px_rgba(255,255,255,0.22)]',
};

export function LuminousButton(props: ButtonProps | LinkProps) {
  const { children, variant = 'primary', className = '' } = props;
  const combined = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={combined}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, ...rest } = props as ButtonProps;
  return (
    <button type="button" className={combined} {...rest}>
      {children}
    </button>
  );
}
