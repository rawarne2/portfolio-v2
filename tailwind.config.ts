import type { Config } from 'tailwindcss'

const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Colors come from CSS variables in app/styles/globals.css (RGB
      // channels, so opacity modifiers like `bg-ink/90` work). Never use raw
      // hex in components.
      colors: {
        ink: token('ink'),
        surface: token('surface'),
        raised: token('raised'),
        hairline: token('hairline'),
        subtle: token('subtle'),
        muted: token('muted'),
        fg: token('fg'),
        cobalt: {
          DEFAULT: token('cobalt'),
          deep: token('cobalt-deep'),
        },
        navy: token('navy'),
        link: {
          DEFAULT: token('link'),
          soft: token('link-soft'),
        },
        signal: {
          DEFAULT: token('signal'),
          hover: token('signal-hover'),
          pressed: token('signal-pressed'),
        },
      },
      fontFamily: {
        display: ['var(--font-sora)', 'sans-serif'],
        body: ['var(--font-manrope)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'fadeIn': 'fadeIn 0.8s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
