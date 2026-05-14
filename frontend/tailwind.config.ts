import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        legal: { 50: '#f0fdf4', 600: '#16a34a', 700: '#15803d', 900: '#14532d' }
      }
    }
  },
  plugins: []
};
export default config;
