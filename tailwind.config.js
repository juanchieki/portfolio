/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        rosegold: "#B76E79",
        black: "#000000",
        ivory: "#FDF6F0",
        gold: "#D4AF37"
      }
    }
  },
  plugins: [],
}
