export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#05070A",
        panel: "#0B1118",
        cyan: {
          core: "#00E5FF",
          soft: "#00C8FF",
          pale: "#89F7FF",
        },
        text: {
          main: "#EAFDFF",
          muted: "#7DA7B5",
        },
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 22px rgba(0, 229, 255, .38), inset 0 0 18px rgba(0, 229, 255, .12)",
        bloom: "0 0 60px rgba(0, 229, 255, .22)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(0,229,255,.075) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.075) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
