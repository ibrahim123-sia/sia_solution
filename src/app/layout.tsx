import type { Metadata, Viewport } from 'next';
import { Jost, Inter } from 'next/font/google';
import './globals.css';

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-jost',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-inter',
});

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://siatechnologies.net'),
  title: {
    default: 'SIA Technologies — We build your website first. You pay once it’s live.',
    template: '%s · SIA Technologies',
  },
  description:
    'Founder-led web, mobile app and AI studio in Karachi, working worldwide. We build your complete website or store first — you only pay once it is live and working.',
  keywords: [
    'website developer Karachi',
    'ecommerce website Pakistan',
    'custom website for small business',
    'AI chatbot developer',
    'Shopify alternative custom store',
    'SIA Technologies',
    'web development studio Pakistan',
  ],
  authors: [{ name: 'Syed Ibrahim Ali', url: 'https://siatechnologies.net' }],
  creator: 'Syed Ibrahim Ali',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://siatechnologies.net',
    siteName: 'SIA Technologies',
    title: 'SIA Technologies — We build your website first. You pay once it’s live.',
    description:
      'We build your complete website first; you use it; you pay only once it’s live and you’re happy. No advance, no deposit.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIA Technologies — We build your website first. You pay once it’s live.',
    description:
      'We build your complete website first; you use it; you pay only once it’s live and you’re happy. No advance, no deposit.',
    creator: '@siatechpk',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jost.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-paper text-charcoal antialiased selection:bg-petrol-tint selection:text-petrol min-h-screen flex flex-col font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
