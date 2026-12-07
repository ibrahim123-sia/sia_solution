import React from 'react';
import { SITE_URL, siteConfig } from '@/content/site';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }) }}
    />
  );
}

// Homepage business schema. No ratings or reviews, by design.
export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#organization`,
        name: siteConfig.name,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        description:
          'Websites and online stores for Instagram businesses, with an AI sales assistant that answers customers and takes orders.',
        telephone: siteConfig.phone,
        ...(siteConfig.email ? { email: siteConfig.email } : {}),
        address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
        areaServed: ['PK', 'AE', 'SA', 'QA', 'GB', 'US'],
        founder: { '@type': 'Person', name: siteConfig.founder },
        sameAs: [siteConfig.instagramUrl],
        priceRange: '$149 – $1,500+',
      }}
    />
  );
}
