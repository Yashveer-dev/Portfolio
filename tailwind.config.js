/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        'paper-2': 'var(--color-paper-2)',
        'paper-3': 'var(--color-paper-3)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        'rule-2': 'var(--color-rule-2)',
        accent: 'var(--color-accent)',
        'accent-hi': 'var(--color-accent-hi)',
        'accent-ink': 'var(--color-accent-ink)',
        'backcover-bg': 'var(--color-backcover-bg)',
        'backcover-surface': 'var(--color-backcover-surface)',
        'backcover-ink': 'var(--color-backcover-ink)',
        'backcover-ink-2': 'var(--color-backcover-ink-2)',
        'backcover-muted': 'var(--color-backcover-muted)',
        'backcover-rule': 'var(--color-backcover-rule)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
    },
  },
  plugins: [],
};
