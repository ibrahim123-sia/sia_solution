import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink, Quote } from 'lucide-react';
import { clientProjects } from '@/content/projects';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/layout/JsonLd';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TechChip } from '@/components/ui/TechChip';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Work · Case Studies',
  description:
    'Real client projects built by SIA Technologies — online stores and a landing page, shipped before any advance was paid.',
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        type="WebSite"
        data={{
          name: 'Work & Case Studies · SIA Technologies',
          description:
            'Explore live client projects built by SIA Technologies, shipped before any advance was paid.',
        }}
      />

      <Header />

      <main className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header Hero */}
        <div className="space-y-4 max-w-3xl mb-12">
          <SectionLabel>OUR PORTFOLIO & CASE STUDIES</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-heading text-charcoal">
            Shipped work. <span className="text-petrol">Real proof.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Every project below was built completely before the client paid any advance. Review the live sites, tech architectures, and case studies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientProjects.map((project) => (
            <div
              key={project.id}
              className="bg-surface rounded-card border border-hairline overflow-hidden flex flex-col justify-between hover:border-muted/50 hover:shadow-md transition-all duration-200 group"
            >
              <div>
                <div className="relative aspect-[16/10] bg-paper overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="bg-petrol text-white px-4 py-2 flex items-center justify-between text-xs uppercase tracking-label font-medium">
                  <span>{project.brandName}</span>
                  <span className="flex items-center gap-1.5 text-white/90">
                    <span className="w-2 h-2 rounded-full bg-live animate-pulse" />
                    Live
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-label font-medium text-petrol-bright">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-medium tracking-heading text-charcoal mt-0.5">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-muted leading-relaxed">
                    {project.oneLiner}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <TechChip key={tech}>{tech}</TechChip>
                    ))}
                  </div>

                  {project.testimonial && (
                    <div className="pt-3 border-t border-hairline/60 flex items-start gap-2">
                      <Quote className="w-3.5 h-3.5 text-petrol shrink-0 mt-0.5" />
                      <p className="text-xs italic text-charcoal leading-snug">
                        &ldquo;{project.testimonial.quote}&rdquo; —{' '}
                        <span className="font-medium text-muted">
                          {project.testimonial.author}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-paper/50 border-t border-hairline flex items-center justify-between">
                <Button
                  href={project.liveUrl}
                  external
                  variant="secondary"
                  size="sm"
                  className="gap-1.5"
                >
                  <span>Live site</span>
                  <ExternalLink className="w-3 h-3 text-muted" />
                </Button>

                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-petrol-bright hover:text-petrol-hover transition-colors"
                >
                  <span>Read case study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm text-muted mb-4">
            Also building AI assistants and multi-agent systems in-house.
          </p>
          <Button href="/labs" variant="secondary" size="md" className="gap-2 text-xs">
            <span>See in-house R&D in Labs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </main>

      <Footer />
    </>
  );
}
