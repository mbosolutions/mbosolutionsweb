import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F1EA",
        "paper-deep": "#ECE7DB",
        ink: "#1C1917",
        "ink-soft": "#44403C",
        "ink-mute": "#78716C",
        ember: "#C2410C",
        "ember-bright": "#EA580C",
        night: "#161311",
        "night-soft": "#211C19",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
