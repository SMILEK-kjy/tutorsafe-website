/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#fbf7ef",
        cream: "#f3ebdc",
        linen: "#efe1cb",
        coffee: "#7d6044",
        umber: "#4f4237",
        moss: "#6f7d5b",
        sage: "#dbe2cf",
        goldbrown: "#b58a52"
      },
      fontFamily: {
        display: ["Songti SC", "Noto Serif SC", "serif"],
        sans: ["PingFang SC", "Noto Sans SC", "Microsoft YaHei", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(79, 66, 55, 0.12)"
      }
    }
  },
  plugins: []
};
