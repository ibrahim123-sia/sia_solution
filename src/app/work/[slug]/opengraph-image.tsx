import { demoStores, getDemoStore } from '@/content/projects';
import { ogSize, publicImage, renderOg } from '@/lib/og';

export const alt = 'Demo store by SIA Technologies';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return demoStores.map((store) => ({ slug: store.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = getDemoStore(slug) ?? demoStores[0];

  if (store.hasIris) {
    return renderOg({
      eyebrow: 'AI sales assistant demo',
      title: 'Iris finds the right size and takes the order.',
      sub: `Try it live on ${store.name}.`,
      image: await publicImage('/iris/iris-demo-poster.jpg', 1080),
      imageKind: 'wide',
    });
  }

  return renderOg({
    eyebrow: `Demo store · ${store.kind}`,
    title: store.name,
    sub: store.oneLiner,
    image: await publicImage(store.shots[0].src, 468),
    imageKind: 'phone',
  });
}
