import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        slate: {
          deep: "#0F172A",
        },
        gold: {
          DEFAULT: "#D4AF37",
          dim: "#8A722A",
          bright: "#F4D976",
        },
        cyan: {
          DEFAULT: "#00D9FF",
          dim: "#0B8AA3",
        },
        bone: "#E9E6DD",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        "glow-gold": "0 0 40px rgba(212,175,55,0.35)",
        "glow-cyan": "0 0 40px rgba(0,217,255,0.35)",
      },
      animation: {
        "flicker": "flicker 4s ease-in-out infinite",
        "drift": "drift 18s ease-in-out infinite",
        "scan": "scan 3s linear infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.85" },
          "50%": { opacity: "0.5" },
          "55%": { opacity: "0.9" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-14px,-22px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
