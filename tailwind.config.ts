import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base dark theme colors
        background: "#0a0e1a",
        surface: {
          DEFAULT: "#0f1629",
          light: "#1a2744",
          lighter: "#243352",
        },
        // Region colors
        apac: {
          DEFAULT: "#06b6d4",
          light: "#22d3ee",
          dark: "#0891b2",
          bg: "rgba(6, 182, 212, 0.1)",
        },
        emea: {
          DEFAULT: "#a855f7",
          light: "#c084fc",
          dark: "#9333ea",
          bg: "rgba(168, 85, 247, 0.1)",
        },
        amer: {
          DEFAULT: "#3b82f6",
          light: "#60a5fa",
          dark: "#2563eb",
          bg: "rgba(59, 130, 246, 0.1)",
        },
        // Accent colors
        accent: {
          pink: "#ec4899",
          red: "#ef4444",
        },
        // Text colors
        text: {
          primary: "#f1f5f9",
          secondary: "#94a3b8",
          muted: "#64748b",
        },
        // Border colors
        border: {
          DEFAULT: "#1e293b",
          light: "#334155",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "btn-primary": "linear-gradient(135deg, #ec4899 0%, #ef4444 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(6, 182, 212, 0.3)",
        "glow-purple": "0 0 20px rgba(168, 85, 247, 0.3)",
        "glow-blue": "0 0 20px rgba(59, 130, 246, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;

