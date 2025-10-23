import type { Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#101014',
        surfaceHighlight: '#17171d',
        foreground: '#f4f4f5',
        muted: '#a1a1aa',
        border: '#27272a',
        accent: {
          DEFAULT: '#38bdf8',
          foreground: '#041524',
          ring: '#22d3ee',
          soft: '#0f172a',
        },
      },
      spacing: {
        18: '4.5rem',
        26: '6.5rem',
        30: '7.5rem',
        38: '9.5rem',
        108: '27rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'fade-in-scale': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'stagger-in': {
          '0%': { opacity: '0', transform: 'translateY(24px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)' },
          '50%': { boxShadow: '0 0 35px rgba(56, 189, 248, 0.5)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 400ms ease forwards',
        'slide-up': 'slide-up 500ms ease forwards',
        float: 'float 6s ease-in-out infinite',
        'fade-in-scale': 'fade-in-scale 360ms ease-out forwards',
        'stagger-in': 'stagger-in 620ms ease-out forwards',
        'glow-pulse': 'glow-pulse 2.4s ease-in-out infinite',
      },
      fontFamily: {
        mono: ['var(--font-jetbrains-mono)', ...fontFamily.mono],
      },
    },
  },
  plugins: [],
}

export default config
