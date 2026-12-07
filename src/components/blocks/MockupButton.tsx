import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { Button, type ButtonProps } from '@/components/ui/Button';

// The site's one main action: opens WhatsApp with the prefilled mockup request.
export function MockupButton({
  size = 'lg',
  variant = 'primary',
  className,
  label = 'Get a free mockup',
}: {
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  className?: string;
  label?: string;
}) {
  return (
    <Button href={siteConfig.whatsappLink} external size={size} variant={variant} className={className}>
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {label}
      <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
    </Button>
  );
}
