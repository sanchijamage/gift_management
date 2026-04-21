/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pastelPink: '#F8C8DC',
        pastelLavender: '#E6E6FA',
        pastelBeige: '#F5F0E6',
        deepPlum: '#4B2840',
      },
      borderRadius: {
        'xl': '12px',
      },
      boxShadow: {
        soft: '0 10px 25px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};

