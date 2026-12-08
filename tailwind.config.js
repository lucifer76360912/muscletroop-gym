/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0C',
        carbon: '#141619',
        graphite: '#24282D',
        silver: '#B8BEC5',
        pearl: '#F7F8FA',
        stone: '#EFF1F4',
        hairline: '#E2E5E9',
        lime: {
          DEFAULT: '#C6FF38',
          hover: '#D7FF73',
          ink: '#4D7000',
        },
        muted: '#5A626D',
        mutedDark: '#8D969F',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'sans-serif'],
        accent: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.03em',
        widest2: '0.22em',
      },
    },
  },
  plugins: [],
};
