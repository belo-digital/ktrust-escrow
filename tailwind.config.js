
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ktrust: {
          green: '#0D4D3A', // Primary: Deep forest green
          gold: '#D4A853',  // Secondary: Gold/Amber
          teal: '#0891B2',  // Accent: Teal
          bg: '#FAFAF9',    // Background: Off-white
          dark: '#1C1C1C',  // Dark: Rich charcoal
          light: '#F5F5F4', // Light gray for cards
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'kenyan-pattern': "repeating-linear-gradient(45deg, #0D4D3A 0, #0D4D3A 10px, transparent 10px, transparent 20px), repeating-linear-gradient(-45deg, #D4A853 0, #D4A853 10px, transparent 10px, transparent 20px)",
      }
    },
  },
  plugins: [],
}
