/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace']
      },
      colors: {
        primary: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d'
        },
        pink: {
          50:  '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843'
        },
        neutral: {
          0:   '#ffffff',
          50:  '#f8fafc',
          100: '#f1f5f9',
          150: '#eef2f7',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a'
        }
      },
      animation: {
        'fade-in':     'fadeIn 0.7s ease-out forwards',
        'slide-up':    'slideUp 0.7s ease-out forwards',
        'slide-left':  'slideLeft 0.7s ease-out forwards',
        'slide-right': 'slideRight 0.7s ease-out forwards',
        'float':       'float 6s ease-in-out infinite',
        'pulse-slow':  'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow':   'spin 10s linear infinite',
        'marquee':     'marquee 28s linear infinite',
        'shimmer':     'shimmer 2.5s ease-in-out infinite',
        'bounce-x':    'bounceX 1.2s ease-in-out infinite',
        'scale-in':    'scaleIn 0.5s ease-out forwards'
      },
      keyframes: {
        fadeIn:     { '0%': { opacity: '0' },                                              '100%': { opacity: '1' } },
        slideUp:    { '0%': { opacity: '0', transform: 'translateY(40px)' },               '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideLeft:  { '0%': { opacity: '0', transform: 'translateX(50px)' },               '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideRight: { '0%': { opacity: '0', transform: 'translateX(-50px)' },              '100%': { opacity: '1', transform: 'translateX(0)' } },
        float:      { '0%,100%': { transform: 'translateY(0)' },                           '50%': { transform: 'translateY(-18px)' } },
        marquee:    { '0%': { transform: 'translateX(0)' },                                '100%': { transform: 'translateX(-50%)' } },
        shimmer:    { '0%': { backgroundPosition: '-400px 0' },                            '100%': { backgroundPosition: '400px 0' } },
        bounceX:    { '0%,100%': { transform: 'translateX(0)' },                           '50%': { transform: 'translateX(6px)' } },
        scaleIn:    { '0%': { opacity: '0', transform: 'scale(0.85)' },                    '100%': { opacity: '1', transform: 'scale(1)' } }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'dots-green': "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.5' fill='%2322c55e' fill-opacity='0.10'/%3E%3C/svg%3E\")",
        'grid-light': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0V0zm0 39h40v1H0V39zm1 0V0h1v40H1zm38 0V0h1v40h-1z' fill='%2322c55e' fill-opacity='0.06'/%3E%3C/svg%3E\")"
      }
    }
  },
  plugins: []
}
