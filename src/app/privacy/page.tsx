import React from 'react';
import { siteConfig } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { LegalPage } from '@/components/blocks/LegalPage';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'How SIA Technologies collects, uses and keeps the details you send us through this website, WhatsApp and Instagram.',
  path: '/privacy',
});

const link = 'font-semibold text-petrol underline';

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 2026"
      sections={[
        {
          heading: 'Who we are',
          body: (
            <p>
              This website belongs to SIA Technologies, a small web studio in Karachi, Pakistan, founded by{' '}
              {siteConfig.founder}. In this policy, “we” means SIA Technologies.
            </p>
          ),
        },
        {
          heading: 'What we collect',
          body: (
            <>
              <p>
                When you use our contact form, we collect your name, your Instagram handle or website, what you need, and
                your WhatsApp number.
              </p>
              <p>
                When you message us on WhatsApp or Instagram, we see whatever you send us there, such as your name,
                number, profile and messages.
              </p>
            </>
          ),
        },
        {
          heading: 'How we use it',
          body: (
            <p>
              We use your details only to reply to you, make your free mockup, and work on your project. We do not sell
              or share your details with anyone for marketing.
            </p>
          ),
        },
        {
          heading: 'Where it is stored',
          body: (
            <p>
              Contact form messages are sent to our email inbox (Google Gmail). Messages on WhatsApp and Instagram stay in
              those apps (Meta). The website is hosted on Vercel, which keeps basic server logs for security.
            </p>
          ),
        },
        {
          heading: 'Cookies and analytics',
          body: (
            <p>
              This website does not use advertising or tracking cookies, and does not run analytics or ad pixels. The
              demo stores we link to are separate websites.
            </p>
          ),
        },
        {
          heading: 'How long we keep it',
          body: (
            <p>
              We keep your details while we are talking about or working on your project, and for a reasonable time
              after that for our records. You can ask us to delete them at any time.
            </p>
          ),
        },
        {
          heading: 'Your choices',
          body: (
            <p>
              You can ask to see, correct or delete the details we hold about you. Message us on{' '}
              <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp ({siteConfig.phone})
              </a>{' '}
              or on{' '}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram ({siteConfig.instagramHandle})
              </a>
              {siteConfig.email ? (
                <>
                  , or email{' '}
                  <a href={`mailto:${siteConfig.email}`} className={link}>
                    {siteConfig.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          ),
        },
      ]}
    />
  );
}
