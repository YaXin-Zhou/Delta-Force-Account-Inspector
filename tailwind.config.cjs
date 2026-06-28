/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        military: {
          950: '#0a0e0f',
          900: '#0f1819',
          800: '#162326',
          700: '#1a2f33',
          600: '#1f3a40',
          500: '#2a4a52',
          400: '#3d636b',
          300: '#5c8a91',
        },
        accent: {
          green: '#00e676',
          orange: '#ff9100',
          red: '#ff1744',
          blue: '#00b0ff',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
        display: ['Rajdhani', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
