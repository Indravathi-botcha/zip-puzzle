/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        zip: {
          50: '#FFF8F0',
          100: '#FFEDD5',
          200: '#FFD9A8',
          300: '#FFBF70',
          400: '#FF9F43',
          500: '#F57C00',
          600: '#E65100',
          700: '#CC4A00',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F3F4F6',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
