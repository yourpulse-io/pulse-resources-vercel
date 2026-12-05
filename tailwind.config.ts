import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // PulseHub brand tokens (converted from the marketing site's OKLCH theme)
        background: "#fdfaf6",
        foreground: "#130e0a",
        card: "#fffefc",
        border: "#e1ddd8",
        input: "#f1eeea",
        muted: {
          DEFAULT: "#e4e4e5",
          foreground: "#5c5d63",
        },
        primary: {
          DEFAULT: "#b94400",
          foreground: "#fdfaf6",
        },
        secondary: {
          DEFAULT: "#0a0b0f",
          foreground: "#fdfaf6",
        },
        amber: {
          brand: "#ffc107",
        },
        destructive: "#e7000b",
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        lg: "0.625rem",
        xl: "0.875rem",
        "2xl": "1.125rem",
        "3xl": "1.375rem",
      },
    },
  },
  plugins: [],
};

export default config;
