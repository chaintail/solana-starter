import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { APP } from './src/config.ts'
import { metadataPlugin } from './vite/metadata-plugin.ts'

const base = process.env.BASE_PATH || '/'
const siteUrl = process.env.VITE_SITE_URL || 'http://localhost:5173/'
// The Metaplex Kit client is CommonJS (it uses require). Send its require() calls to the same ES modules the app
// imports, so the bundle holds one copy of Kit instead of two.
const oneCopy = (name: string, file: string) => ({ find: new RegExp(`^${name}$`), replacement: fileURLToPath(new URL(`node_modules/${name}/${file}`, import.meta.url)) })

export default defineConfig(({ mode }) => ({
  base,
  // The generated program client checks process.env.NODE_ENV, which only exists in Node. Fill it in here.
  define: { 'process.env.NODE_ENV': JSON.stringify(mode) },
  resolve: {
    alias: [
      oneCopy('@solana/kit', 'dist/index.browser.mjs'),
      oneCopy('@solana/program-client-core', 'dist/index.browser.mjs'),
      oneCopy('@solana-program/token', 'dist/src/index.mjs'),
    ],
  },
  server: { allowedHosts: ['.app.github.dev'] },
  build: {
    chunkSizeWarningLimit: 1500,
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
        globIgnores: ['**/ProgramPage-*.js', '**/mobileWallet-*.js', '**/QrScanner-*.js', '**/*.wasm'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: null,
      },
    }),
  ],
}))
