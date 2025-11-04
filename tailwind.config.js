/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'carbon-green': '#22C55E',
        'carbon-blue': '#3B82F6',
        'carbon-orange': '#F97316',
        'carbon-red': '#EF4444',
        'carbon-purple': '#8B5CF6',
        'foot-outline': '#231F20'
      },
      animation: {
        'bounce-soft': 'bounce 1s ease-in-out 3',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}