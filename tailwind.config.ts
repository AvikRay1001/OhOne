import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        paper: "#f6eee3",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      borderRadius: {
        "xl": "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      typography: {
        "display-2xl": {
          fontSize: "4.5rem",
          lineHeight: "1.1",
          fontWeight: "700",
        },
        "display-xl": {
          fontSize: "3.75rem",
          lineHeight: "1.1",
          fontWeight: "700",
        },
        "display-lg": {
          fontSize: "3rem",
          lineHeight: "1.2",
          fontWeight: "700",
        },
      },
    },
  },
  plugins: [],
};
export default config;

