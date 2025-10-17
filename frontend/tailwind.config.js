/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'breathe-in': 'breatheIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'breathe-out': 'breatheOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'breathe-hold': 'breatheHold 0.1s ease-in-out infinite alternate',
      },
      keyframes: {
        breatheIn: {
          '0%': { transform: 'scale(0.6)', opacity: '0.8' },
          '100%': { transform: 'scale(1.0)', opacity: '1' },
        },
        breatheOut: {
          '0%': { transform: 'scale(1.0)', opacity: '1' },
          '100%': { transform: 'scale(0.6)', opacity: '0.8' },
        },
        breatheHold: {
          '0%': { opacity: '0.8' },
          '100%': { opacity: '1' },
        },
      },
      colors: {
        energy: {
          50: '#fef3c7',
          100: '#fde68a',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        relaxation: {
          50: '#ecfeff',
          100: '#cffafe',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
        },
        sleep: {
          50: '#f3e8ff',
          100: '#e9d5ff',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        focus: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        balance: {
          50: '#fafaf9',
          100: '#f5f5f4',
          500: '#a8a29e',
          600: '#78716c',
          700: '#57534e',
        },
      },
    },
  },
  plugins: [],
}
