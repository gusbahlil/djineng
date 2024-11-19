/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");

export default withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      'primary': '#262629',
      'primary-dark': '#1c1d20',
      'secondary': '#e8bf96',
      'third': '#664d03',
      'fourth': '#5d4c3c',
      'primrary-green': '#1B6F58'
    },
    extend: {},
  },
  plugins: [],
})