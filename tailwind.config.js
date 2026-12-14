/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080A09',
          secondary: '#101410',
          elevated: '#141A15',
        },
        accent: {
          neon: '#B7FF4A',
          dim: '#88C430',
        },
        text: {
          primary: '#F5F5F0',
          muted: '#858B83',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 28px rgba(183, 255, 74, 0.18)',
        'neon-strong': '0 0 40px rgba(183, 255, 74, 0.28)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
