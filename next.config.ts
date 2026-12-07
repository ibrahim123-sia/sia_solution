import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Inline the (small) Tailwind CSS so first paint isn't blocked by a stylesheet request on mobile.
    inlineCss: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // Old routes from earlier versions of the site, so links already shared keep working.
    return [
      { source: '/services', destination: '/#services', permanent: true },
      { source: '/services/ai-assistants', destination: '/#ai-assistant', permanent: true },
      { source: '/services/:slug', destination: '/#services', permanent: true },
      { source: '/pricing', destination: '/#pricing', permanent: true },
      { source: '/about', destination: '/', permanent: true },
      { source: '/labs', destination: '/', permanent: true },
      { source: '/blog', destination: '/', permanent: true },
      { source: '/blog/:slug', destination: '/', permanent: true },
      { source: '/work/hoors', destination: '/work/hoor', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
      {
        source: '/iris/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      },
    ];
  },
};

export default nextConfig;
