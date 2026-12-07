'use client';

import React, { useEffect, useState } from 'react';

export function MobileMenu({
  openIcon,
  closeIcon,
  children,
}: {
  openIcon: React.ReactNode;
  closeIcon: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="-mr-2 flex h-11 w-11 items-center justify-center rounded-btn text-charcoal lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? closeIcon : openIcon}
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        // Closing on any link tap, including in-page anchors like /#pricing.
        onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-hairline bg-paper lg:hidden"
      >
        {children}
      </div>
    </>
  );
}
