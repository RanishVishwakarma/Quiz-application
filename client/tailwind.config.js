/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#533B7C",
        secondary: "#4e1e76",
      },
    },
  },
  plugins: [],
};
