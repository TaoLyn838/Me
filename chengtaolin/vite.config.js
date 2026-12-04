import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
// `base` must match the GitHub Pages sub-path (https://taolyn838.github.io/Me/).
// Override with VITE_BASE=/ when building for a root domain.
//
// Multi-page build: /, /about/, /swe/ and /ai-ml/ are each a real index.html, so the
// role pages can be shared as direct links and load with a 200 on Pages.
const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: process.env.VITE_BASE ?? '/Me/',
  appType: 'mpa',
  plugins: [react(), svgr()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        swe: resolve(root, 'swe/index.html'),
        aiml: resolve(root, 'ai-ml/index.html'),
      },
    },
  },
})
