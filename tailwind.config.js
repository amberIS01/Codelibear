/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep navy — balance figures, selected states, primary text accents
        navy: {
          DEFAULT: '#1B2559',
          deep: '#141B41',
          600: '#283891',
        },
        // Medium blue — incoming-transfer icons, links
        brand: {
          DEFAULT: '#3A4ECA',
          light: '#4F63E0',
        },
        // Purple accent — outgoing-transfer icons, highlights
        accent: {
          DEFAULT: '#8B7FE8',
          light: '#A78BFA',
        },
        // Neutral surfaces / text
        ink: '#1F2024',
        muted: '#9296A1',
        surface: '#F4F4F6',
        positive: '#16A34A',
        negative: '#EF4444',

        // --- Landing site palette ---
        // Page darks (deep navy-black)
        night: {
          DEFAULT: '#070A12',
          950: '#05070E',
          900: '#0A0F1C',
          800: '#0F1525',
          700: '#1A2236',
          border: '#1E2740',
        },
        // Bright blue accent (links, CTAs, checks, glow)
        electric: {
          DEFAULT: '#2E7CF6',
          bright: '#3B8BFF',
          glow: '#1E6BFF',
          cyan: '#22B8FF',
        },
        // Light "digital banking" section
        frost: {
          DEFAULT: '#EAF1FB',
          50: '#F4F8FF',
          100: '#E6EEFB',
          ink: '#1B2230',
          muted: '#5B6678',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        site: '1200px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        card: '0 18px 40px -20px rgba(20, 27, 65, 0.25)',
        phone: '0 40px 80px -30px rgba(20, 27, 65, 0.45)',
        nav: '0 -8px 30px -20px rgba(20, 27, 65, 0.35)',
      },
    },
  },
  plugins: [],
}
