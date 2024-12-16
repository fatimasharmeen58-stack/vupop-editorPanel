/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.css",
    "./node_modules/tailwind-datepicker-react/dist/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        Norwester: ["Norwester", "sans-serif"],
        League_Spartan: ["League Spartan", "sans-serif"],
      },
      colors: {
        primary: "#FFF528",
        secondary: "#1B1B1C",
        backgroundColor: "#000",
        boxColor: "#313132",
        hightlight: "#EDCDC9",
        inputBg: "#313132",
        sharpGreen: "rgb(0, 255, 0)",
      },
    },
  },
};
