/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#07111F',
          900: '#0B192C',
          800: '#112240',
          700: '#1B3358',
          600: '#274472',
        },
        gold: {
          50: '#FBF7EC',
          100: '#F5EBD0',
          200: '#EAD59E',
          300: '#DFC47B',
          400: '#D4B25E',
          500: '#C8A24D',
          600: '#B38B32',
          700: '#8F6D22',
        },
        ivory: '#F8F9FB',
        mist: '#E9EDF2',
        slateink: '#5A6577',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(11, 25, 44, 0.14)',
        card: '0 10px 30px -10px rgba(11, 25, 44, 0.08)',
        cardHover: '0 22px 45px -12px rgba(11, 25, 44, 0.18)',
      },
    },
  },
  plugins: [],
};
