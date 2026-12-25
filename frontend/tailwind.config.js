/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#09090B',
          soft: '#101013',
          card: '#131317',
          elevated: '#18181D',
        },
        amberWorld: {
          DEFAULT: '#D9A441',
          soft: 'rgba(217, 164, 65, 0.14)',
          border: 'rgba(217, 164, 65, 0.35)',
        },
        cyanWorld: {
          DEFAULT: '#58B4D1',
          soft: 'rgba(88, 180, 209, 0.14)',
          border: 'rgba(88, 180, 209, 0.35)',
        },
        hairline: 'rgba(255, 255, 255, 0.09)',
        hairlineStrong: 'rgba(255, 255, 255, 0.18)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.03em',
        widestMono: '0.18em',
      },
    },
  },
  plugins: [],
};
