/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        office: { bg: '#eff6ff', fg: '#1d4ed8', ring: 'rgba(29, 78, 216, 0.22)', glow: 'rgba(59, 130, 246, 0.25)' },
        pagi: { bg: '#ecfdf5', fg: '#047857', ring: 'rgba(4, 120, 87, 0.22)', glow: 'rgba(4, 120, 87, 0.22)' },
        tengah: { bg: '#f0fdfa', fg: '#0f766e', ring: 'rgba(15, 118, 110, 0.22)', glow: 'rgba(15, 118, 110, 0.22)' },
        siang: { bg: '#fffbeb', fg: '#b45309', ring: 'rgba(180, 83, 9, 0.22)', glow: 'rgba(180, 83, 9, 0.22)' },
        malam: { bg: '#f5f3ff', fg: '#6d28d9', ring: 'rgba(109, 40, 217, 0.22)', glow: 'rgba(109, 40, 217, 0.25)' },
        libur: { bg: '#f1f5f9', fg: '#64748b', ring: 'rgba(100, 116, 139, 0.18)', glow: 'rgba(100, 116, 139, 0.18)' },
      },
    },
  },
  plugins: [],
};
