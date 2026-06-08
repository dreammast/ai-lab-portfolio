import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          void: "#F8FAFC",
          surface: "#FFFFFF",
          ink: "#0F172A",
          panel: "rgba(15, 23, 42, 0.04)",
          cyan: "#0284C7",
          violet: "#7C3AED",
          mint: "#059669",
          muted: "#64748B",
          border: "rgba(15, 23, 42, 0.1)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 42px rgba(2, 132, 199, 0.14)",
        violet: "0 0 46px rgba(124, 58, 237, 0.12)",
        soft: "0 8px 32px rgba(15, 23, 42, 0.06)",
        panel: "0 12px 40px rgba(15, 23, 42, 0.08)",
      },
      animation: {
        "data-flow": "data-flow 7s linear infinite",
        "slow-spin": "slow-spin 18s linear infinite",
        scan: "scan 4.5s ease-in-out infinite",
      },
      keyframes: {
        "data-flow": {
          "0%": { transform: "translate3d(-15%, 0, 0)", opacity: "0" },
          "12%": { opacity: "1" },
          "88%": { opacity: "1" },
          "100%": { transform: "translate3d(115%, 0, 0)", opacity: "0" },
        },
        "slow-spin": {
          to: { transform: "rotate(360deg)" },
        },
        scan: {
          "0%, 100%": { transform: "translateY(-20%)", opacity: "0" },
          "18%, 70%": { opacity: "1" },
          "100%": { transform: "translateY(120%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
