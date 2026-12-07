import { ogSize, publicImage, renderOg } from '@/lib/og';

export const alt = 'SIA Technologies: we build your website first, you pay once it’s live';
export const size = ogSize;
export const contentType = 'image/png';

export default async function Image() {
  return renderOg({
    eyebrow: 'Websites · Online stores · AI',
    title: 'We build your website first. You pay once it’s live.',
    sub: 'Free mockup first. No advance payment.',
    image: await publicImage('/images/phone/nowhere-iris.webp', 468),
    imageKind: 'phone',
  });
}
