/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f4',
          100: '#dcf2e4',
          200: '#bce5cd',
          300: '#8dd1ab',
          400: '#57b582',
          500: '#1B4332',
          600: '#16392b',
          700: '#132f24',
          800: '#11261e',
          900: '#0f201a',
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#D4A017',
          500: '#ca8a04',
          600: '#a16207',
          700: '#854d0e',
          800: '#713f12',
          900: '#633a16',
        },
        warm: {
          50: '#FAF8F3',
          100: '#f7f4ed',
          200: '#f0eadb',
          300: '#e7dcc3',
          400: '#dbc9a4',
          500: '#d0b485',
          600: '#c19e6a',
          700: '#a6845a',
          800: '#8a6d4d',
          900: '#725a41',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'amiri': ['Amiri', 'serif'],
        'cairo': ['Cairo', 'sans-serif']
      }
    },
  },
  plugins: [],
}
