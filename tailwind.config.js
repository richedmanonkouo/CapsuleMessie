/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0B0F2C",
        nebula: "#171B44",
        nebula2: "#20255A",
        gold: "#D9B26F",
        rose: "#E8A9A6",
        mist: "#8A8FBD",
        paper: "#F6F1E7",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        glow: "0 0 20px 4px rgba(217,178,111,0.55)",
        glowSoft: "0 0 12px 2px rgba(217,178,111,0.35)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.8" },
        },
        pulse_star: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.18)", opacity: "0.85" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        twinkle: "twinkle 3.2s ease-in-out infinite",
        pulse_star: "pulse_star 2.6s ease-in-out infinite",
        rise: "rise 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};
