/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        "accent-purple": "#8B5CF6",
        primary: "#FFFFFF",
        secondary: "#B3B3B3"
      },
      fontFamily: {
        sans: ["Space Grotesk", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        geist: ["Geist", "sans-serif"]
      }
    }
  },
  plugins: []
};
