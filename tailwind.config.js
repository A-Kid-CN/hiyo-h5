/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          pink: '#FF6B9D',
          purple: '#C44FE2',
          violet: '#7B5FFF',
        },
        dark: {
          DEFAULT: '#0D0D1A',
          lighter: '#1A1A2E',
          card: '#16162A',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FF6B9D 0%, #C44FE2 50%, #7B5FFF 100%)',
        'gradient-hover': 'linear-gradient(135deg, #FF85B1 0%, #D06AE8 50%, #9575FF 100%)',
        'gradient-radial': 'radial-gradient(ellipse at center, #C44FE2 0%, transparent 70%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(196, 79, 226, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(196, 79, 226, 0.8)' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
}
