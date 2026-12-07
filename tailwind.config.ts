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
          bg: "#090D0B",
          bgSecondary: "#151C19",
          surface: "#1B2420",
          elevated: "#222D28",
          hover: "#2A3731",
          gold: "#00E5A0",
          goldHover: "#63F5C2",
          goldActive: "#00B880",
          goldMuted: "#47C99E",
          ivory: "#F5F7F6",
          ivorySecondary: "#CBD6D0",
          ivoryMuted: "#9BAAA2",
          border: "#2A3832",
          borderSubtle: "#1F2A25",
          borderHighlight: "#1B5E47",
          success: "#00E5A0",
          warning: "#63F5C2",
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
