/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#e8edf5',
          100: '#c5d0e6',
          200: '#9fb0d4',
          300: '#7890c2',
          400: '#5a78b5',
          500: '#3c60a8',
          600: '#1a3a6e',
          700: '#142d57',
          800: '#0d2147',
          900: '#081530',
        },
        accent: {
          400: '#ffb347',
          500: '#f07800',
          600: '#d96a00',
        },
        surface: {
          0:   '#ffffff',
          50:  '#f4f6fa',
          100: '#eaecf3',
          200: '#d8dce8',
          300: '#b0b8cc',
          400: '#8a93ab',
          500: '#6b7386',
          600: '#4f5568',
          700: '#363b4b',
          800: '#1e2035',
          900: '#13152a',
        }
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 4px 16px -2px rgb(0 0 0 / 0.08)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 12px 32px -4px rgb(0 0 0 / 0.14)',
        'modal': '0 24px 64px -12px rgb(0 0 0 / 0.28)',
      },
    },
  },
  plugins: [],
}
