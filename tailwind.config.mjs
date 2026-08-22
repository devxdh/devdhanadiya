/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#030712', // Slate-950
        surface: {
          DEFAULT: '#0f172a', // Slate-900
          subtle: '#161e2e',
          hover: '#1e293b',
        },
        border: {
          DEFAULT: '#1e293b', // Slate-800
          subtle: '#334155', // Slate-700
        },
        accent: {
          emerald: '#34d399', // Emerald-400
          cyan: '#22d3ee', // Cyan-400
        },
      },
      fontFamily: {
        sans: ['Inter', 'Geist', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
