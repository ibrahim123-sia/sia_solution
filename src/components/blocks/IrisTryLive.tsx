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
        <ul className="mt-2 flex flex-wrap gap-2">
          {irisExamples.map((example) => (
            <li key={example} className="rounded-full border border-hairline bg-surface px-3.5 py-2 text-[15px] text-charcoal">
              “{example}”
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
