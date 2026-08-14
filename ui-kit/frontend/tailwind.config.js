/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: 'var(--bg-page)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        sidebar: 'var(--bg-sidebar)',
        border: 'var(--border-default)',
        'border-hover': 'var(--border-hover)',
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted: 'var(--text-muted)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-subtle': 'var(--accent-subtle)',
        
        // Semantic Status Colors
        success: 'var(--badge-success-text)',
        'success-bg': 'var(--badge-success-bg)',
        'success-border': 'var(--badge-success-border)',
        warning: 'var(--badge-warning-text)',
        'warning-bg': 'var(--badge-warning-bg)',
        'warning-border': 'var(--badge-warning-border)',
        error: 'var(--badge-error-text)',
        'error-bg': 'var(--badge-error-bg)',
        'error-border': 'var(--badge-error-border)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
