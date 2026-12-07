'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { MockupButton } from '@/components/blocks/MockupButton';

export function Header() {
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-paper/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-[44px] items-center gap-2 text-lg font-semibold tracking-heading" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="h-3 w-3 rounded-[3px] bg-petrol" />
          SIA Technologies
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="flex min-h-[44px] items-center text-[15px] text-charcoal/80 hover:text-charcoal">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MockupButton size="md" />
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-btn text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-64px)] overflow-y-auto border-t border-hairline bg-paper lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-4">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center border-b border-hairline text-lg text-charcoal"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex min-h-[52px] items-center border-b border-hairline text-lg text-charcoal"
            >
              Contact
            </Link>
            <MockupButton size="lg" className="mt-6 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}
