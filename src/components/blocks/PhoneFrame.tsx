import React from 'react';

export interface PhoneFrameProps {
  /** Path to the 780px-wide WebP; a 400px sibling named `<name>-400.webp` must exist next to it. */
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

// Screenshots are captured at 390x844 (2x). A plain responsive <img> keeps this component
// server-only (no image JS on the client); width/height stop layout shift while loading.
export function PhoneFrame({ src, alt, priority = false, sizes = '(max-width: 640px) 55vw, 220px', className = '' }: PhoneFrameProps) {
  const small = src.replace(/\.webp$/, '-400.webp');

  return (
    <div
      className={`relative w-full rounded-[28px] border-[6px] border-charcoal bg-charcoal shadow-[0_20px_40px_-20px_rgba(36,31,27,0.45)] ${className}`}
    >
      <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[22px] bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={small}
          srcSet={`${small} 400w, ${src} 780w`}
          sizes={sizes}
          alt={alt}
          width={390}
          height={844}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}
