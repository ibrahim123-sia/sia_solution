// Single source of truth for URLs, contact details and the main call to action.
// To move to a custom domain later, change SITE_URL here (or set the SITE_URL env var).

export const SITE_URL = (process.env.SITE_URL || 'https://siatechpk.vercel.app').replace(/\/$/, '');

// Optional. Leave empty until a working inbox exists; email links only render when this is set.
export const EMAIL: string = '';

const WHATSAPP_NUMBER = '923223396443';
export const WHATSAPP_MESSAGE =
  "Hi SIA Technologies, I'd like a free mockup for my business. My Instagram is: ";

export const siteConfig = {
  name: 'SIA Technologies',
  url: SITE_URL,
  email: EMAIL,
  phone: '+92 322 3396443',
  whatsappLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  instagramHandle: '@siatechpk',
  instagramUrl: 'https://instagram.com/siatechpk',
  instagramDm: 'https://ig.me/m/siatechpk',
  location: 'Karachi, working worldwide',
  founder: 'Syed Ibrahim Ali',
  replyTime: 'We usually reply within a few hours on WhatsApp.',
  irisDemoUrl: 'https://nowherecloth.vercel.app',
  navLinks: [
    { label: 'Work', href: '/#work' },
    { label: 'AI assistant', href: '/#ai-assistant' },
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'FAQ', href: '/#faq' },
  ],
} as const;

export function absoluteUrl(path = '/') {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
