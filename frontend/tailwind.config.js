/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#101827',
          950: '#101827',
          900: '#192438',
          800: '#253247',
          soft: '#192438',
          card: '#253247',
          elevated: '#2C3B52',
        },
        zinc: {
          50: '#F8FAFC',
          100: '#F8FAFC',
          200: '#E6EDF5',
          300: '#C9D3E0',
          400: '#AAB6C8',
          500: '#8E9DB3',
          600: '#64748B',
          700: '#34445A',
          800: '#253247',
          900: '#192438',
          950: '#101827',
        },
        sky: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#7CBAFF',
          300: '#58A6FF',
          400: '#58A6FF',
          500: '#3B82F6',
        },
        amber: {
          200: '#FFB885',
          300: '#FF9B54',
          400: '#FF9B54',
          500: '#F28638',
        },
        amberWorld: {
          DEFAULT: '#FF9B54',
          soft: 'rgba(255, 155, 84, 0.14)',
          border: 'rgba(255, 155, 84, 0.42)',
        },
        cyanWorld: {
          DEFAULT: '#58A6FF',
          soft: 'rgba(88, 166, 255, 0.14)',
          border: 'rgba(88, 166, 255, 0.42)',
        },
        hairline: '#34445A',
        hairlineStrong: '#435773',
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
