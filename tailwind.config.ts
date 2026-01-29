import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6c5ce7',
        'primary-dark': '#5f4fd1',
        accent: '#00b894',
        'accent-dark': '#00a383',
        'bg-gradient-1': '#667eea',
        'bg-gradient-2': '#764ba2',
        danger: '#ff7675',
        'card-bg': '#ffffff',
        'text-dark': '#2d3436',
        'text-light': '#636e72',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'fade-in-down': 'fadeInDown 0.8s ease',
        'fade-in-up': 'fadeInUp 0.8s ease',
        'spin-slow': 'spin 1s linear infinite',
        'pulse-ring': 'pulse 2s infinite',
        'card-entrance': 'cardEntrance 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
      keyframes: {
        fadeInDown: {
          'from': { opacity: '0', transform: 'translateY(-20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        cardEntrance: {
          '0%': { opacity: '0', transform: 'scale(0.9) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
