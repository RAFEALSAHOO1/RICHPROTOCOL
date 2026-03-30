/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold:        '#FFD700',
        'gold-dim':  '#B8960C',
        'gold-mute': '#3D3000',
        'gold-pale': '#FFF176',
        surface:     '#0A0A0A',
        'surface-2': '#0F0F0F',
        panel:       '#151515',
        border:      '#1E1E1E',
        'border-2':  '#2A2A2A',
        'dim-1':     '#AAAAAA',
        'dim-2':     '#666666',
        'dim-3':     '#333333',
      },
      fontFamily: {
        heading: ['Rosnoc', 'var(--font-bebas)', 'Impact', 'sans-serif'],
        mono:    ['Eurostile', 'var(--font-mono)', 'Courier New', 'monospace'],
        sans:    ['Eurostile', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        widest2: '0.4em',
        widest3: '0.5em',
      },
      animation: {
        'fade-in':    'fadeIn 0.7s ease forwards',
        'fade-up':    'fadeUp 0.7s ease forwards',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        flicker:      'flicker 5s ease-in-out infinite',
        'water-glow': 'waterGlow 4s ease-in-out infinite alternate',
        'liquid-flow': 'liquidFlow 10s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(255,215,0,0.3)' },
          '50%':      { boxShadow: '0 0 28px rgba(255,215,0,0.85), 0 0 55px rgba(255,215,0,0.25)' },
        },
        flicker: {
          '0%,94%,96%,98%,100%': { opacity: '1' },
          '95%': { opacity: '0.35' },
          '97%': { opacity: '0.6' },
          '99%': { opacity: '0.15' },
        },
        waterGlow: {
          '0%': { boxShadow: 'inset 0 0 20px rgba(255,255,255,0.02), 0 0 20px rgba(255,215,0,0.1)' },
          '100%': { boxShadow: 'inset 0 0 40px rgba(255,255,255,0.05), 0 0 40px rgba(255,215,0,0.3)' },
        },
        liquidFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'grid-gold': `
          linear-gradient(rgba(255,215,0,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,215,0,0.03) 1px, transparent 1px)
        `,
        'scan': `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0,0,0,0.07) 2px,
          rgba(0,0,0,0.07) 4px
        )`,
        'liquid-gold': 'linear-gradient(270deg, #FFD700, #B8960C, #FFF176, #FFD700)',
      },
      backgroundSize: {
        'grid-60': '60px 60px',
      },
    },
  },
  plugins: [],
}
