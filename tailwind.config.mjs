/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Açık tema: 'white' sınıfları koyu mürekkep rengidir; gerçek beyaz için text-[#fff] kullanın.
        white: '#20150F',
        paper: '#F2EFE9',
        sun: '#FFAA00',
        ground: {
          black: '#EBE9E4',
          panel: '#F8F7F4',
          work: '#FFFFFF',
        },
        signal: {
          cyan: '#A3452A',
          green: '#8A3820',
        },
        accent: {
          orange: '#8F4E00',
          import: '#A85400',
        },
      },
      fontFamily: {
        sans: ['Archivo', 'IBM Plex Sans Arabic', 'Bahnschrift', 'system-ui', 'sans-serif'],
        mono: ['Archivo', 'IBM Plex Sans Arabic', 'Bahnschrift', 'sans-serif'],
      },
      animation: {
        'grid-move': 'gridMove 20s linear infinite',
        'scan-sweep': 'scanSweep 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'radar-spin': 'radarSpin 8s linear infinite',
      },
      keyframes: {
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '60px 60px' },
        },
        scanSweep: {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translateY(100%)', opacity: '1' },
          '60%': { opacity: '0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', boxShadow: '0 0 20px rgba(163,69,42,0.2)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(163,69,42,0.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        radarSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
