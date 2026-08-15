module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'scrollbar-thumb': '#d1d5db',
        'scrollbar-thumb-hover': '#e5e7eb',
      },
    },
  },
  variants: {
    scrollbar: ['rounded', 'dark'],
  },
  plugins: [
    require('tailwind-scrollbar'),
  ],
}
