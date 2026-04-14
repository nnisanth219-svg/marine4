/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // New palette: Deep navy base with teal accent
        deep: '#0F172A',
        'deep-mid': '#1E293B',
        'deep-light': '#334155',
        surface: '#475569',
        mist: '#94A3B8',
        pearl: '#F1F5F9',
        teal: '#14B8A6',
        'teal-dim': '#0D9488',
        'teal-glow': '#5EEAD4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      fontSize: {
        '10': '10px',
        '11': '11px',
        '13': '13px',
      },
    },
  },
  plugins: [],
}