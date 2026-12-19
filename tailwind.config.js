/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        ink: 'var(--ink-primary)',
        'ink-2': 'var(--ink-secondary)',
        'ink-3': 'var(--ink-muted)',
        jade: 'var(--accent-jade)',
        'jade-soft': 'var(--accent-jade-soft)',
        gold: 'var(--accent-gold)',
        'gold-soft': 'var(--accent-gold-soft)',
        line: 'var(--border-line)',
        'line-strong': 'var(--border-strong)',
      },
      boxShadow: {
        luxury: 'var(--shadow-luxury)',
        luminous: 'var(--shadow-luminous)',
      },
    },
  },
  plugins: [],
};
