/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060911',
          900: '#0a0e1a',
          800: '#0f1526',
          700: '#161d34',
          600: '#202a48',
        },
        saffron: {
          400: '#FF9F45',
          500: '#FF9933',
          600: '#E67E22',
        },
        indgreen: {
          400: '#1E9E5A',
          500: '#138808',
          600: '#0C6B37',
        },
        chakra: '#0B2C6B',
        offwhite: '#F5F3EC',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        dev: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        wave: {
          '0%, 100%': { transform: 'skewY(0deg)' },
          '50%': { transform: 'skewY(0.6deg)' },
        },
      },
      animation: {
        'spin-slow': 'spinSlow 40s linear infinite',
        'spin-slower': 'spinSlow 90s linear infinite',
        wave: 'wave 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
