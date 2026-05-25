/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#4F46E5',
        primaryHover: '#4338CA',
        hero: '#0F0A2E',
        sidebar: '#1E1B4B',
        pageBg: '#F8F7FF',
        cardBorder: '#F0EDFF',
        amber: '#F59E0B',
        success: '#10B981',
        danger: '#EF4444',
        textPrimary: '#1E1B4B',
        textSecondary: '#6B7280',
      },
    },
  },
  plugins: [],
}
