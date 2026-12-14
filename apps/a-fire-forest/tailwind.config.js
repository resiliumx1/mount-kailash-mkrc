/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#0d120e",
        night2: "#111711",
        moss: "#161d17",
        moss2: "#1d2a1f",
        hover: "#1f2a20",
        line: "#2b332c",
        line2: "#3a433b",
        cream: "#F4EFEA",
        soft: "#e5ddd2",
        body: "#cfc7bc",
        body2: "#d2cabd",
        ash: "#a9a196",
        stone: "#8f897f",
        ember: "#E8A36B",
        flame: "#FFC58F",
        coal: "#1a120b",
        char: "#2a1d13",
        leaf: "#3D715D",
      },
      fontFamily: { sans: ["Jost", "system-ui", "sans-serif"] },
      maxWidth: { site: "1360px" },
      transitionTimingFunction: { soft: "cubic-bezier(.2,.7,.2,1)" },
    },
  },
  plugins: [],
};
