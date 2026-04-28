import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        site: {
          bg: "hsl(var(--site-bg) / <alpha-value>)",
          fg: "hsl(var(--site-fg) / <alpha-value>)",
          card: "hsl(var(--site-card) / <alpha-value>)",
          border: "hsl(var(--site-border) / <alpha-value>)",
          primary: "hsl(var(--site-primary) / <alpha-value>)",
          secondary: "hsl(var(--site-secondary) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
