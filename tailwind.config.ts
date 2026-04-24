import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bullshive-black": "#0A0A0A",
        "bullshive-surface": "#1A1A1A",
        "bullshive-red": "#EF4444",
        "bullshive-red-dark": "#DC2626",
        "silver": "#A1A1AA",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "xl": "16px",
        "lg": "8px",
      },
    },
  },
  plugins: [],
};
export default config;
