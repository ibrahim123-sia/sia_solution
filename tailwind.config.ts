import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-jost)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: 'var(--bg)',
        surface: 'var(--surface)',
        surface2: 'var(--surface-2)',
        charcoal: 'var(--text)',
        muted: 'var(--text-muted)',
        hairline: 'var(--border)',
        petrol: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-bright)',
          bright: 'var(--accent-bright)',
          tint: 'var(--accent-tint)',
        },
        live: 'var(--live)',
      },
      borderRadius: {
        card: '8px',
        btn: '8px',
        chip: '4px',
      },
      letterSpacing: {
        label: '0.14em',
        heading: '-0.03em',
      },
      maxWidth: {
        prose: '68ch',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
