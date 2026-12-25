/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm Creative Editorial Palette
        paper: '#F4F0EA',
        linen: '#E8E2D9',
        surface: '#FFFFFF',
        ink: '#252525',
        muted: '#77716B',
        subtle: '#77716B',
        accent: {
          DEFAULT: '#E8794F',
          dark: '#D46238',
          soft: 'rgba(232, 121, 79, 0.12)',
        },
        slateEd: {
          DEFAULT: '#526D82',
          dark: '#3E5566',
          soft: 'rgba(82, 109, 130, 0.12)',
        },
        rule: '#D8D1C8',
        btnHover: '#D46238',

        // Compatibility aliases so Admin & shared components stay cohesive
        frame: '#252525',
        obsidian: {
          DEFAULT: '#F4F0EA',
          950: '#F4F0EA',
          900: '#E8E2D9',
          800: '#FFFFFF',
          soft: '#E8E2D9',
          card: '#FFFFFF',
          elevated: '#FAF8F5',
        },
        zinc: {
          50: '#252525',
          100: '#252525',
          200: '#35312E',
          300: '#4F4944',
          400: '#77716B',
          500: '#77716B',
          600: '#8E8780',
          700: '#D8D1C8',
          800: '#E8E2D9',
          900: '#F4F0EA',
          950: '#FFFFFF',
        },
        sky: {
          50: '#EEF2F5',
          100: '#DDE5EC',
          200: '#526D82',
          300: '#526D82',
          400: '#526D82',
          500: '#3E5566',
        },
        amber: {
          200: '#F3B094',
          300: '#E8794F',
          400: '#E8794F',
          500: '#D46238',
        },
        emerald: {
          200: '#2E6B55',
          300: '#2E6B55',
          400: '#3D8369',
        },
        red: {
          200: '#A63A32',
          300: '#B23E35',
          400: '#C0483F',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        widestMono: '0.18em',
      },
      boxShadow: {
        editorial: '0 22px 48px -28px rgba(37, 37, 37, 0.24)',
        editorialSoft: '0 10px 28px -18px rgba(37, 37, 37, 0.14)',
      },
    },
  },
  plugins: [],
};
