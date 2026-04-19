import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        surface: "#18181b",
        surfaceAlt: "#27272a",
        line: "rgba(255, 255, 255, 0.08)",
        text: "#fafafa",
        muted: "#a1a1aa",
        accent: "#a8ff00",
        accentSoft: "rgba(168, 255, 0, 0.08)",
        highlight: "#7acc00"
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.5), 0 8px 24px rgba(0,0,0,0.4)",
        cardHover: "0 4px 12px rgba(168,255,0,0.08), 0 20px 48px rgba(0,0,0,0.6)",
        nav: "0 2px 16px rgba(0,0,0,0.6)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.6", transform: "scaleX(0.92)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        },
        glowShift: {
          "0%, 100%": { filter: "drop-shadow(0 0 8px rgba(22,163,74,0.25))" },
          "50%": { filter: "drop-shadow(0 0 16px rgba(34,197,94,0.4))" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-12px,0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseLine: "pulseLine 3.4s ease-in-out infinite",
        glowShift: "glowShift 3.6s ease-in-out infinite",
        drift: "drift 7s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
