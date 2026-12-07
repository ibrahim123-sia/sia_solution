import React from 'react';
import { MockupButton } from '@/components/blocks/MockupButton';

// Sticky "Get a free mockup" bar on phones and small tablets.
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-paper/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
      <MockupButton size="lg" className="w-full" />
    </div>
  );
}
