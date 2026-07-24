/** Nova Theme - Tailwind Config */
module.exports = {
  content: ['./src/views/**/*.twig', './src/assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'primary-dark': 'var(--color-primary-dark)',
        ink: '#111111',
        'ink-soft': '#555555',
        'ink-muted': '#888888',
        surface: '#FFFFFF',
        'surface-alt': '#FAFAF8',
        'surface-soft': '#F5F5F3'
      },
      fontFamily: {
        sans: ['var(--font-family)', 'Cairo', 'IBM Plex Sans Arabic', 'sans-serif']
      },
      borderRadius: {
        card: 'var(--radius)',
        'card-lg': 'calc(var(--radius) + 4px)'
      },
      boxShadow: {
        soft: '0 8px 30px rgba(17, 17, 17, 0.06)',
        'soft-lg': '0 16px 50px rgba(17, 17, 17, 0.10)'
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
