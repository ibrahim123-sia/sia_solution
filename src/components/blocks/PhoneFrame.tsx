import React from 'react';
import Image from 'next/image';

export interface PhoneFrameProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

// Screenshots are captured at 390x844 (2x), so the screen keeps that aspect ratio
// and nothing is cropped or shifted while loading.
export function PhoneFrame({ src, alt, priority = false, sizes = '(max-width: 640px) 60vw, 280px', className = '' }: PhoneFrameProps) {
  return (
    <div
      className={`relative w-full rounded-[28px] border-[6px] border-charcoal bg-charcoal shadow-[0_20px_40px_-20px_rgba(36,31,27,0.45)] ${className}`}
    >
      <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[22px] bg-paper">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
