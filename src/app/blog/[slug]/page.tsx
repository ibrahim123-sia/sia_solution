import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllPosts, getPostBySlug } from '@/lib/mdx';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { PetrolBlock } from '@/components/blocks/PetrolBlock';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Post not found' };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="min-h-screen pt-32 pb-20">
        <article className="max-w-[720px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-charcoal transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to blog</span>
          </Link>

          <div className="space-y-4 mb-10">
            <SectionLabel>{formatDate(post.date)} · {post.readingTime}</SectionLabel>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-heading text-charcoal leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="prose-blog text-base text-charcoal leading-[1.75] space-y-6 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-heading [&_h2]:pt-6 [&_h2]:text-charcoal [&_p]:text-muted [&_li]:text-muted [&_strong]:text-charcoal [&_strong]:font-medium [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
            <MDXRemote source={post.content} />
          </div>
        </article>

        <div className="max-w-[720px] mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <PetrolBlock className="rounded-card py-12">
            <div className="text-center space-y-5 max-w-2xl mx-auto">
              <SectionLabel light>START A PROJECT</SectionLabel>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-heading text-white">
                Tell us about your business. We&apos;ll build it before you pay.
              </h2>
              <Button
                href="/contact"
                size="lg"
                variant="outline-white"
                className="bg-white text-petrol hover:bg-white/90 font-medium"
              >
                Start a project
              </Button>
            </div>
          </PetrolBlock>
        </div>
      </main>

      <Footer />
    </>
  );
}
