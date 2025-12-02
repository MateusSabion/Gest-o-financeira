/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}', './src/index.html'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0b2545', // azul marinho principal
          light: '#1e3a8a',   // azul intermediário
          dark: '#07122a',    // azul bem escuro
          gradientStart: '#0b2545',
          gradientMid: '#1e3a8a',
          gradientEnd: '#3b82f6',
        },
        // Cores semânticas alinhadas ao tema azul
        success: {
          DEFAULT: '#16a34a',
          light: '#22c55e',
          dark: '#166534',
        },
        warning: {
          DEFAULT: '#f59e0b',
          light: '#fbbf24',
          dark: '#b45309',
        },
        danger: {
          DEFAULT: '#dc2626',
          light: '#ef4444',
          dark: '#991b1b',
        },
        info: {
          DEFAULT: '#3b82f6',
          light: '#60a5fa',
          dark: '#1e40af',
        },
        neutral: {
          light: '#f5f7fb',   // quase branco com leve azul
          DEFAULT: '#94a3b8', // cinza azulado
          dark: '#0f1724',    // quase preto com tom azul
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(90deg, #0b2545 0%, #1e3a8a 50%, #3b82f6 100%)',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        gradient: 'gradient 8s ease infinite',
      },
    },
  },

  plugins: [],
  darkMode: 'class',
};
