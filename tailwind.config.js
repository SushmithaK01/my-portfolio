/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        neon: {
          DEFAULT: '#00FF99',
          400: '#66FFB2'
        }
      }
    },
  },
  plugins: [],
}
