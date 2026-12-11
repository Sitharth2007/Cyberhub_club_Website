/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        'bg-alt': 'rgb(var(--color-bg-alt) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        'text-secondary': 'rgb(var(--color-text-secondary) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'primary-hover': 'rgb(var(--color-primary-hover) / <alpha-value>)',
        green: 'rgb(var(--color-green) / <alpha-value>)',
        'green-ink': 'rgb(var(--color-green-ink) / <alpha-value>)',
        'blue-soft': 'rgb(var(--color-blue-soft) / <alpha-value>)',
        'green-soft': 'rgb(var(--color-green-soft) / <alpha-value>)',
        'dark-panel': 'rgb(var(--color-dark-panel) / <alpha-value>)',
        'on-dark': 'rgb(var(--color-on-dark) / <alpha-value>)',
        'dark-blue': 'rgb(var(--color-dark-blue) / <alpha-value>)',
        'dark-green': 'rgb(var(--color-dark-green) / <alpha-value>)'
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '8px',
        xl: '8px',
        '2xl': '8px',
        '3xl': '8px'
      },
      boxShadow: {
        paper: '0 1px 2px rgba(11, 27, 43, 0.08)',
        'dark-blue-glow': '0 0 20px rgba(59, 130, 246, 0.55)',
        'dark-green-glow': '0 0 20px rgba(57, 255, 20, 0.45)'
      }
    }
  },
  plugins: []
};
