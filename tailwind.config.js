/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#141414", // Letterboxd-ish dark
        surface: "#1f2226", // Slightly lighter for cards
        primary: "#ff8c00", // Beer amber/orange
        secondary: "#445566", // Muted blue-grey
        text: "#eef1f5",
        muted: "#9ab",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // We'll need to import Inter or use system fonts
      }
    },
  },
  plugins: [],
}
