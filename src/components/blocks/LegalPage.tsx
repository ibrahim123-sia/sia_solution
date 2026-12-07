import React from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: React.ReactNode }[];
}) {
  return (
    <article className="container-page max-w-3xl pb-20 pt-28 sm:pt-32">
      <SectionLabel>Legal</SectionLabel>
      <h1 className="mt-3 text-[34px] font-semibold leading-tight tracking-heading sm:text-5xl">{title}</h1>
      <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>
      <div className="mt-10 space-y-8">
        {sections.map((section, i) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="text-xl font-semibold">
              {i + 1}. {section.heading}
            </h2>
            <div className="space-y-3 text-base leading-relaxed text-muted">{section.body}</div>
          </section>
        ))}
      </div>
    </article>
  );
}
