/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101010',
        midnight: '#171717',
        charcoal: '#222222',
        coal: '#1b1b1b',
        gold: '#C6A36B',
        champagne: '#E4D2AE',
        ivory: '#F0EBDD',
        silver: '#A7A7A7',
        stonewarm: '#8a8378',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.35em' },
    },
  },
  plugins: [],
}
