/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#142B4A',
          light: '#1E3D68',
          dark: '#0E1F36',
        },
        secondary: {
          DEFAULT: '#356AE6',
          light: '#5B87ED',
          dark: '#2553C2',
        },
        accent: {
          DEFAULT: '#F4B942',
          light: '#F8CE76',
        },
        surface: '#F7F9FC',
        card: '#FFFFFF',
        ink: '#172337',
        muted: '#64748B',
        success: '#16A34A',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Telugu', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'system-ui', 'sans-serif'],
        telugu: ['Noto Sans Telugu', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(20, 43, 74, 0.06), 0 2px 8px -2px rgba(20, 43, 74, 0.04)',
        card: '0 1px 3px rgba(20, 43, 74, 0.06), 0 8px 24px -4px rgba(20, 43, 74, 0.06)',
      },
    },
  },
  plugins: [],
};
