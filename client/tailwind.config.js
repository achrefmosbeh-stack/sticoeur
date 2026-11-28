/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48', // Sticoeur Crimson
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        tounsi: {
          red: '#e70013', // Tunisian Flag Red
          yellow: '#ffcc00', // Taxi yellow
          sea: '#0284c7', // Mediterranean blue
          jasmine: '#fef3c7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'sticker': '4px 4px 0px 0px rgba(0, 0, 0, 0.9)',
        'sticker-hover': '6px 6px 0px 0px rgba(0, 0, 0, 0.9)',
        'sticker-active': '1px 1px 0px 0px rgba(0, 0, 0, 0.9)',
        'glow-pink': '0 0 25px -5px rgba(244, 63, 94, 0.4)',
        'glow-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.4)',
      },
      animation: {
        'bounce-subtle': 'bounce 2.5s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
