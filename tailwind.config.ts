import type { Config } from 'tailwindcss';

// Design tokens: cool, neutral palette only.
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#0b0d10', paper: '#eceeef', graphite: '#1b1f24', charcoal: '#12151a', ice: '#a9d4ff' },
      fontFamily: { sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'] },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
} satisfies Config;
