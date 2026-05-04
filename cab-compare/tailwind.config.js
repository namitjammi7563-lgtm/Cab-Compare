/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#0A0A0A",
          soft: "#1A1A1A",
          muted: "#2D2D2D",
        },
        paper: {
          DEFAULT: "#FAFAF8",
          soft: "#F4F4F0",
          muted: "#EAEAE6",
        },
        accent: {
          DEFAULT: "#00C37A",
          dark: "#009A60",
          light: "#33D494",
          glow: "rgba(0, 195, 122, 0.15)",
        },
        warn: "#F59E0B",
        danger: "#EF4444",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.06)",
        "card-hover": "0 2px 8px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.1)",
        glow: "0 0 0 2px rgba(0, 195, 122, 0.3), 0 8px 32px rgba(0, 195, 122, 0.15)",
        "glow-lg": "0 0 0 3px rgba(0, 195, 122, 0.4), 0 16px 48px rgba(0, 195, 122, 0.2)",
        "inner-soft": "inset 0 1px 3px rgba(0,0,0,0.06)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pulse-price": "pulsePrice 2s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite",
        "bounce-in": "bounceIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        tick: "tick 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        pulsePrice: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.6 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bounceIn: {
          "0%": { opacity: 0, transform: "scale(0.8)" },
          "60%": { transform: "scale(1.05)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
        tick: {
          from: { transform: "scale(0.5)", opacity: 0 },
          to: { transform: "scale(1)", opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
