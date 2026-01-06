// tailwind.config.js
const { heroui } = require("@heroui/react");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "480px",
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: {
              50: "#42030e",
              100: "#690515",
              200: "#8f071d",
              300: "#b60825",
              400: "#dc0a2d",
              500: "#dc0a2d",
              600: "#e86077",
              700: "#ee8b9b",
              800: "#f5b6c0",
              900: "#fbe0e5",
              foreground: "#fff",
              DEFAULT: "#dc0a2d",
            },
          },
        },
        dark: {
          colors: {
            primary: {
              50: "#42030e",
              100: "#690515",
              200: "#8f071d",
              300: "#b60825",
              400: "#dc0a2d",
              500: "#dc0a2d",
              600: "#e86077",
              700: "#ee8b9b",
              800: "#f5b6c0",
              900: "#fbe0e5",
              foreground: "#fff",
              DEFAULT: "#dc0a2d",
            },
          },
        },
      },
    }),
  ],
};
