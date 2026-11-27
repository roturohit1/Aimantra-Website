/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // Brand palette (additive). Use these instead of one-off hex values.
      colors: {
        brand: {
          50: "#EEF6FC",
          100: "#D6EAF7",
          200: "#ADD4EF",
          300: "#7BB9E3",
          400: "#3F95CF",
          500: "#0876BD",
          600: "#06639A",
          700: "#0A4B77",
          800: "#083A5C",
          900: "#062A43",
          sky: "#087FD2",
          violet: "#EF202B",
          DEFAULT: "#0876BD",
        },
        accent: {
          50: "#FEF2F2",
          500: "#EF202B",
          600: "#C81A23",
          700: "#A0151C",
          DEFAULT: "#EF202B",
        },
        ink: {
          DEFAULT: "#0B1224",
          soft: "#1E293B",
          muted: "#475569",
          subtle: "#64748B",
        },
        surface: {
          DEFAULT: "#F7F8FB",
          card: "#FFFFFF",
          line: "#E6EAF1",
        },
      },
      maxWidth: {
        site: "1200px",
      },
      borderRadius: {
        card: "1.25rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.05)",
        card: "0 1px 2px rgba(15,23,42,0.04), 0 12px 32px rgba(15,23,42,0.07)",
        lift: "0 2px 4px rgba(15,23,42,0.05), 0 24px 48px rgba(15,23,42,0.10)",
        glow: "0 10px 28px -8px rgba(14,107,168,0.55)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "rotate-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "bounce-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "slide-in-left": "slide-in-left 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "slide-in-right": "slide-in-right 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "rotate-slow": "rotate-slow 40s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "bounce-slow": "bounce-slow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
