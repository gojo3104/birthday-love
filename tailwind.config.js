/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      animation: {
        slideIn: "slideIn 0.7s ease forwards",
        heartPulse: "heartPulse 3.5s ease-in-out infinite",
        candleGlow: "candleGlow 3s ease-in-out infinite",
      },
      keyframes: {
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(80px) scale(0.95)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1)" },
        },
        heartPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.3" },
          "50%": { transform: "scale(1.15)", opacity: "0.6" },
        },
        candleGlow: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.45" },
        },
      },
    },
  },
  plugins: [],
};
