/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js,liquid,njk,md}",
    "./.eleventy.js",
    "./src/assets/css/**/*.css"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D9488', // Teal-600
          light: '#99F6E4',  // Teal-200
          dark: '#115E59'    // Teal-800
        },
        secondary: {
          DEFAULT: '#F59E0B', // Amber-500
          light: '#FEF3C7',  // Amber-100
          dark: '#B45309'    // Amber-700
        },
        accent: {
          DEFAULT: '#EC4899', // Pink-500
          light: '#FBCFE8',  // Pink-200
          dark: '#9D174D'    // Pink-800
        },
        neutral: { // Reverting to nested structure
          lightest: '#F8FAFC', // Slate-50
          light: '#F1F5F9',   // Slate-100
          DEFAULT: '#64748B', // Slate-500
          dark: '#334155',    // Slate-700
          darkest: '#0F172A'  // Slate-900
        }
      },
      fontFamily: {
        'sans': ['"Inter"', 'system-ui', 'sans-serif'],
        'display': ['"Montserrat"', 'Georgia', 'serif'],
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
