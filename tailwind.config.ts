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
        background: {
          DEFAULT: "var(--color-background)",
          primary: "var(--color-background)",
          secondary: "var(--color-background-secondary)",
          tertiary: "var(--color-surface)",
          card: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
          hover: "var(--color-surface-hover)",
        },
        surface: {
          DEFAULT: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
          hover: "var(--color-surface-hover)",
          border: "var(--color-border)",
          borderSubtle: "var(--color-border-subtle)",
          borderHighlight: "var(--color-border-highlight)",
        },
        noir: {
          bg: "#090909",
          bgSecondary: "#111111",
          surface: "#181818",
          elevated: "#222222",
          hover: "#292929",
          gold: "#C49A5A",
          goldHover: "#D6B477",
          goldActive: "#A98245",
          goldMuted: "#A88C67",
          ivory: "#F5F0E8",
          ivorySecondary: "#C1BBB2",
          ivoryMuted: "#888078",
          border: "#303030",
          borderSubtle: "#242424",
          borderHighlight: "#665238",
          success: "#779879",
          warning: "#C49A5A",
          error: "#C96860",
        },
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          active: "var(--color-primary-active)",
          ivory: "var(--color-text-primary)",
          muted: "var(--color-text-muted)",
        },
        accent: {
          DEFAULT: "var(--color-primary)",
          gold: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          active: "var(--color-primary-active)",
          secondary: "var(--color-accent-secondary)",
        },
        status: {
          success: "var(--color-success)",
          warning: "var(--color-warning)",
          error: "var(--color-error)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans, -apple-system)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "var(--font-display, Georgia)",
          "Georgia",
          "serif",
        ],
        serif: [
          "var(--font-display, Georgia)",
          "Georgia",
          "serif",
        ],
        mono: [
          "var(--font-mono, SFMono-Regular)",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      borderRadius: {
        btn: "5px",
        input: "6px",
        card: "10px",
      },
      letterSpacing: {
        tighter: "-0.03em",
        tight: "-0.02em",
        normal: "0em",
        wide: "0.06em",
        widest: "0.14em",
        ultra: "0.22em",
      },
      keyframes: {
        "pulse-record": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
      },
      animation: {
        "pulse-record": "pulse-record 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
