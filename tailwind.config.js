/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Papel recortado: camadas de azul-noite, uma folha clara para a hanukiá.
        night: '#0d1230',
        arch: {
          1: '#141c52',
          2: '#1b2a74',
          3: '#26409a',
          4: '#3157bd',
        },
        paper: {
          DEFAULT: '#e6edf9',
          dim: '#a9b9e0',
        },
        ink: '#0d1230',
        flame: {
          outer: '#ff7a1a',
          middle: '#ffb52e',
          inner: '#fff0b8',
        },
      },
      fontFamily: {
        display: ['"Frank Ruhl Libre"', 'serif'],
        sans: ['Assistant', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        flicker: {
          '0%, 100%': { transform: 'scaleY(1) rotate(0deg)' },
          '30%': { transform: 'scaleY(1.07) rotate(-1.5deg)' },
          '60%': { transform: 'scaleY(0.94) rotate(1deg)' },
          '80%': { transform: 'scaleY(1.04) rotate(-0.5deg)' },
        },
        kindle: {
          '0%': { transform: 'scale(0.2)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
      },
      animation: {
        flicker: 'flicker 2.6s ease-in-out infinite',
        kindle: 'kindle 700ms cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
}
