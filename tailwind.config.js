/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'flc-green': {
          500: '#16a085',
          600: '#1abc9c',
        }
      }
    },
  },
  plugins: [],
}

