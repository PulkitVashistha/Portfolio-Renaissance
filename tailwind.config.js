/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#F4EEE0',
          light: '#FBF8F0',
          dark: '#E6DCC3',
        },
        ink: {
          DEFAULT: '#231A13',
          soft: '#3A2C20',
        },
        umber: {
          DEFAULT: '#4A3626',
          light: '#6B4F38',
        },
        gold: {
          DEFAULT: '#B0812F',
          light: '#D8B15C',
          dark: '#8A6423',
        },
      },
      fontFamily: {
        // EB Garamond Italic (see index.css) is the one running typeface
        // for everything on the site now — display/accent/body all point
        // at it; they're kept as separate names only because components
        // already reference them for weight/sizing intent, not because
        // they differ any more.
        display: ['"EB Garamond"', 'serif'],
        accent: ['"EB Garamond"', 'serif'],
        body: ['"EB Garamond"', 'serif'],
        // The one calligraphy font, reserved for his name/signature — used
        // as running text it would wreck legibility, so it isn't wired up
        // as the site's body or heading font.
        signature: ['"Amsterline"', 'cursive'],
      },
      boxShadow: {
        relic: '0 25px 60px -15px rgba(35, 26, 19, 0.55)',
      },
      dropShadow: {
        relic: [
          '0 25px 20px rgba(35, 26, 19, 0.35)',
          '0 8px 10px rgba(35, 26, 19, 0.3)',
        ],
      },
    },
  },
  plugins: [],
}
