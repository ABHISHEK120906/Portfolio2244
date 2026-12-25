/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Exact Monochrome Editorial Colour System
        frame: '#111111',
        paper: '#F7F7F5',
        linen: '#F2F2F0',
        surface: '#FFFFFF',
        ink: '#171717',
        muted: '#666666',
        subtle: '#999999',
        rule: '#E5E5E5',
        btnHover: '#444444',

        accent: {
          DEFAULT: '#171717',
          dark: '#444444',
          soft: 'rgba(23, 23, 23, 0.06)',
        },
        slateEd: {
          DEFAULT: '#666666',
          dark: '#171717',
          soft: 'rgba(102, 102, 102, 0.08)',
        },

        // Monochrome compatibility tokens (keeps Admin & shared components visually identical)
        obsidian: {
          DEFAULT: '#F7F7F5',
          950: '#F7F7F5',
          900: '#F2F2F0',
          800: '#FFFFFF',
          soft: '#F2F2F0',
          card: '#FFFFFF',
          elevated: '#F2F2F0',
        },
        zinc: {
          50: '#171717',
          100: '#171717',
          200: '#222222',
          300: '#333333',
          400: '#666666',
          500: '#666666',
          600: '#999999',
          700: '#E5E5E5',
          800: '#F2F2F0',
          900: '#F7F7F5',
          950: '#FFFFFF',
        },
        sky: {
          50: '#F7F7F5',
          100: '#F2F2F0',
          200: '#444444',
          300: '#171717',
          400: '#171717',
          500: '#111111',
        },
        amber: {
          200: '#444444',
          300: '#171717',
          400: '#171717',
          500: '#111111',
        },
        emerald: {
          200: '#171717',
          300: '#171717',
          400: '#444444',
        },
        red: {
          200: '#171717',
          300: '#171717',
          400: '#444444',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.04em',
        widestMono: '0.18em',
      },
      boxShadow: {
        editorial: '0 18px 40px -28px rgba(0, 0, 0, 0.28)',
        editorialSoft: '0 8px 24px -18px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
};
