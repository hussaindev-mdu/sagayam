import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages serves project sites from /<repo>/; the workflow sets VITE_BASE. Defaults to '/'.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})
