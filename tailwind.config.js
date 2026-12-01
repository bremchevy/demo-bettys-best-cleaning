/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#0b6e5f',
          50: '#eaf6f2',
          100: '#cdeee3',
          600: '#0e7f6e',
          700: '#0b6e5f',
          800: '#08574b',
          900: '#063f37',
        },
        mint: {
          DEFAULT: '#7fe0c3',
          100: '#e3f8f1',
          200: '#c4f1e2',
          300: '#a5ead4',
          400: '#7fe0c3',
          500: '#5bd3ae',
        },
        cream: '#f7fbf9',
        charcoal: {
          DEFAULT: '#1f2a2e',
          light: '#4a5a5f',
        },
        sun: '#ffd27a',
        blush: '#ffb8a8',
      },
      fontFamily: {
        display: ['"Sora Variable"', 'Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(11, 110, 95, 0.18)',
        lift: '0 24px 60px -20px rgba(11, 110, 95, 0.35)',
        glow: '0 0 0 6px rgba(127, 224, 195, 0.35)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { borderRadius: '42% 58% 63% 37% / 41% 44% 56% 59%' },
          '33%': { borderRadius: '63% 37% 46% 54% / 55% 61% 39% 45%' },
          '66%': { borderRadius: '38% 62% 35% 65% / 62% 38% 62% 38%' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.6) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1) rotate(45deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(12px, -18px)' },
        },
      },
      animation: {
        blob: 'blob 14s ease-in-out infinite',
        twinkle: 'twinkle 3.2s ease-in-out infinite',
        drift: 'drift 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
