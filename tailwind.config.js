/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,css}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        inkSoft: "#131315",
        copper: "#D98E4A",
        copperSoft: "#E8B383",
        paper: "#F5F3F0",
        line: "#232326",
      },
      fontFamily: {
        serif: ["'Instrument Serif'", "serif"],
        sans: ["'Instrument Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
}
