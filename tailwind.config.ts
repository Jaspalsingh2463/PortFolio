import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        bg2: 'var(--bg2)',
        bg3: 'var(--bg3)',
        surface: 'var(--surface)',
        border: 'var(--border)',
        border2: 'var(--border2)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        dim: 'var(--dim)',
        green: 'var(--green)',
        cyan: 'var(--cyan)',
        purple: 'var(--purple)',
        amber: 'var(--amber)',
        red: 'var(--red)',
        'green-dim': 'var(--green-dim)',
        'cyan-dim': 'var(--cyan-dim)',
        'purple-dim': 'var(--purple-dim)',
        'amber-dim': 'var(--amber-dim)'
      },
      fontFamily: {
        mono: ['var(--font-jetbrains)', 'monospace'],
        display: ['var(--font-syne)', 'sans-serif']
      },
      keyframes: {
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
        pulse: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(0,255,157,0.4)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 0 6px rgba(0,255,157,0)' }
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        glitch: {
          '0%, 100%': { clipPath: 'inset(0 0 100% 0)', transform: 'translateX(0)' },
          '20%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translateX(-4px)' },
          '40%': { clipPath: 'inset(50% 0 30% 0)', transform: 'translateX(4px)' },
          '60%': { clipPath: 'inset(10% 0 80% 0)', transform: 'translateX(-2px)' },
          '80%': { clipPath: 'inset(70% 0 10% 0)', transform: 'translateX(2px)' }
        }
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        pulse: 'pulse 2s ease infinite',
        fadeIn: 'fadeIn 0.5s ease',
        glitch: 'glitch 0.3s steps(2) 3'
      }
    }
  },
  plugins: []
};

export default config;
