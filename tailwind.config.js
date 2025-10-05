/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // 啟用 Preflight（配合自定義 base 樣式）
  corePlugins: {
    preflight: true,
  },
  theme: {
    extend: {
      colors: {
        space: {
          bg: '#0f172a',
          panel: 'rgba(255,255,255,0.06)',
          border: 'rgba(255,255,255,0.18)',
          text: '#e5e7eb',
          subtle: '#93c5fd',
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
