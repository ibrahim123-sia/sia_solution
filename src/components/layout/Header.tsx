import React from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { MockupButton } from '@/components/blocks/MockupButton';
import { MobileMenu } from '@/components/layout/MobileMenu';

// Server component. Only the mobile menu toggle runs on the client; the icons and links
// are rendered here and passed in, so no icon code ships to the browser.
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-paper">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="/" className="flex min-h-[44px] items-center gap-2 text-lg font-semibold tracking-heading">
          <span aria-hidden="true" className="h-3 w-3 rounded-[3px] bg-petrol" />
          SIA Technologies
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navLinks.map((link) => (
            <a key={link.href} href={link.href} className="flex min-h-[44px] items-center text-[15px] text-charcoal/80 hover:text-charcoal">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MockupButton size="md" />
        </div>

        <MobileMenu
          openIcon={<Menu className="h-6 w-6" aria-hidden="true" />}
          closeIcon={<X className="h-6 w-6" aria-hidden="true" />}
        >
          <nav aria-label="Mobile" className="container-page flex flex-col py-4">
            {[...siteConfig.navLinks, { label: 'Contact', href: '/contact' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-[52px] items-center border-b border-hairline text-lg text-charcoal"
              >
                {link.label}
              </a>
            ))}
            <MockupButton size="lg" className="mt-6 w-full" />
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
