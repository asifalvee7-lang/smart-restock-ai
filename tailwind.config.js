/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        store: {
          bg: "#F6F7F9",
          surface: "#FFFFFF",
          text: "#1B1F23",
          accent: "#0F9D8A",
          accentSoft: "#E6F5F2",
          sale: "#E5484D",
          line: "#E4E8EC",
          muted: "#5C6670",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
