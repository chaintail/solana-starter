import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  server: { allowedHosts: ['.app.github.dev'] },
  plugins: [react()],
})
