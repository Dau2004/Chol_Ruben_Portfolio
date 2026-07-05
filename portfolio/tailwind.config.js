/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        red: {
          deep: '#B91C1C',
          bright: '#DC2626',
          muted: '#991B1B',
        },
        offwhite: '#F5F5F0',
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
}
