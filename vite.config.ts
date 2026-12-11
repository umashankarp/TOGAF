/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths + HashRouter means the build works from any folder,
  // e.g. https://<user>.github.io/<repo>/ on GitHub Pages, without extra config.
  base: './',
  plugins: [react(), tailwindcss()],
  // The whole guide (~1.6 MB of Markdown) is bundled so search works offline.
  build: { chunkSizeWarningLimit: 2500 },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
