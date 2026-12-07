export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 'pay-after-live',
    question: 'Do I really pay only after it’s live?',
    answer:
      'Yes. There is no advance payment. We make a free mockup, build the website, and you test it on your phone. You pay only when it is live on your domain and you are happy with it.',
  },
  {
    id: 'dont-like-it',
    question: 'What if I don’t like it?',
    answer:
      'Tell us what to change and we will fix it. If you still don’t like it, you don’t pay. You owe us nothing.',
  },
  {
    id: 'ownership',
    question: 'Do I own the website?',
    answer:
      'Yes. Once you pay, the website, the code and the domain are yours. The domain and hosting accounts are in your name, so you are never locked in with us.',
  },
  {
    id: 'how-long',
    question: 'How long does it take?',
    answer:
      'Usually: a landing page 2–4 days, a business website 4–7 days, an online store with cash on delivery 7–14 days, a store with online payments 10–18 days, an AI assistant 5–10 days, and a mobile app 3–6 weeks. We confirm the time for your project before we start.',
  },
  {
    id: 'outside-pakistan',
    question: 'Do you work with clients outside Pakistan?',
    answer:
      'Yes. We work with businesses in Pakistan, the Gulf, the UK and the US. Everything happens on WhatsApp, so the time zone is not a problem.',
  },
  {
    id: 'how-to-pay',
    question: 'How do I pay?',
    answer:
      'After your website is live, we send you an invoice. In Pakistan: bank transfer. Outside Pakistan: Payoneer or bank transfer. Domain and hosting are billed at cost.',
  },
  {
    id: 'ai-assistant',
    question: 'How does the AI assistant work, and what does it cost to run?',
    answer:
      'We set it up with your products, prices, sizes and policies. It chats with customers on your website (and on WhatsApp if you want), answers their questions, and takes the order or booking for you. Setup starts from $249. There is no monthly fee to us. The assistant uses an AI service billed to your own account, and the cost depends on how many chats you get; for a small shop it is usually small. We show you how to check it.',
  },
  {
    id: 'after-support',
    question: 'What happens after the free support period?',
    answer:
      'Your website keeps working, and it is still yours. If you need changes later, message us and we will quote each one, or we can agree a small monthly plan if you need regular updates.',
  },
];
