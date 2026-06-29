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
          50:  '#e8eef5',
          100: '#c5d4e6',
          200: '#9fb8d5',
          300: '#789bc4',
          400: '#5a85b8',
          500: '#3c6fac',
          600: '#2f5f96',
          700: '#1e3a5f',
          800: '#162d4a',
          900: '#0e1f35',
        },
        accent: {
          400: '#f5a623',
          500: '#e8950f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}