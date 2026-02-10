/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  daisyui: {
    themes: [
     {
      light: {
        ...require("daisyui/src/theming/themes")["[data-theme=light]"],
        "primary": "#222658",
        "secondary": "#EA531B"
      }
     },
     ],
  },
  plugins: [require("@tailwindcss/typography"), require("daisyui")],
  
}