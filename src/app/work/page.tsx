import React from 'react';
import { demoStores } from '@/content/projects';
import { pageMetadata } from '@/lib/metadata';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { WorkCard } from '@/components/blocks/WorkCard';
import { MockupButton } from '@/components/blocks/MockupButton';

export const metadata = pageMetadata({
  title: 'Our Work: Demo Stores',
  description:
    'Working demo stores built by SIA Technologies: a clothing store with an AI assistant, plus jewellery, perfume and baby clothing stores. Open them on your phone.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <section className="container-page pb-20 pt-28 sm:pt-32">
      <div className="max-w-2xl space-y-3">
        <SectionLabel>Our work</SectionLabel>
        <h1 className="text-[34px] font-semibold leading-tight tracking-heading sm:text-5xl">Demo stores we built.</h1>
        <p className="lead">
          These are working demo stores we made to show what we build. Open them on your phone, add something to the
          bag, and try the AI assistant on Nowhere.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {demoStores.map((store) => (
          <WorkCard key={store.slug} store={store} headingLevel="h2" />
        ))}
      </div>

      <div className="mt-14 rounded-card border border-hairline bg-surface p-6 text-center sm:p-10">
        <h2 className="text-2xl font-semibold tracking-heading">Want one for your business?</h2>
        <p className="lead mx-auto mt-2 max-w-xl">Send us your Instagram page and we’ll make a free mockup of your homepage.</p>
        <MockupButton className="mt-6" />
      </div>
    </section>
  );
}
