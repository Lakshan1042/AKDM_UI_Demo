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
          DEFAULT: "#f97316",
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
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
