import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for SIA Technologies engagements.',
};

export default function TermsPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-4 mb-10">
          <SectionLabel>LEGAL</SectionLabel>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-heading text-charcoal">
            Terms of Service
          </h1>
          <p className="text-xs text-muted">Last updated: September 2026</p>
        </div>

        <div className="bg-surface rounded-card border border-hairline p-8 sm:p-10 space-y-8 text-sm sm:text-base text-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">1. The build-first model</h2>
            <p>
              We design and build your complete website, store, or application before any payment
              is requested. You review the finished, functional project on a live staging link,
              test it yourself, and request adjustments before you are asked to pay. No advance or
              deposit is required to begin work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">2. Payment</h2>
            <p>
              Payment is due once the project is live, working, and you have confirmed you are
              satisfied with it. There is no fixed public pricing — the scope and cost of each
              project are agreed directly with you before the build begins, based on what you
              actually need.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">3. Code, domain, and content ownership</h2>
            <p>
              Upon payment, full ownership of the project&apos;s source code repository transfers
              to you. Domains and hosting accounts are registered in your name from the start
              wherever possible, or transferred to your control at handover. You are never locked
              into a proprietary platform we control.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">4. Support after launch</h2>
            <p>
              We provide six months of support after launch, covering bug fixes for anything we
              built and small content or copy changes. New features or a change in scope are
              treated as new work and quoted separately. After the six-month window, we remain
              available for ongoing maintenance on a billed basis.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">5. Client responsibilities</h2>
            <p>
              You are responsible for providing accurate content, imagery, and business details
              needed to complete the project, and for maintaining any third-party accounts
              (domain registrar, hosting, payment gateways) registered in your name after
              handover.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">6. Acceptable use</h2>
            <p>
              You agree not to use any system we build for unlawful purposes, and to comply with
              the terms of any third-party service it integrates with (payment gateways, hosting
              providers, messaging platforms).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">7. Changes to these terms</h2>
            <p>
              We may update these terms from time to time. Continued use of a project we built for
              you after an update constitutes acceptance of the revised terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-charcoal">8. Contact</h2>
            <p>
              Questions about these terms can be sent to{' '}
              <a
                href="mailto:hello@siatechnologies.net"
                className="text-petrol font-medium hover:underline"
              >
                hello@siatechnologies.net
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
