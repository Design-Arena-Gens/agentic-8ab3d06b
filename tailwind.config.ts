import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: "#FF5EDF",
          lime: "#B4FF39",
          cyan: "#2AF7FF",
          orange: "#FF7A18",
          violet: "#8D4BFF",
        },
        bone: "#F7F4E9",
        ink: "#0B0D0F",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      dropShadow: {
        brutal: "6px 6px 0px rgba(11, 13, 15, 0.9)",
        neon: [
          "0 0 10px rgba(255, 94, 223, 0.8)",
          "0 0 20px rgba(42, 247, 255, 0.6)",
        ],
      },
      boxShadow: {
        brutal: "8px 8px 0 0 rgba(11, 13, 15, 0.9)",
        glow: "0 0 15px 4px rgba(255, 122, 24, 0.45)",
      },
      backgroundImage: {
        noise:
          "radial-gradient(circle at 20% 20%, rgba(255, 94, 223, 0.15), transparent 40%), radial-gradient(circle at 80% 0%, rgba(180, 255, 57, 0.15), transparent 45%), radial-gradient(circle at 0% 80%, rgba(42, 247, 255, 0.15), transparent 50%)",
      },
      animation: {
        "slow-spin": "spin 20s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "float-sway": "floatSway 6s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
        floatSway: {
          "0%, 100%": { transform: "translateY(0px) rotate(-2deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
