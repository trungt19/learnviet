import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        aodai: {
          50: "#FFF1EE",
          100: "#FFE0D9",
          200: "#FFC2B3",
          300: "#FFA08C",
          400: "#E05252",
          500: "#C62828",
          600: "#A31F1F",
          700: "#811818",
          800: "#5E1111",
          900: "#3C0B0B",
        },
        jade: {
          50: "#E8F5E9",
          100: "#C8E6C9",
          200: "#A5D6A7",
          300: "#81C784",
          400: "#66BB6A",
          500: "#2E7D32",
          600: "#256427",
          700: "#1B5E20",
          800: "#144D19",
          900: "#0D3B12",
        },
        gold: {
          50: "#FFFDE7",
          100: "#FFF9C4",
          200: "#FFF59D",
          300: "#FFF176",
          400: "#FFEE58",
          500: "#F9A825",
          600: "#F57F17",
          700: "#CC7A00",
          800: "#995C00",
          900: "#663D00",
        },
        lotus: {
          50: "#FCE4EC",
          100: "#F8BBD0",
          200: "#F48FB1",
          300: "#F06292",
          400: "#EC407A",
          500: "#E91E63",
          600: "#C2185B",
          700: "#AD1457",
          800: "#880E4F",
          900: "#6A0040",
        },
        sky: {
          50: "#E1F5FE",
          100: "#B3E5FC",
          200: "#81D4FA",
          300: "#4FC3F7",
          400: "#29B6F6",
          500: "#0288D1",
          600: "#0277BD",
          700: "#01579B",
          800: "#014377",
          900: "#002F54",
        },
      },
      fontFamily: {
        heading: ["var(--font-nunito)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "combo-pulse": "combo-pulse 0.3s ease-out",
        "flame-grow": "flame-grow 0.5s ease-out",
      },
      keyframes: {
        "combo-pulse": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.3)" },
          "100%": { transform: "scale(1)" },
        },
        "flame-grow": {
          "0%": { transform: "scale(0.5)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
