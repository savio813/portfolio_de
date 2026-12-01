/** Change brand colours and fonts here. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { emerald: '#10251F', charcoal: '#171A18', gold: '#C6A46A', ivory: '#F5F1E8', grey: '#A7ACA7' },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
