/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        ced: {
          green: '#009b3a',
          blue: '#003882',  
          light: '#f8f9fa', 
          dark: '#1e293b',
          darker: '#0f172a' 
        }
      }
    },
  },
  plugins: [],
}