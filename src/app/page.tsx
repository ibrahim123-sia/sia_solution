import React from 'react';
import { ArrowRight, Check, Instagram, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { services } from '@/content/services';
import { demoStores } from '@/content/projects';
import { prices, supportIncluded } from '@/content/pricing';
import { faqs } from '@/content/faq';
import { pageMetadata } from '@/lib/metadata';
import { OrganizationJsonLd } from '@/components/layout/JsonLd';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Accordion } from '@/components/ui/Accordion';
import { PhoneFrame } from '@/components/blocks/PhoneFrame';
import { MockupButton } from '@/components/blocks/MockupButton';
import { WorkCard } from '@/components/blocks/WorkCard';
import { IrisVideo } from '@/components/blocks/IrisVideo';
import { IrisTryLive } from '@/components/blocks/IrisTryLive';

export const metadata = pageMetadata({
  title: 'SIA Technologies | Websites & Online Stores, Pay When Live',
  description:
    'Websites and online stores for Instagram businesses, with an AI assistant that answers customers and takes orders. Free mockup first, no advance payment.',
  path: '/',
  absoluteTitle: true,
});

const offerSteps = [
  { title: 'Free mockup', text: 'Send us your Instagram page. We design a mockup of your homepage for free.' },
  { title: 'We build, you test', text: 'We build the full website and you test it on your own phone. Ask for any changes.' },
  { title: 'You pay when it’s live', text: 'You pay only when it’s live on your domain and you’re happy with it.' },
];

const irisPoints = [
  { title: 'Answers questions', text: 'Price, size, stock, delivery time: it answers from your own products and policies.' },
  { title: 'Finds the right product', text: 'Customers describe what they want and it shows the right item, size and colour.' },
  { title: 'Takes the order', text: 'It takes the order (cash on delivery) or a booking, then sends it to you.' },
];

const processSteps = [
  { title: 'Message us', text: 'Send us your Instagram page on WhatsApp or Instagram. Tell us what you sell.' },
  { title: 'Free mockup', text: 'We design a mockup of your homepage so you can see your website before anything else.' },
  { title: 'We build, you test', text: 'If you like it, we build the full website. You test it on your phone and ask for changes.' },
  { title: 'You pay, we launch', text: 'When you’re happy, you pay, we put it live on your domain, and you get 6 months of free support.' },
];

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />

      {/* 1. Hero */}
      <section className="container-page pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <SectionLabel>Websites · Online stores · AI assistants</SectionLabel>
            <h1 className="text-[34px] font-semibold leading-[1.12] tracking-heading sm:text-5xl lg:text-[56px]">
              We build your website <span className="text-petrol">first</span>. You pay once it’s live.
            </h1>
            <p className="lead max-w-xl">
              Websites and online stores for Instagram businesses, with an AI assistant that answers your customers and
              takes orders. Made by a small studio in Karachi, for clients anywhere.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <MockupButton size="lg" />
              <Button href="#work" variant="secondary" size="lg">
                See our work
              </Button>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-charcoal">
              {['No advance payment', 'Free mockup first', 'You own your website'].map((fact) => (
                <li key={fact} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-petrol" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto flex w-full max-w-[420px] items-start justify-center gap-4 sm:gap-6">
            <div className="w-1/2">
              <PhoneFrame
                src="/images/phone/nowhere-iris.webp"
                alt="Nowhere demo store on a phone: the AI assistant showing black shirts in size medium"
                priority
                sizes="(max-width: 640px) 45vw, 200px"
              />
            </div>
            <div className="mt-10 w-1/2">
              <PhoneFrame
                src="/images/phone/naqsh-home.webp"
                alt="Naqsh demo jewellery store homepage on a phone"
                priority
                sizes="(max-width: 640px) 45vw, 200px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Build-first offer */}
      <section id="offer" className="section border-t border-hairline bg-surface">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>The build-first offer</SectionLabel>
            <h2 className="h2">See it, test it, then pay.</h2>
            <p className="lead">No advance. No deposit. If you don’t like it, you don’t pay.</p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {offerSteps.map((step, i) => (
              <li key={step.title} className="rounded-card border border-hairline bg-paper p-6">
                <span className="text-sm font-semibold text-petrol">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold tracking-heading">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. AI sales assistant */}
      <section id="ai-assistant" className="section">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>AI sales assistant</SectionLabel>
            <h2 className="h2">An assistant that sells for you, even at 2&nbsp;am.</h2>
            <p className="lead">
              Every day customers ask the same things: price, size, is it available, how long is delivery. If you reply
              late, they buy somewhere else.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
            <div className="space-y-3">
              <IrisVideo />
              <p className="text-sm text-muted">
                Real recording of Iris on our Nowhere demo store. Shortened, no sound.
              </p>
            </div>

            <div className="space-y-8">
              <ul className="space-y-5">
                {irisPoints.map((point) => (
                  <li key={point.title} className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-petrol" aria-hidden="true" />
                    <div>
                      <h3 className="text-lg font-semibold">{point.title}</h3>
                      <p className="text-base leading-relaxed text-muted">{point.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-base leading-relaxed">
                It works on your website, and on WhatsApp if you want. It fits your business: orders for stores,
                bookings for salons and clinics, enquiries for real estate and services.
              </p>
              <IrisTryLive />
              <p className="rounded-card border border-hairline bg-surface p-4 text-base leading-relaxed">
                <strong className="font-semibold">From $249 setup.</strong> No monthly fee to us; you only pay the small
                AI running cost on your own account.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section id="services" className="section border-t border-hairline bg-surface">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>What we build</SectionLabel>
            <h2 className="h2">Pick what your business needs.</h2>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.id} className="flex flex-col rounded-card border border-hairline bg-paper p-6">
                <h3 className="text-xl font-semibold tracking-heading">{service.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{service.problem}</p>
                <ul className="mt-4 space-y-2 text-[15px]">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-petrol" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <p className="text-base">
                    <span className="text-muted">Starting from </span>
                    <span className="font-semibold">{service.from}</span>
                  </p>
                  {service.href ? (
                    <a href={service.href} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-petrol hover:text-petrol-dark">
                      See how it works
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={siteConfig.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-petrol hover:text-petrol-dark"
                    >
                      Get a free mockup
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only"> for a {service.title.toLowerCase()} on WhatsApp</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Work */}
      <section id="work" className="section">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>Our work</SectionLabel>
            <h2 className="h2">Demo stores we built.</h2>
            <p className="lead">
              We build working demo stores so you can see exactly what you’ll get. Open them on your phone and try them.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {demoStores.map((store) => (
              <WorkCard key={store.slug} store={store} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. How it works */}
      <section id="how-it-works" className="section border-t border-hairline bg-surface">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="h2">Four simple steps.</h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-card border border-hairline bg-paper p-6">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-base font-semibold"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Pricing */}
      <section id="pricing" className="section">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="h2">Clear starting prices, in USD.</h2>
            <p className="lead">You still pay nothing until your website is live.</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div className="overflow-hidden rounded-card border border-hairline bg-surface">
              <table className="w-full text-left">
                <caption className="sr-only">Starting prices in US dollars</caption>
                <thead className="border-b border-hairline bg-paper text-sm text-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">What you need</th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold">Starting from</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {prices.map((row) => (
                    <tr key={row.item}>
                      <th scope="row" className="px-5 py-4 align-top text-base font-normal">
                        {row.item}
                        {row.note && <span className="mt-0.5 block text-sm text-muted">{row.note}</span>}
                      </th>
                      <td className="whitespace-nowrap px-5 py-4 text-right align-top text-base font-semibold">{row.from}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-hairline bg-paper px-5 py-4 text-[15px] leading-relaxed text-muted">
                Every price is confirmed after we understand what you need. Domain and hosting are billed at cost.
              </p>
            </div>

            <div className="rounded-card border border-hairline bg-surface p-6">
              <h3 className="text-lg font-semibold">{supportIncluded.title}</h3>
              <ul className="mt-4 space-y-2 text-base">
                {supportIncluded.included.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-petrol" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[15px] text-muted">{supportIncluded.notIncluded}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="section border-t border-hairline bg-surface">
        <div className="container-page max-w-3xl">
          <div className="space-y-3">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="h2">Questions people ask us.</h2>
          </div>
          <div className="mt-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="section">
        <div className="container-page">
          <div className="rounded-card bg-charcoal px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <h2 className="mx-auto max-w-2xl text-[28px] font-semibold leading-tight tracking-heading sm:text-4xl">
              Send us your Instagram page. We’ll make a free mockup of your website.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">{siteConfig.replyTime}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={siteConfig.whatsappLink} external size="lg" variant="light">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Message us on WhatsApp
              </Button>
              <Button href={siteConfig.instagramDm} external size="lg" variant="outline-light">
                <Instagram className="h-5 w-5" aria-hidden="true" />
                Send an Instagram DM
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
