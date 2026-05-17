/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          400: '#fb923c',
          500: '#F97316',
        },
        yellow: {
          500: '#EAB308',
        },
        red: {
          500: '#EF4444',
        }
      }
    },
  },
  plugins: [],
}
