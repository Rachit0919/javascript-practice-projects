/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#FF0000"
        }
      },
      boxShadow: {
        'soft': '0 10px 25px -10px rgba(0,0,0,0.2)'
      }
    }
  },
  plugins: []
}
