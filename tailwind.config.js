/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF7F0',
        blush: '#FFE3E3',
        rose: '#FF8FA3',
        rosedeep: '#E85D75',
        turquoise: '#3AAFA9',
        turqdeep: '#2B7A78',
        sand: '#F6E3C5',
        ink: '#3D2C2E',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(232, 93, 117, 0.35)',
        card: '0 8px 24px -10px rgba(61, 44, 46, 0.25)',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-8px)' },
          '40%, 80%': { transform: 'translateX(8px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        shake: 'shake 0.4s ease-in-out',
        pop: 'pop 0.25s ease-out',
      },
    },
  },
  plugins: [],
}
