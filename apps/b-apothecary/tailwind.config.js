/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBF9F6",
        cream: "#F4EFEA",
        sand: "#ece6de",
        line: "#e6e0d8",
        deep: "#193325",
        leaf: "#3D715D",
        moss: "#3b5446",
        muted: "#536b5d",
        mist: "#C8C9D1",
      },
      fontFamily: {
        sans: ["Jost", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1360px" },
      borderRadius: { "4xl": "2rem" },
      transitionTimingFunction: { spring: "cubic-bezier(.2,.7,.2,1)" },
    },
  },
  plugins: [],
};
