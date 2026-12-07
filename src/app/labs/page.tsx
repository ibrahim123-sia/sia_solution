import React from 'react';
import type { Metadata } from 'next';
import { ExternalLink, Code2 } from 'lucide-react';
import { rdProjects } from '@/content/rd-projects';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/layout/JsonLd';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TechChip } from '@/components/ui/TechChip';
import { PetrolBlock } from '@/components/blocks/PetrolBlock';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Labs · In-House AI & R&D',
  description:
    'Internal research and development from SIA Technologies — RAG platforms, multi-agent systems, and machine learning prototypes built to learn, not to invoice.',
};

export default function LabsPage() {
  return (
    <>
      <JsonLd
        type="WebSite"
        data={{
          name: 'Labs · SIA Technologies',
          description:
            'Internal research and development projects built by SIA Technologies in RAG, multi-agent systems, and machine learning.',
        }}
      />

      <Header />

      <main className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="space-y-4 max-w-3xl mb-14">
          <SectionLabel>IN-HOUSE RESEARCH & DEVELOPMENT</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-heading text-charcoal">
            What we build <span className="text-petrol">to learn</span>.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            These are internal research projects, not client deliverables — experimental
            architectures in Retrieval-Augmented Generation, multi-agent orchestration, and
            machine learning that we build because we want to understand them deeply, not
            because a client asked for them. This is the evidence behind our AI services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rdProjects.map((item) => (
            <div
              key={item.id}
              className="bg-surface rounded-card border border-hairline p-6 flex flex-col justify-between hover:border-muted/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-label font-medium text-muted">
                    {item.category}
                  </span>
                  <Code2 className="w-4 h-4 text-petrol" />
                </div>

                <h2 className="text-lg font-medium tracking-heading text-charcoal">
                  {item.title}
                </h2>

                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.technologies.map((tech) => (
                    <TechChip key={tech}>{tech}</TechChip>
                  ))}
                </div>

                {item.details && (
                  <div className="pt-3 border-t border-hairline/60 space-y-2">
                    <span className="text-[11px] uppercase tracking-label font-medium text-charcoal/70 block">
                      Key features
                    </span>
                    <ul className="space-y-1.5 text-xs text-muted">
                      {item.details.keyFeatures.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-petrol shrink-0 mt-1.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-5 mt-4 border-t border-hairline/60 flex items-center justify-between">
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal hover:text-petrol transition-colors"
                >
                  <span>Source code</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted" />
                </a>

                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-petrol hover:underline"
                  >
                    Live demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <PetrolBlock>
            <div className="text-center space-y-6 max-w-3xl mx-auto">
              <SectionLabel light>WANT SOMETHING LIKE THIS BUILT FOR YOU?</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-heading text-white">
                Turn a Labs prototype into your product.
              </h2>
              <p className="text-base text-white/85">
                Every AI assistant we ship for clients is built on the same research shown here.
                Tell us what you need automated, and we will build it first.
              </p>
              <div className="pt-2">
                <Button
                  href="/contact?service=ai-assistants"
                  size="lg"
                  variant="outline-white"
                  className="bg-white text-petrol hover:bg-white/90 font-medium"
                >
                  Start a project
                </Button>
              </div>
            </div>
          </PetrolBlock>
        </div>
      </main>

      <Footer />
    </>
  );
}
