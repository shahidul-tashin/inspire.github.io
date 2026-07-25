import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F2EEE3',
        ink: '#16241F',
        board: '#1F3B2E',
        'board-light': '#2A4C3B',
        chalk: '#F4F1E6',
        gold: '#D4A017',
        'gold-soft': '#E8C567',
        brick: '#A63D2F',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'chalk-noise': "radial-gradient(rgba(244,241,230,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        'chalk-grid': '4px 4px',
      },
    },
  },
  daisyui: {
    themes: [
      {
        prottasha: {
          primary: '#1F3B2E',
          'primary-content': '#F4F1E6',
          secondary: '#D4A017',
          'secondary-content': '#16241F',
          accent: '#A63D2F',
          neutral: '#16241F',
          'base-100': '#F2EEE3',
          info: '#2A3F54',
          success: '#2F6B4F',
          warning: '#D4A017',
          error: '#A63D2F',
        },
      },
    ],
  },
  plugins: [daisyui],
}
