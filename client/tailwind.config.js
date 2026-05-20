/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    //Primary Colors for alliora
    extend: {
      colors: {
        alliora: {
          bg: '#0B0B0F',
          card: '#16161D',
          orange: '#FF6A00',
          muted: '#9CA3AF',
          border: '#27272F',
        },
      },
    },
  },
  plugins: [],
}