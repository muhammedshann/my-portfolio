/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Ink & Turmeric" — warm paper editorial + deep indigo night.
        // Turmeric comes from the art in the hero portrait; indigo from the
        // historic Kerala dye trade. Paper-first, indigo mid-act.
        paper: '#F4EFE4',
        bone: '#EDE7D8',
        ink: '#171512',
        clay: '#171512',
        night: '#131A43',
        surface: '#1B2354',
        surface2: '#232C66',
        amber: '#E9A23B',
        amberDeep: '#C87E1B',
        indigo: '#3D4FD0',
        chili: '#C93A2B',
        sage: '#7E9464',
        red: '#C93A2B',
        mutedD: '#8A91B4', // muted on dark (indigo-tinted)
        mutedL: '#8A8172', // muted on light (warm)
        lineD: 'rgba(242,237,226,0.14)',
        lineL: 'rgba(23,21,18,0.14)',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.025em',
        tighter2: '-0.015em',
      },
    },
  },
  plugins: [],
}
