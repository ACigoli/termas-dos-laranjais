import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync } from 'node:fs'

export default defineConfig({
  plugins: [react()],
  // cada .html da raiz é uma página
  build: { rolldownOptions: { input: readdirSync('.').filter((f) => f.endsWith('.html')) } },
})
