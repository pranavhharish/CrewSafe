/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#58A0C8',
          600: '#34699A',
          700: '#113F67',
          800: '#0e2d4c',
          900: '#081d2e',
        },
        secondary: '#34699A',
        accent: '#58A0C8',
        dark: '#113F67',
        light: '#f8fafc',
        amber: {
          500: '#f59e0b',
          600: '#d97706',
        },
        success: '#10b981',
        warning: '#f97316',
        danger: '#ef4444',
        neutral: {
          100: '#f3f4f6',
          200: '#e5e7eb',
          500: '#6b7280',
          700: '#374151',
          900: '#111827',
        }
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      spacing: {
        '0.5': '2px',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
      }
    },
  },
  plugins: [],
}
