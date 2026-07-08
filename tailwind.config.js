/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#064E3B',
        secondary: '#B8860B',
        surface: '#FDFBF7',
        'surface-bright': '#F5F5F4',
        'surface-container': '#FFFFFF',
        dark: '#064E3B',
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Jost', 'sans-serif'],
      },
      animation: {
        carousel: 'slide 20s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        slide: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}