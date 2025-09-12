/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gray' : '#AFAFAF',
        'grayish-orange' : '#FBF0DA',
        'grayish-cyan': '#657c7c',
        'gray-light':'#eee',
      }
    },
    
  },
  plugins: [],
}
