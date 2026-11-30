import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          DEFAULT: "#78A85A",
          50: "#f6f9f3",
          100: "#eef4e8",
          200: "#dbe8d2",
          300: "#c1d8b3",
          400: "#9ec288",
          500: "#78A85A",
          600: "#659349",
          700: "#517739",
          800: "#436030",
          900: "#364e28",
        },
        cream: {
          DEFAULT: "#F5F7EF",
          50: "#fafbf7",
          100: "#F5F7EF",
          200: "#eaeedc",
        },
        charcoal: {
          DEFAULT: "#343A32",
          muted: "#5d645b",
          light: "#7c847a",
        },
        promo: {
          DEFAULT: "#E99B3D",
          hover: "#d98728",
          light: "#fef7ed",
          border: "#fad5a5",
        },
        borderNeutral: "#E7E9E2",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
