import React from 'react';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import type { DemoStore } from '@/content/projects';
import { PhoneFrame } from '@/components/blocks/PhoneFrame';

export function WorkCard({ store, headingLevel = 'h3' }: { store: DemoStore; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const shot = store.shots[0];

  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-hairline bg-surface sm:flex-row">
      <div className="flex justify-center bg-paper px-10 pt-8 sm:w-[44%] sm:items-start sm:px-6 sm:py-6">
        <div className="w-[62%] max-w-[220px] sm:w-full sm:max-w-[200px]">
          <PhoneFrame src={shot.src} alt={shot.alt} sizes="(max-width: 640px) 55vw, 200px" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-hairline px-2.5 py-0.5 text-xs font-semibold uppercase tracking-label text-muted">
            Demo store
          </span>
          {store.hasIris && (
            <span className="rounded-full bg-petrol-tint px-2.5 py-0.5 text-xs font-semibold uppercase tracking-label text-petrol">
              Try the AI assistant
            </span>
          )}
        </div>

        <div>
          <Heading className="text-xl font-semibold tracking-heading">{store.name}</Heading>
          <p className="text-sm text-muted">{store.kind}</p>
        </div>

        <p className="text-base leading-relaxed text-muted">{store.oneLiner}</p>

        <ul className="space-y-2 text-[15px]">
          {store.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <Check className="mt-1 h-4 w-4 shrink-0 text-petrol" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {store.showLive && (
            <a
              href={store.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-btn border border-hairline px-4 text-[15px] font-semibold hover:border-charcoal/30"
            >
              {store.hasIris ? 'Try it live' : 'View live'}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">: {store.name} (opens in a new tab)</span>
            </a>
          )}
          <a
            href={`/work/${store.slug}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-btn px-2 text-[15px] font-semibold text-petrol hover:text-petrol-dark"
          >
            Case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">: {store.name}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
