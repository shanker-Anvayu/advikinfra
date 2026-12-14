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
        sand: '#EA580C',
        copper: '#C2410C',
        warm: '#F8F7F4',
        ember: '#EA580C',
        obsidian: '#05070B',
        ink: '#050505',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      boxShadow: {
        soft: '0 12px 26px rgba(37, 37, 37, 0.08)',
      },
      backgroundImage: {
        'blueprint': 'linear-gradient(rgba(234,88,12,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(234,88,12,0.09) 1px, transparent 1px)',
        'hero-grid': 'linear-gradient(rgba(37,37,37,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,37,37,0.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
