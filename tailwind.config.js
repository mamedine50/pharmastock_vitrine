/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        serif: ['Fraunces', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      colors: {
        'pharma-green-500': '#10B981',
        'pharma-green-700': '#065F46',
        'pharma-green-100': '#D1FAE5',
        terracotta: '#E07856',
        sand: '#F5E6D3',
        'sand-dark': '#E8D4B8',
        navy: '#1E3A5F',
        ink: '#0F172A',
        paper: '#FAFAF7',
        edge: '#E5E0D5',
      },
      boxShadow: {
        'mockup': '0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(229, 224, 213, 0.5)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out',
      },
    },
  },
  plugins: [],
};
