/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Montserrat"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        concrete: {
          DEFAULT: '#e0e0e0',
          card: '#d6d6d6',
          dark: '#cfcfcf',
          promo: '#d5d5d5',
        },
        obsidian: {
          DEFAULT: '#020303',
          pane: '#0a0b0d',
          charcoal: '#121416',
        },
        paper: '#fcfcfc',
        ink: '#030405',
        muted: '#5a5a5d',
        crimson: {
          DEFAULT: '#d21212',
          bright: '#ef3333',
        },
      },
      borderRadius: {
        pill: '300px',
      },
    },
  },
  plugins: [],
};
