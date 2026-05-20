/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c2d4ff',
          300: '#93b4ff',
          400: '#6090ff',
          500: '#3a6dff',
          600: '#1f4eeb',
          700: '#163cd8',
          800: '#1832af',
          900: '#1a2f8a',
          950: '#111d5c',
        },
        accent: {
          50: '#fff4f0',
          100: '#ffe5d9',
          200: '#ffc7af',
          300: '#ff9f76',
          400: '#ff6e3c',
          500: '#ff4d17',
          600: '#f03000',
          700: '#c72500',
          800: '#a22207',
          900: '#85210d',
          950: '#480e03',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'glow-brand': '0 0 20px rgba(58, 109, 255, 0.3)',
        'glow-accent': '0 0 20px rgba(255, 77, 23, 0.3)',
      },
    },
  },
  plugins: [],
}
