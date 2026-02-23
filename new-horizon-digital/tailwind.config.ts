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
        bg: {
          primary: "#0A0A0D",
          secondary: "#131216",
          elevated: "#1C1A22",
        },
        text: {
          primary: "#F5F0EB",
          secondary: "#9A958E",
        },
        accent: {
          DEFAULT: "#F59E0B",
          glow: "rgba(245, 158, 11, 0.18)",
          coral: "#C7533B",
          "coral-light": "#E87040",
        },
        success: "#22C55E",
        danger: "#EF4444",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "hero-desktop": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "hero-mobile": ["2rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "section": ["2.75rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        "section-mobile": ["1.625rem", { lineHeight: "1.25" }],
        "subhead": ["1.5rem", { lineHeight: "1.4" }],
        "body": ["1rem", { lineHeight: "1.65" }],
        "body-lg": ["1.125rem", { lineHeight: "1.65" }],
        "label": ["0.75rem", { letterSpacing: "0.08em" }],
        "label-sm": ["0.6875rem", { letterSpacing: "0.1em" }],
      },
      spacing: {
        "section-y": "7.5rem",
        "section-y-mobile": "3.5rem",
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        pill: "9999px",
        card: "0.75rem",
        "card-lg": "1rem",
      },
      boxShadow: {
        glow: "0 0 40px rgba(245, 158, 11, 0.15)",
        "glow-lg": "0 0 60px rgba(245, 158, 11, 0.2)",
        card: "0 4px 24px rgba(0,0,0,0.2)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "float": "float 8s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(245, 158, 11, 0.25)" },
          "50%": { boxShadow: "0 0 40px rgba(245, 158, 11, 0.4)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      backdropBlur: {
        nav: "12px",
      },
    },
  },
  plugins: [],
};
export default config;
