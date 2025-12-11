import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#f5f0e6",
        ink: "#1b1b1b",
        rust: "#b26e3c",
        dusk: "#4a3f35",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "'Crimson Text'", "serif"],
        display: ["var(--font-display)", "'Playfair Display'", "serif"],
      },
      boxShadow: {
        page: "0 12px 40px rgba(31, 28, 22, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
