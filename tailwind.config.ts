import type { Config } from 'tailwindcss';

// Bảng màu đồng bộ với app mobile (constants/theme.ts).
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#D13A2F', // danger — màu nhấn chính của app
          dark: '#B02A20',
          light: '#F6685E',
        },
        accent: '#185FA5',
        success: '#0F6E56',
        ink: '#111111',
        subtle: '#666666',
        muted: '#999999',
        surface: '#F7F7F5',
        line: '#E5E5E2',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
