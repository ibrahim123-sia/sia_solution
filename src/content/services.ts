export interface Service {
  id: string;
  title: string;
  problem: string;
  bullets: string[];
  from: string;
  href?: string;
}

export const services: Service[] = [
  {
    id: 'online-store',
    title: 'Online store',
    problem:
      'Taking every order in DMs is slow, and customers leave when they have to wait for a price.',
    bullets: [
      'Your products with photos, sizes and prices',
      'Cart with cash on delivery and online payments',
      'Simple admin to manage orders and stock',
    ],
    from: '$649',
  },
  {
    id: 'business-website',
    title: 'Business website',
    problem:
      'For salons, clinics, gyms, coaches, real estate and other services that need people to find and trust them.',
    bullets: [
      'Pages for your services, prices and location',
      'Booking or enquiry form, plus a WhatsApp button',
      'Set up so people can find you on Google',
    ],
    from: '$299',
  },
  {
    id: 'landing-page',
    title: 'Landing page',
    problem:
      'Ads and launches need one clear page that sends people straight to buy or message you.',
    bullets: [
      'One page for a product launch or ad campaign',
      'WhatsApp or order button on every screen',
      'Loads quickly on mobile data',
    ],
    from: '$149',
  },
  {
    id: 'ai-assistant',
    title: 'AI sales assistant',
    problem:
      'Customers ask the same questions all day, and the ones you answer late buy somewhere else.',
    bullets: [
      'Answers from your own products and policies',
      'Finds the right product, size and colour',
      'Takes the order or booking and sends it to you',
    ],
    from: '$249',
    href: '#ai-assistant',
  },
  {
    id: 'mobile-app',
    title: 'Mobile app',
    problem: 'For businesses whose customers come back often and want you on their home screen.',
    bullets: [
      'One app for iPhone and Android',
      'Notifications for offers and order updates',
      'Help publishing to the App Store and Play Store',
    ],
    from: '$1,500',
  },
];
