import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0D0E14",
        surface: "#161823",
        surface2: "#1E212F",
        border: "#2A2E40",
        primary: "#6C5CE7",
        accent: "#00D4B8",
        muted: "#8A8FA3",
        warn: "#F5A623",
        danger: "#FF5C5C",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
