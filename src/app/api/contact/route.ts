import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { siteConfig } from '@/content/site';

// Delivery: Gmail SMTP via nodemailer.
// Env vars: GMAIL_USER, GMAIL_APP_PASSWORD (a Google app password), optional CONTACT_TO_EMAIL
// (defaults to GMAIL_USER, or siteConfig.email when that is set).
const transporter =
  process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
      })
    : null;

const NEEDS = ['Online store', 'Business website', 'Landing page', 'AI sales assistant', 'Mobile app', 'Not sure yet'];

const FALLBACK_ERROR = 'Sorry, your message could not be sent. Please message us on WhatsApp instead.';

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : '';
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "company" field.
  if (clean(body.company, 200)) {
    return NextResponse.json({ success: true });
  }

  const name = clean(body.name, 100);
  const instagram = clean(body.instagram, 200);
  const need = clean(body.need, 50);
  const whatsapp = clean(body.whatsapp, 30);

  const errors: Record<string, string> = {};
  if (!name) errors.name = 'Please enter your name.';
  if (!instagram) errors.instagram = 'Please enter your Instagram handle or website.';
  if (!NEEDS.includes(need)) errors.need = 'Please choose what you need.';
  if (!/^\+?[\d\s()-]{7,20}$/.test(whatsapp) || whatsapp.replace(/\D/g, '').length < 7) {
    errors.whatsapp = 'Please enter a WhatsApp number, with country code if you are outside Pakistan.';
  }
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: 'Please check the form.', errors }, { status: 400 });
  }

  if (!transporter) {
    console.error('[contact] GMAIL_USER / GMAIL_APP_PASSWORD not set; submission not delivered.');
    return NextResponse.json({ error: FALLBACK_ERROR }, { status: 500 });
  }

  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email || process.env.GMAIL_USER;
  const waDigits = whatsapp.replace(/\D/g, '');

  try {
    await transporter.sendMail({
      from: `SIA Technologies website <${process.env.GMAIL_USER}>`,
      to,
      subject: `Free mockup request: ${name} (${need})`,
      text: [
        `Name: ${name}`,
        `Instagram / website: ${instagram}`,
        `Needs: ${need}`,
        `WhatsApp: ${whatsapp}`,
        `Reply on WhatsApp: https://wa.me/${waDigits}`,
        '',
        `Sent from ${siteConfig.url}/contact at ${new Date().toISOString()}`,
      ].join('\n'),
    });
  } catch (error) {
    console.error('[contact] Gmail SMTP error', error);
    return NextResponse.json({ error: FALLBACK_ERROR }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
