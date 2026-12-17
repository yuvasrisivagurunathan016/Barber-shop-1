/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        salon: {
          alabaster: '#F7F8F7',
          mist: '#EEF2F1',
          'sage-light': '#DCE4E2',
          sage: '#6D8282',
          'sage-dark': '#3A4949',
          olive: '#5C643B',
          'olive-dark': '#232B24',
          crimson: '#9E2226',
          'crimson-dark': '#7D181C',
          'crimson-tint': '#FDF2F2',
          oak: '#C4A47C',
          terracotta: '#B56B2D',
          brass: '#C5A24D',
          ink: '#1C2323',
          muted: '#526060',
        },
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        editorial: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(28, 35, 35, 0.08)',
        card: '0 18px 45px -15px rgba(28, 35, 35, 0.12)',
        crimson: '0 12px 28px -8px rgba(158, 34, 38, 0.35)',
      },
    },
  },
  plugins: [],
};
