/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          bg: '#FAF9F6',
          border: '#3b2f2f',
          text: '#3b2f2f',
          accent: '#3b2f2f',
          card: '#FFFFFF'
        }
      },
      fontFamily: {
        hand: ['Patrick Hand', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
