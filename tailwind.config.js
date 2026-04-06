/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        gold: {
          DEFAULT: '#f0b429',
          light: '#fcd34d',
          dim: 'rgba(240,180,41,0.12)',
        },
        surface: {
          DEFAULT: '#111114',
          2: '#18181d',
          3: '#1f1f26',
        },
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.3s ease forwards',
        slideIn: 'slideIn 0.25s ease forwards',
      },
    },
  },
  plugins: [],
}
