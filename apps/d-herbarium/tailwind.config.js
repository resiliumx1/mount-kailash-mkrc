/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ash: "#E9E6DF",
        paper: "#F1EEE7",
        card: "#F6F4EF",
        ink: { DEFAULT: "#1d2a22", soft: "#3a463e", mute: "#5b665e" },
        canopy: { DEFAULT: "#1F3A2B", deep: "#16291F" },
        moss: "#2F5A3F",
        sulfur: { DEFAULT: "#E3D34A", soft: "#EFE59A" },
        seal: "#A8262B",
        rule: "#c9c4b9",
      },
      fontFamily: {
        display: ["Gloock", "Georgia", "serif"],
        sans: ["'Instrument Sans'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1400px" },
      borderRadius: { tag: "4px" },
    },
  },
  plugins: [],
};
