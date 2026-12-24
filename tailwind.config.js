/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: '#F8FAFC',
        charcoal: {
          900: '#0F141A',
          800: '#1E293B',
        },
        signal: {
          600: '#DC2626',
          700: '#B91C1C',
          50: '#FEF2F2',
          100: '#FEE2E2',
        },
        silver: {
          200: '#E2E8F0',
          500: '#64748B',
        },
        status: {
          green: '#16A34A',
          amber: '#D97706',
        },
      },
    },
  },
  plugins: [],
}
