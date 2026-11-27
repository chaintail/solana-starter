import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { APP } from './src/config.ts'
import { metadataPlugin } from './vite/metadata-plugin.ts'

const base = process.env.BASE_PATH || '/'
const siteUrl = process.env.VITE_SITE_URL || 'http://localhost:5173/'

export default defineConfig({
  base,
  server: { allowedHosts: ['.app.github.dev'] },
  build: {
    chunkSizeWarningLimit: 1500,
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: 'anchor', test: /node_modules[\\/]@anchor-lang/, includeDependenciesRecursively: false }] } },
    },
  },
  plugins: [
    react(),
    metadataPlugin(siteUrl),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['icon-192.png', 'icon-512.png'],
      manifest: {
        name: APP.name,
        short_name: APP.shortName,
        start_url: base,
        scope: base,
        display: 'standalone',
        theme_color: APP.color,
        background_color: APP.background,
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,json}'],
        globIgnores: ['**/ProgramPage-*.js', '**/anchor-*.js', '**/QrScanner-*.js', '**/*.wasm'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: null,
      },
    }),
  ],
})
