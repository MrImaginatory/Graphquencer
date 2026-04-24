/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ps: {
          blue: '#0070cc',
          cyan: '#1eaedb',
          black: '#000000',
          white: '#ffffff',
          ice: '#f5f7fa',
          orange: '#d53b00',
          'orange-active': '#aa2f00',
          charcoal: '#1f1f1f',
          gray: '#6b6b6b',
          mist: '#f3f3f3',
          'link-hover': '#1883fd',
          'link-dark': '#0068bd',
          'link-inverse': '#53b1ff',
          'warning': '#c81b3a',
          'shadow-black': '#121314',
        }
      },
      fontFamily: {
        sst: ['SST', 'Arial', 'Helvetica', 'sans-serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'ps-06': '0 5px 9px 0 rgba(0, 0, 0, 0.06)',
        'ps-08': '0 5px 9px 0 rgba(0, 0, 0, 0.08)',
        'ps-16': '0 5px 9px 0 rgba(0, 0, 0, 0.16)',
        'ps-80': '0 5px 9px 0 rgba(0, 0, 0, 0.8)',
        'ps-blue-ring': '0 0 0 2px #0070cc',
        'ps-focus': '0 0 0 2px #0070cc',
      },
      borderRadius: {
        'ps-2': '2px',
        'ps-3': '3px',
        'ps-6': '6px',
        'ps-12': '12px',
        'ps-13': '13px',
        'ps-19': '19px',
        'ps-20': '20px',
        'ps-24': '24px',
        'ps-36': '36px',
        'ps-48': '48px',
        'ps-pill': '999px',
      },
      transitionDuration: {
        'ps': '180ms',
      },
      spacing: {
        'ps-8': '8px',
        'ps-16': '16px',
        'ps-24': '24px',
        'ps-32': '32px',
        'ps-48': '48px',
        'ps-64': '64px',
        'ps-96': '96px',
      }
    },
  },
  plugins: [],
}

