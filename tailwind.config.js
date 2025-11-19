/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'claude-beige': '#F5F1E8',
        'dark-grey': '#2D2D2D',
        // Golden orange tea colors inspired by Chinese rock tea
        'tea-golden': {
          50: '#FEF6E7',
          100: '#FDEAC4',
          200: '#FBDD9E',
          300: '#F9CF77',
          400: '#F7C255',
          500: '#E6A842',  // Main golden orange
          600: '#CC8833',  // Rich tea color
          700: '#B86F2A',
          800: '#9C5A22',
          900: '#7A431A',
        },
      },
      fontFamily: {
        'cormorant': ['var(--font-cormorant)', 'serif'],
      },
    },
  },
  plugins: [],
}
