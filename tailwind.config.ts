import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}', './src/content/**/*.ts'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#F7F6F3',
        surface: '#FFFFFF',
        charcoal: '#241F1B',
        muted: '#6B635B',
        hairline: '#E5E3DD',
        petrol: {
          DEFAULT: '#16636A',
          dark: '#0F4A50',
          tint: '#E6EFEF',
        },
      },
      borderRadius: {
        card: '16px',
        btn: '12px',
      },
      letterSpacing: {
        label: '0.14em',
        heading: '-0.025em',
      },
    },
  },
  plugins: [],
};

export default config;
