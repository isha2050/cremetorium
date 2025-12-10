/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3E4095",
        primaryHover: "#2E2F75",
        secondary: "#F97316",
        secondaryHover: "#EA580C",
      },
      fontFamily: {
        custom: ["YatraOne", "sans-serif"],
      },
      backgroundImage: {
        primaryGradient: "linear-gradient(90deg, rgba(29,78,216,1) 0%, rgba(20,58,138,1) 55%)",
        greenGradient: "linear-gradient(90deg, rgba(0,128,0,1) 0%, rgba(22,163,74,1) 50%)",
        redGradient: "linear-gradient(90deg, rgba(255,0,0,1) 0%, rgba(220,38,38,1) 50%) ",
        orangeGradient: "linear-gradient(90deg, hsla(120, 6%, 90%, 1) 0%, hsla(228, 75%, 16%, 1) 100%)",
      
      },
    },
  },
  plugins: [],
};