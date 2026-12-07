import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';
import { demoStores } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/work', '/contact', '/privacy', '/terms'].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.6,
  }));

  const caseStudies = demoStores.map((store) => ({
    url: `${SITE_URL}/work/${store.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...pages, ...caseStudies];
}
