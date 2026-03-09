/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#6D5AFB',
        accent: '#22D3EE'
      },
      boxShadow: {
        glow: '0 20px 80px rgba(109, 90, 251, 0.35)'
      }
    }
  },
  plugins: []
};
