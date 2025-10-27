/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "Screens/**/*.{js,jsx,ts,tsx}",
   ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: { 
      fontFamily: {
        montserrat: ["Montserrat-Regular"],
        "montserrat-bold": ["Montserrat-Bold"],
      },
      colors: {
        'cream-50': '#FAF7F0',
        'dark-red': '#8B1538',
      },
    },
  },
  plugins: [],
}