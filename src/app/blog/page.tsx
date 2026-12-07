import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllPosts } from '@/lib/mdx';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes on building websites, running a build-first studio, and what actually matters when you commission a website.',
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Header />

      <main className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-4 mb-14">
          <SectionLabel>NOTES FROM THE STUDIO</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-heading text-charcoal">
            Blog
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Honest notes on building websites and running a build-first studio.
          </p>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-2 py-8 focus-visible:outline-none"
            >
              <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-label font-medium">
                <span>{formatDate(post.date)}</span>
                <span>·</span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium tracking-heading text-charcoal group-hover:text-petrol transition-colors">
                {post.title}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                {post.excerpt}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-petrol-bright pt-1">
                <span>Read post</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
