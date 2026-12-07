/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090B',
        charcoal: '#111316',
        surface: '#17191D',
        lime: {
          DEFAULT: '#C6FF36',
          hover: '#D7FF73',
        },
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
