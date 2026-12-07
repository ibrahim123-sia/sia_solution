import React from 'react';
import Link from 'next/link';
import { Instagram, MessageCircle, Mail } from 'lucide-react';
import { siteConfig } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface pb-28 pt-12 lg:pb-12">
      <div className="container-page flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold tracking-heading">
            <span aria-hidden="true" className="h-3 w-3 rounded-[3px] bg-petrol" />
            SIA Technologies
          </Link>
          <p className="text-base text-muted">{siteConfig.location}</p>
          <p className="text-base text-muted">Founded by {siteConfig.founder}</p>
        </div>

        <ul className="flex flex-col gap-1 text-base">
          <li>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-charcoal hover:text-petrol"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
              Instagram {siteConfig.instagramHandle}
            </a>
          </li>
          <li>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-charcoal hover:text-petrol"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp {siteConfig.phone}
            </a>
          </li>
          {siteConfig.email && (
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-charcoal hover:text-petrol"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </li>
          )}
        </ul>

        <ul className="flex flex-col gap-1 text-base">
          <li>
            <Link href="/contact" className="inline-flex min-h-[44px] items-center text-charcoal hover:text-petrol">
              Contact
            </Link>
          </li>
          <li>
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center text-charcoal hover:text-petrol">
              Privacy policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="inline-flex min-h-[44px] items-center text-charcoal hover:text-petrol">
              Terms
            </Link>
          </li>
        </ul>
      </div>

      <div className="container-page mt-10 border-t border-hairline pt-6 text-sm text-muted">
        © {year} SIA Technologies
      </div>
    </footer>
  );
}
