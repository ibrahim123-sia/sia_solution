import React from 'react';
import { Instagram } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { MockupButton } from '@/components/blocks/MockupButton';
import { ContactForm } from '@/components/blocks/ContactForm';

export const metadata = pageMetadata({
  title: 'Get a Free Website Mockup',
  description:
    'Message SIA Technologies on WhatsApp or send a short form to get a free mockup of your website. No advance payment; you pay once it’s live.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section className="container-page pb-20 pt-28 sm:pt-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="space-y-5">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="text-[34px] font-semibold leading-tight tracking-heading sm:text-5xl">Get a free mockup.</h1>
          <p className="lead">
            The quickest way is WhatsApp. Send us your Instagram page and tell us what you sell. {siteConfig.replyTime}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <MockupButton label="Message us on WhatsApp" />
            <Button href={siteConfig.instagramDm} external variant="secondary" size="lg">
              <Instagram className="h-5 w-5" aria-hidden="true" />
              Instagram DM
            </Button>
          </div>
          {siteConfig.email && (
            <p className="text-base text-muted">
              Or email{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-petrol underline">
                {siteConfig.email}
              </a>
            </p>
          )}
        </div>

        <div className="rounded-card border border-hairline bg-surface p-5 sm:p-8">
          <h2 className="text-xl font-semibold tracking-heading">Prefer a form?</h2>
          <p className="mb-6 mt-1 text-base text-muted">Four quick questions. We’ll reply on WhatsApp.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
