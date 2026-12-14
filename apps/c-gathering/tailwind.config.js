/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: { DEFAULT: "#193325", deep: "#0f2318", night: "#0b1a12", leaf: "#3D715D", soft: "#24432f" },
        gold: { DEFAULT: "#E9C27A", deep: "#c99b45", pale: "#f3dcae" },
        cream: { DEFAULT: "#F4EFEA", warm: "#EDE5D8", card: "#F8F4EE" },
        mist: { DEFAULT: "#d7e2da", dim: "#c9d6ce", line: "rgba(244,239,234,0.22)" },
        ink: { DEFAULT: "#1b241e", soft: "#3b5446", mute: "#5d6f63" },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ["Jost", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1400px" },
      borderRadius: { photo: "8px" },
    },
  },
  plugins: [],
};
