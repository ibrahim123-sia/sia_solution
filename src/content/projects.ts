// Demo stores we built for prospects. They are not client stores; label them honestly.

export interface PhoneShot {
  src: string;
  alt: string;
}

export interface DemoStore {
  slug: string;
  name: string;
  kind: string;
  oneLiner: string;
  features: string[];
  liveUrl: string;
  liveLabel: string;
  /** Show "View live" links. Turn off while a demo store's backend is down. */
  showLive: boolean;
  shots: PhoneShot[];
  summary: string[];
  tech: string;
  hasIris?: boolean;
  metaDescription: string;
}

export const demoStores: DemoStore[] = [
  {
    slug: 'nowhere',
    name: 'Nowhere',
    kind: 'Clothing store with AI assistant',
    oneLiner:
      'A clothing store where Iris, the AI assistant, helps customers find the right item and size, then places the order.',
    features: [
      'Iris answers in English, Urdu and Roman Urdu',
      'Finds products, checks size and stock',
      'Cash on delivery orders from the chat',
      'Customer accounts and order tracking',
    ],
    liveUrl: 'https://nowherecloth.vercel.app',
    liveLabel: 'nowherecloth.vercel.app',
    showLive: true,
    shots: [
      { src: '/images/phone/nowhere-iris.webp', alt: 'Nowhere store on a phone: Iris showing black shirts in size medium after a customer asks for one' },
      { src: '/images/phone/nowhere-home.webp', alt: 'Nowhere store homepage on a phone with an Ask Iris button' },
      { src: '/images/phone/nowhere-products.webp', alt: 'Nowhere new arrivals section on a phone with prices and colour options' },
    ],
    summary: [
      'Nowhere is a demo clothing store for men and women. It has everything a normal store has: products with sizes and colours, a bag, cash on delivery, customer accounts and order tracking.',
      'What makes it different is Iris. A customer can type what they want, like “Show me a black shirt in medium”. Iris finds matching products, checks the size and stock, adds the item to the bag and places a cash on delivery order once the customer confirms.',
      'Iris answers from the store’s own products and policies, in English, Urdu or Roman Urdu. The same assistant can be set up for your store, or for bookings and enquiries if you run a service business.',
    ],
    tech: 'Built with React, Node.js and MongoDB, with an AI model for the assistant.',
    hasIris: true,
    metaDescription:
      'Nowhere is a demo clothing store with Iris, an AI assistant that finds the right product and size and takes cash on delivery orders. Try it live.',
  },
  {
    slug: 'naqsh',
    name: 'Naqsh',
    kind: 'Jewellery store',
    oneLiner:
      'A bridal and festive jewellery store where customers shop by occasion, from mehndi to everyday wear.',
    features: [
      'Shop by occasion: bridal, festive and Eid',
      'Necklaces, earrings, rings, bangles and more',
      'Cash on delivery, PayFast-ready checkout',
      'Easy admin for products and orders',
    ],
    liveUrl: 'https://naqshbynoor.vercel.app',
    liveLabel: 'naqshbynoor.vercel.app',
    showLive: true,
    shots: [
      { src: '/images/phone/naqsh-home.webp', alt: 'Naqsh jewellery store homepage on a phone: Jewellery for every Mehndi and Baraat' },
      { src: '/images/phone/naqsh-occasion.webp', alt: 'Naqsh shop by occasion section on a phone showing the Bridal Edit' },
    ],
    summary: [
      'Naqsh is a demo jewellery store made for wedding season shoppers. Customers can browse by occasion (bridal, festive and Eid) or by type, such as necklaces and sets, earrings, rings, bangles, clutches and organisers.',
      'Checkout takes cash on delivery and is ready for PayFast online payments once the owner connects a PayFast account. The owner manages products and orders from a simple admin.',
    ],
    tech: 'Built with React, Redux Toolkit, Node.js and MongoDB.',
    metaDescription:
      'Naqsh is a demo jewellery store by SIA Technologies: shop by occasion, cash on delivery with a PayFast-ready checkout, and an easy order admin.',
  },
  {
    slug: 'zephyr',
    name: 'Zephyr',
    kind: 'Perfume store',
    oneLiner:
      'A perfume store with collections for men, women, unisex and gift sets, and clear fragrance notes on every product.',
    features: [
      'Collections for men, women, unisex and gifts',
      'Top, heart and base notes and bottle sizes on each product',
      'Cash on delivery checkout',
      'Simple admin to update stock',
    ],
    liveUrl: 'https://zephyrperfume.vercel.app',
    liveLabel: 'zephyrperfume.vercel.app',
    showLive: true,
    shots: [
      { src: '/images/phone/zephyr-home.webp', alt: 'Zephyr perfume store homepage on a phone: Fragrance, Considered' },
      { src: '/images/phone/zephyr-collections.webp', alt: 'Zephyr women’s and men’s collections on a phone' },
    ],
    summary: [
      'Zephyr is a demo perfume store. Buying perfume online is hard because you can’t smell it, so each product shows its top, heart and base notes and bottle sizes clearly.',
      'Customers shop by collection (men, women, unisex and gift sets), see new arrivals and best sellers on the homepage, and pay by cash on delivery. The owner updates stock from a simple admin.',
    ],
    tech: 'Built with React, Redux Toolkit, Node.js and MongoDB.',
    metaDescription:
      'Zephyr is a demo perfume store by SIA Technologies: collections for men, women, unisex and gift sets, fragrance notes on every product, and cash on delivery checkout.',
  },
  {
    slug: 'hoor',
    name: 'Hoor',
    kind: 'Clothing store with WhatsApp ordering',
    oneLiner:
      'A store for handmade baby dresses where every order and custom request goes straight to WhatsApp.',
    features: [
      'Product pages with several photos',
      'Fabric, age range and details for each dress',
      'Order or request a custom dress on WhatsApp',
      'Light and simple, made for phones',
    ],
    liveUrl: 'https://hoorfatima.vercel.app',
    liveLabel: 'hoorfatima.vercel.app',
    showLive: true,
    shots: [
      { src: '/images/phone/hoor-home.webp', alt: 'Hoor store homepage on a phone: Handmade Baby Dresses' },
      { src: '/images/phone/hoor-products.webp', alt: 'Hoor new arrivals on a phone with prices' },
      { src: '/images/phone/hoor-detail.webp', alt: 'Hoor product page on a phone with photos, price and description' },
    ],
    summary: [
      'Hoor is a demo store for handmade baby dresses. Many small brands sell through conversation, not a checkout, so this store is built around that.',
      'Customers browse the collection, open a dress to see more photos, fabric and age range, then tap to order it or to ask for a custom design. Both buttons open WhatsApp with the order ready to send.',
    ],
    tech: 'Built with React, Vite and Tailwind CSS.',
    metaDescription:
      'Hoor is a demo store for handmade baby dresses by SIA Technologies, where every order and custom request goes straight to WhatsApp.',
  },
];

export function getDemoStore(slug: string) {
  return demoStores.find((store) => store.slug === slug);
}
