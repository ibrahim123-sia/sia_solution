import React from 'react';
import { ExternalLink } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { Button } from '@/components/ui/Button';

export const irisExamples = [
  'Show me a black shirt in medium',
  'Is this available in large? Deliver to Lahore',
  'Summer ke liye kuch dikhao',
];

// "Try it live" button plus a few messages to paste into Iris on the Nowhere demo store.
export function IrisTryLive() {
  return (
    <div className="space-y-4">
      <Button href={siteConfig.irisDemoUrl} external size="lg" className="w-full sm:w-auto">
        Try it live
        <ExternalLink className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only"> on the Nowhere demo store (opens in a new tab)</span>
      </Button>
      <div>
        <p className="text-sm text-muted">Open the store, tap “Ask Iris” and try:</p>
        <ul className="mt-2 space-y-1.5 border-l-2 border-hairline pl-4">
          {irisExamples.map((example) => (
            <li key={example} className="text-base italic text-charcoal">
              “{example}”
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
