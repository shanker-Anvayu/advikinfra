/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#252525',
        steel: '#64748B',
        concrete: '#E7E5E1',
        charcoal: '#252525',
        sand: '#C96B3C',
        copper: '#A95C38',
        warm: '#F8F7F4',
      },
      boxShadow: {
        soft: '0 12px 26px rgba(37, 37, 37, 0.08)',
      },
      backgroundImage: {
        'hero-grid': 'linear-gradient(rgba(37,37,37,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,37,37,0.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
