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
// Kit and the wallet code drop their plain-English error messages from production builds and show only a number.
// Keep them, so "Details" on your live site says what went wrong.
const kitErrorText = {
  name: 'kit-error-text',
  enforce: 'pre' as const,
  transform: (code: string, id: string) =>
    /\/@(solana|wallet-standard)\/errors\//.test(id) ? code.replace(/process\.env\.NODE_ENV !== ["']production["']/g, 'true') : undefined,
}

export default defineConfig(({ mode }) => ({
  base,
  // process.env only exists in Node. The generated program client reads process.env.NODE_ENV, so fill that in.
  // Any other process.env.X becomes undefined instead of crashing. For your own settings use import.meta.env.VITE_X.
  define: { 'process.env.NODE_ENV': JSON.stringify(mode), 'process.env': '{}' },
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
    kitErrorText,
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
        globIgnores: ['**/ProgramPage-*.js', '**/QrScanner-*.js', '**/*.wasm'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: null,
      },
    }),
  ],
}))
