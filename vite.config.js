import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths, so the build works on Netlify, Vercel or a GitHub Pages subfolder.
  base: './',
  plugins: [react(), tailwindcss()],
  // Three.js is large but loads in its own chunk, after the page is readable.
  build: { chunkSizeWarningLimit: 1100 },
})
