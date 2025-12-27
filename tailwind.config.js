/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './Screens/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
 theme:{
    extend: {
      colors: {
        primary: '#0A2462',
        secondary: '#ffed4a',
        accent: '#e3342f',
    },
  },
 },
  plugins: [],
};
