/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3CB371', // medium sea green
        lightGreen: '#A8E6CF',
        darkGreen: '#2E8B57',
      }
    },
  },
  plugins: [],
}
