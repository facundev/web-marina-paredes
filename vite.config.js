import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { paginaEstatica } from './scripts/paginaEstatica.js'

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), paginaEstatica()],
  build: {
    license: { fileName: 'licencias.md' },
  },
})
