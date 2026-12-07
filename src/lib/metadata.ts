import type { Metadata } from 'next';
import { siteConfig } from '@/content/site';

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of applying the "| SIA Technologies" template. */
  absoluteTitle?: boolean;
}

// Every page sets its own canonical and og:url, both resolved against SITE_URL via metadataBase.
export function pageMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      // Default share image; segments with their own opengraph-image file override it.
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}
