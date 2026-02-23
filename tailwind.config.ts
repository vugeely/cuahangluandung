import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f5ff",
          100: "#eae9ff",
          200: "#d2d0ff",
          300: "#b9b6ff",
          400: "#8a82ff",
          500: "#5b4dff",
          600: "#4339db",
          700: "#332ca8",
          800: "#241f75",
          900: "#171446"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;

