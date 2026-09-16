/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./webviews/**/*.tsx"],
  theme: {
    extend: {
      animation: {
        translatey: "translatey 400ms ease",
      },
      keyframes: {
        translatey: {
          from: {
            transform: "translateY(50px)",
            opacity: 0,
          },
          to: {
            transform: "translateY(0px)",
            opacity: 1,
          },
        },
      },
      colors: {
        primary: "#2F3133",
        secondary: "#44484A",
        tertiary: "#171818",
        quinary: "#212224",
        hover: "rgba(208, 214, 217, .05)",
        senary: "#000",
      },
      textColor: {
        primary: "#FFF",
        secondary: "#C4C9CC",
        tertiary: "#7A8084",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")({ nocompatible: true })],
};
