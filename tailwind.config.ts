import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: { DEFAULT: "#6B0F1A" },
        gold: { DEFAULT: "#C9A24B" },
        ivory: { DEFAULT: "#FBF6EE" },
        charcoal: { DEFAULT: "#1C1B19" },
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "4px",
        md: "4px",
        lg: "4px",
        xl: "4px",
      },
    },
  },
  plugins: [],
};
export default config;
