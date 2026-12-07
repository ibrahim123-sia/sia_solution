'use client';

import React, { useRef, useState } from 'react';
import { siteConfig } from '@/content/site';
import { Button } from '@/components/ui/Button';

const NEEDS = ['Online store', 'Business website', 'Landing page', 'AI sales assistant', 'Mobile app', 'Not sure yet'];

type Field = 'name' | 'instagram' | 'need' | 'whatsapp';

const inputClass =
  'mt-1.5 block w-full min-h-[48px] rounded-btn border border-hairline bg-surface px-4 text-base text-charcoal placeholder:text-muted/80 focus:border-petrol aria-[invalid=true]:border-[#B42318]';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const statusRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    setErrors({});
    setMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus('sent');
        form.reset();
        return;
      }
      setErrors(json.errors ?? {});
      setMessage(json.error ?? 'Sorry, your message could not be sent. Please message us on WhatsApp instead.');
      setStatus('error');
    } catch {
      setMessage('No connection. Please check your internet, or message us on WhatsApp instead.');
      setStatus('error');
    }
    statusRef.current?.focus();
  }

  if (status === 'sent') {
    return (
      <div role="status" className="space-y-3 py-6 text-center">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto h-10 w-10 text-petrol" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <h2 className="text-2xl font-semibold tracking-heading">Thanks, we got it.</h2>
        <p className="text-base text-muted">We’ll message you on WhatsApp, usually within a few hours.</p>
        <Button variant="secondary" onClick={() => setStatus('idle')} className="mt-2">
          Send another request
        </Button>
      </div>
    );
  }

  const describedBy = (field: Field) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="text-base font-semibold">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy('name')}
          className={inputClass}
        />
        {errors.name && <p id="name-error" className="mt-1 text-sm text-[#B42318]">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="instagram" className="text-base font-semibold">
          Instagram handle or website
        </label>
        <input
          id="instagram"
          name="instagram"
          type="text"
          autoCapitalize="none"
          autoCorrect="off"
          placeholder="@yourbrand"
          required
          maxLength={200}
          aria-invalid={!!errors.instagram}
          aria-describedby={describedBy('instagram')}
          className={inputClass}
        />
        {errors.instagram && <p id="instagram-error" className="mt-1 text-sm text-[#B42318]">{errors.instagram}</p>}
      </div>

      <div>
        <label htmlFor="need" className="text-base font-semibold">
          What do you need?
        </label>
        <select
          id="need"
          name="need"
          required
          defaultValue=""
          aria-invalid={!!errors.need}
          aria-describedby={describedBy('need')}
          className={inputClass}
        >
          <option value="" disabled>
            Choose one
          </option>
          {NEEDS.map((need) => (
            <option key={need} value={need}>
              {need}
            </option>
          ))}
        </select>
        {errors.need && <p id="need-error" className="mt-1 text-sm text-[#B42318]">{errors.need}</p>}
      </div>

      <div>
        <label htmlFor="whatsapp" className="text-base font-semibold">
          WhatsApp number
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+92 300 1234567"
          required
          maxLength={30}
          aria-invalid={!!errors.whatsapp}
          aria-describedby={describedBy('whatsapp')}
          className={inputClass}
        />
        {errors.whatsapp && <p id="whatsapp-error" className="mt-1 text-sm text-[#B42318]">{errors.whatsapp}</p>}
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === 'error' && message && (
          <p className="rounded-btn border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-[15px] text-[#B42318]">{message}</p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={status === 'sending'} className="w-full">
        {status === 'sending' ? 'Sending…' : 'Send my request'}
      </Button>
    </form>
  );
}
