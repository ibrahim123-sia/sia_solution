import React from 'react';

export function SectionLabel({
  children,
  light = false,
  className = '',
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-label ${light ? 'text-white/85' : 'text-petrol'} ${className}`}
    >
      {children}
    </p>
  );
}
