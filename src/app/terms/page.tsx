import React from 'react';
import { siteConfig } from '@/content/site';
import { supportIncluded } from '@/content/pricing';
import { pageMetadata } from '@/lib/metadata';
import { LegalPage } from '@/components/blocks/LegalPage';

export const metadata = pageMetadata({
  title: 'Terms',
  description: 'The simple terms for working with SIA Technologies: free mockup, no advance payment, you pay once your website is live.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      updated="December 2026"
      sections={[
        {
          heading: 'Free mockup',
          body: (
            <p>
              The mockup of your homepage is free. You are not obliged to go ahead after seeing it.
            </p>
          ),
        },
        {
          heading: 'Build first, pay later',
          body: (
            <p>
              We do not ask for an advance or deposit. We build your website and you test it. You pay once it is live on
              your domain and you are happy with it. If you don’t like it and we can’t fix it, you don’t pay.
            </p>
          ),
        },
        {
          heading: 'Prices',
          body: (
            <p>
              Prices on this website are starting prices in US dollars. We confirm the final price in writing once we
              understand what you need, before we build. Domain and hosting are billed at cost.
            </p>
          ),
        },
        {
          heading: 'Ownership',
          body: (
            <p>
              Once you pay, the website, its code and the domain are yours. The domain and hosting accounts are set up in
              your name.
            </p>
          ),
        },
        {
          heading: 'Support',
          body: (
            <>
              <p>
                Every website includes 6 months of free support after launch: {supportIncluded.included.join(', ').toLowerCase()}.
              </p>
              <p>{supportIncluded.notIncluded}</p>
            </>
          ),
        },
        {
          heading: 'AI sales assistant',
          body: (
            <p>
              The AI assistant uses an AI service billed to your own account. You pay that running cost directly; we do
              not charge a monthly fee for it. AI can make mistakes, so orders are only placed after the customer
              confirms.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              Questions about these terms? Message us on{' '}
              <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-petrol underline">
                WhatsApp ({siteConfig.phone})
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
