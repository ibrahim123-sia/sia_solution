import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

const root = process.cwd();

async function font(weight: 400 | 600) {
  return fs.readFile(path.join(root, 'src/assets/fonts', `Inter-${weight}.ttf`));
}

/** Loads an image from /public as a PNG/JPEG data URL (the OG renderer can't read WebP). */
export async function publicImage(publicPath: string, width: number) {
  const file = await fs.readFile(path.join(root, 'public', publicPath));
  const png = await sharp(file).resize({ width }).png().toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

interface OgInput {
  eyebrow: string;
  title: string;
  sub: string;
  image: string;
  imageKind: 'phone' | 'wide';
}

// Large type and few words, so the preview stays readable in a WhatsApp or Instagram chat.
export async function renderOg({ eyebrow, title, sub, image, imageKind }: OgInput) {
  const [regular, semibold] = await Promise.all([font(400), font(600)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#F7F6F3',
          color: '#241F1B',
          fontFamily: 'Inter',
          padding: '56px 64px',
          gap: 48,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, fontWeight: 600 }}>
            <div style={{ width: 18, height: 18, borderRadius: 4, background: '#16636A' }} />
            SIA Technologies
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, color: '#16636A', letterSpacing: 3, textTransform: 'uppercase' }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: imageKind === 'wide' ? 52 : 60, fontWeight: 600, lineHeight: 1.1, letterSpacing: -1.5 }}>
            {title}
          </div>
          <div style={{ fontSize: 28, color: '#5E5750', lineHeight: 1.35 }}>{sub}</div>
        </div>
        {imageKind === 'phone' ? (
          <div
            style={{
              display: 'flex',
              width: 250,
              height: 518,
              borderRadius: 34,
              border: '8px solid #241F1B',
              background: '#241F1B',
              overflow: 'hidden',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={image} width={234} height={506} style={{ borderRadius: 26, objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        ) : (
          <div style={{ display: 'flex', borderRadius: 18, overflow: 'hidden', border: '1px solid #E5E3DD' }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={image} width={540} height={304} />
          </div>
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Inter', data: regular, weight: 400, style: 'normal' },
        { name: 'Inter', data: semibold, weight: 600, style: 'normal' },
      ],
    }
  );
}
