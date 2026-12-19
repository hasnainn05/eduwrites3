import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config = {
  darkMode: ["class"],
  content: ["./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        // Extra letters (Polish, Turkish, Cyrillic, Arabic) come from the
        // "EW …" fonts in globals.css; Chinese from the system fonts.
        sans: ["var(--font-inter)", '"EW Sans Ext"', '"EW Arabic"', ...defaultTheme.fontFamily.sans, '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', '"Noto Sans SC"'],
        serif: ["var(--font-serif)", '"EW Serif Ext"', '"EW Arabic"', "Georgia", ...defaultTheme.fontFamily.serif, '"Songti SC"', '"SimSun"', '"Noto Serif SC"'],
      },
      colors: {
        background: "hsl(var(--background))",
        ink: {
          DEFAULT: "hsl(var(--primary))",
          soft: "hsl(var(--ink-soft))",
        },
        gold: {
          DEFAULT: "hsl(var(--accent))",
          soft: "hsl(var(--gold-soft))",
        },
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        popover: "hsl(var(--popover))",
        "popover-foreground": "hsl(var(--popover-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        destructive: "hsl(var(--destructive))",
        "destructive-foreground": "hsl(var(--destructive-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
