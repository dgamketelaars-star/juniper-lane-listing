import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2.5rem" }, screens: { "2xl": "1240px" } },
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', "Georgia", "serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", ink: "hsl(var(--accent-ink))" },
        muted: { foreground: "hsl(var(--muted-foreground))" },
        danger: "hsl(var(--danger))",
      },
    },
  },
  plugins: [],
} satisfies Config;
