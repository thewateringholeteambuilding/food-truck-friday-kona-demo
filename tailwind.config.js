/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bone: "#f5f0e6",
        surface: "#ffffff",
        "surface-raised": "#ffe8a3",
        ink: "#1a1a1a",
        muted: "#555555",
        pop: "#e63946",
        "pop-hover": "#d62b39",
        "pop-subtle": "rgba(230, 57, 70, 0.1)",
        ocean: "#457b9d",
        yellow: "#ffe066",
      },
      fontFamily: {
        heading: ["Space Grotesk", "Arial Black", "sans-serif"],
        body: ["Space Grotesk", "Arial", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      fontSize: {
        hero: "clamp(3rem, 2rem + 6vw, 7rem)",
        h2: "clamp(1.8rem, 1.2rem + 2.5vw, 3rem)",
        h3: "clamp(1.2rem, 1rem + 1vw, 1.6rem)",
      },
      letterSpacing: {
        brutal: "-0.02em",
        wide: "0.05em",
      },
      lineHeight: {
        tight: "1.05",
        reading: "1.6",
      },
      boxShadow: {
        brutal: "4px 4px 0 #1a1a1a",
        "brutal-lg": "6px 6px 0 #1a1a1a",
      },
    },
  },
  plugins: [],
};
