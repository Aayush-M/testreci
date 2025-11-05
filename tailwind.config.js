/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fff5f3',
          100: '#ffe8e3',
          200: '#ffd5cc',
          300: '#ffb8a8',
          400: '#ff8c73',
          500: '#ff6b47',
          600: '#ed4f2a',
          700: '#c83e1f',
          800: '#a5361d',
          900: '#88301d',
        },
      },
    },
  },
  plugins: [],
};
