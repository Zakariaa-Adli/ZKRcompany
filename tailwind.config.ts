import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Semantic roles — values live in app/globals.css :root */
        surface: "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        "surface-sunken": "var(--color-surface-sunken)",
        fg: "var(--color-fg)",
        "fg-secondary": "var(--color-fg-secondary)",
        "fg-muted": "var(--color-fg-muted)",
        action: "var(--color-action)",
        "action-hover": "var(--color-action-hover)",
        "on-action": "var(--color-on-action)",
        line: "var(--color-line)",
        "line-strong": "var(--color-line-strong)",
        "on-photo": "var(--color-on-photo)",
        "on-photo-muted": "var(--color-on-photo-muted)",
        "on-photo-line": "var(--color-on-photo-line)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "24px",
        lg: "20px",
        md: "16px",
        sm: "12px",
      },
      maxWidth: {
        shell: "88rem",
      },
    },
  },
  plugins: [],
};

export default config;
