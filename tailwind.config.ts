/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./portfolio-website/app/app.vue",
    "./portfolio-website/app/pages/**/*.vue",
    "./portfolio-website/app/components/**/*.vue",
  ],
  theme: {
    extend: {
      colors: {
        'brand-accent': '#00ff41', // Phosphor Green (Technical/Tactical)
        'neutral-ink': '#05070a',
        'surface-grid': '#1a1c23',
      },
      fontFamily: {
        'display': ['Syne', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}
