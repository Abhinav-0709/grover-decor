/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This line is key
  ],
  theme: {
    extend: {
      colors: {
        'beige': '#f5f0e8', // Our warm background color
        'dark-charcoal': '#333333', // Our primary text color
      },
      fontFamily: {
        'sans': ['Manrope', 'sans-serif'], // Sets Manrope as the default sans-serif
        'serif': ['Playfair Display', 'serif'], // Sets Playfair Display as the serif
      },
    }
  },
  plugins: [],
}