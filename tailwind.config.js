/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        signal: "#ff5a1f",
        ink: "#111111",
        paper: "#f7f7f3",
        line: "#d8d8d2",
      },
      fontFamily: {
        sans: ["Arial", '"PingFang SC"', '"Microsoft YaHei"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
