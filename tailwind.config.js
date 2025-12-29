/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'romance-pink': '#F8E8E8',
        'soft-pink': '#F5D7D7',
        'cream': '#FFF8F0',
        'rose': '#E8B4B8',
        'dusty-pink': '#D4A5A9',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'elegant': ['Cormorant Garamond', 'Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}

