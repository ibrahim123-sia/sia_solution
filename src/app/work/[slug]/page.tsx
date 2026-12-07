import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { SITE_URL } from '@/content/site';
import { demoStores, getDemoStore } from '@/content/projects';
import { pageMetadata } from '@/lib/metadata';
import { JsonLd } from '@/components/layout/JsonLd';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { PhoneFrame } from '@/components/blocks/PhoneFrame';
import { MockupButton } from '@/components/blocks/MockupButton';
import { IrisVideo } from '@/components/blocks/IrisVideo';
import { IrisTryLive } from '@/components/blocks/IrisTryLive';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return demoStores.map((store) => ({ slug: store.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const store = getDemoStore(slug);
  if (!store) return {};
  return pageMetadata({
    title: store.hasIris ? `${store.name}: Demo Store with an AI Sales Assistant` : `${store.name}: Demo ${store.kind}`,
    description: store.metaDescription,
    path: `/work/${store.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = demoStores.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  const store = demoStores[index];
  const next = demoStores[(index + 1) % demoStores.length];

  return (
    <>
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
            { '@type': 'ListItem', position: 3, name: store.name, item: `${SITE_URL}/work/${store.slug}` },
          ],
        }}
      />

      <article className="container-page pb-20 pt-28 sm:pt-32">
        <Link href="/work" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted hover:text-charcoal">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All demo stores
        </Link>

        <header className="mt-4 max-w-3xl space-y-4">
          <SectionLabel>Demo store · {store.kind}</SectionLabel>
          <h1 className="text-[34px] font-semibold leading-tight tracking-heading sm:text-5xl">{store.name}</h1>
          <p className="lead">{store.oneLiner}</p>
          {!store.hasIris && (
            <a
              href={store.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-btn border border-hairline bg-surface px-5 font-semibold hover:border-charcoal/30"
            >
              View live: {store.liveLabel}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </header>

        {store.hasIris && (
          <section aria-labelledby="iris-heading" className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div className="space-y-3">
              <IrisVideo />
              <p className="text-sm text-muted">Real recording of Iris on this store. Shortened, no sound.</p>
            </div>
            <div className="space-y-5">
              <h2 id="iris-heading" className="text-2xl font-semibold tracking-heading">
                Meet Iris, the AI sales assistant
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Customers type what they want. Iris finds it, checks the size and stock, and places a cash on delivery
                order when they confirm.
              </p>
              <IrisTryLive />
            </div>
          </section>
        )}

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <section aria-labelledby="about-heading" className="space-y-4">
            <h2 id="about-heading" className="text-2xl font-semibold tracking-heading">
              What it does
            </h2>
            {store.summary.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
            <h2 className="pt-4 text-2xl font-semibold tracking-heading">Key features</h2>
            <ul className="space-y-2 text-base">
              {store.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-petrol" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label={`${store.name} screenshots`} className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {store.shots.map((shot) => (
              <PhoneFrame key={shot.src} src={shot.src} alt={shot.alt} sizes="(max-width: 640px) 45vw, 200px" />
            ))}
          </section>
        </div>

        <p className="mt-12 border-t border-hairline pt-6 text-[15px] text-muted">{store.tech}</p>

        <div className="mt-12 rounded-card border border-hairline bg-surface p-6 text-center sm:p-10">
          <h2 className="text-2xl font-semibold tracking-heading">Want a store like {store.name}?</h2>
          <p className="lead mx-auto mt-2 max-w-xl">
            We’ll make a free mockup of your homepage. You pay only when your website is live.
          </p>
          <MockupButton className="mt-6" />
        </div>

        <nav aria-label="More demo stores" className="mt-10 flex justify-end">
          <Link
            href={`/work/${next.slug}`}
            className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-petrol hover:text-petrol-dark"
          >
            Next: {next.name}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </>
  );
}
