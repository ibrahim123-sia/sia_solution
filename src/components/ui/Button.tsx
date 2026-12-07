import React from 'react';
import { cn } from '@/lib/cn';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'outline-light';
  size?: 'md' | 'lg';
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:opacity-60';

const sizes = {
  md: 'min-h-[44px] px-5 text-[15px]',
  lg: 'min-h-[52px] px-6 text-base',
};

const variants = {
  primary: 'bg-petrol text-white hover:bg-petrol-dark',
  secondary: 'border border-hairline bg-surface text-charcoal hover:border-charcoal/30',
  light: 'bg-white text-petrol-dark hover:bg-white/90',
  'outline-light': 'border border-white/50 text-white hover:bg-white/10',
};

// Links are plain <a> tags: the site is a handful of static pages, so skipping next/link
// keeps router and prefetch JavaScript off the main thread on slow phones.
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  onClick,
  className,
  type = 'button',
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
