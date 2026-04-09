/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B7355',
        'primary-hover': '#A0826D',
        'primary-light': '#D4C5B9',
        dark: '#1A3A52',
        'dark-light': '#2C5F8D',
        'bg-main': '#FEFDFB',
        'bg-alt': '#F5F3F0',
        'text-main': '#3D3D3D',
        accent: '#6B9E7F',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'asymmetric': '30px 0 0 30px',
      },
      boxShadow: {
        card: '0 4px 16px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
}
