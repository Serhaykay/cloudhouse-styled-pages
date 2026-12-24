/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#35187A',
        ink: '#000000',
        mist: '#F5F5F5',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Montserrat', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        ui: ['Figtree', 'sans-serif'],
      },
      keyframes: {
        ring: { '0%': { opacity: '0.7', transform: 'scale(1)' }, '70%,100%': { opacity: '0', transform: 'scale(1.1, 1.35)' } },
        confirm: { '0%,100%': { transform: 'scale(1)' }, '40%': { transform: 'scale(1.05)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        flow: { to: { strokeDashoffset: '-24' } },
        fill: { '0%': { transform: 'scaleX(0)' }, '45%,100%': { transform: 'scaleX(1)' } },
        pop: { '0%,10%': { opacity: '0', transform: 'translateY(6px)' }, '20%,90%': { opacity: '1', transform: 'translateY(0)' }, '100%': { opacity: '0' } },
        swap: { '0%,40%': { transform: 'translateY(0)' }, '50%,90%': { transform: 'translateY(calc(100% + 8px))' }, '100%': { transform: 'translateY(0)' } },
        swapUp: { '0%,40%': { transform: 'translateY(0)' }, '50%,90%': { transform: 'translateY(calc(-100% - 8px))' }, '100%': { transform: 'translateY(0)' } },
      },
      animation: {
        ring: 'ring 2.2s ease-out infinite',
        confirm: 'confirm 0.6s ease-in-out 2',
        marquee: 'marquee 40s linear infinite',
        'marquee-slow': 'marquee 70s linear infinite',
        float: 'float 5s ease-in-out infinite',
        flow: 'flow 1s linear infinite',
        fill: 'fill 3.5s ease-out infinite',
        pop: 'pop 5s ease-out infinite both',
        swap: 'swap 6s ease-in-out infinite',
        'swap-up': 'swapUp 6s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/line-clamp')],
}