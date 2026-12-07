import React from 'react';
import { Button } from '@/components/ui/Button';
import { MockupButton } from '@/components/blocks/MockupButton';

export default function NotFound() {
  return (
    <section className="container-page max-w-2xl pb-24 pt-32 text-center">
      <p className="text-sm font-semibold text-petrol">404</p>
      <h1 className="mt-2 text-[34px] font-semibold leading-tight tracking-heading sm:text-5xl">This page doesn’t exist.</h1>
      <p className="lead mt-4">The link may be old. Everything you need is on the homepage.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/" variant="secondary" size="lg">
          Go to the homepage
        </Button>
        <MockupButton />
      </div>
    </section>
  );
}
