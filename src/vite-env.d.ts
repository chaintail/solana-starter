/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

interface ImportMetaEnv {
  readonly VITE_NETWORK?: string
  readonly VITE_RPC_URL?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_REPO?: string
  readonly VITE_BRANCH?: string
  readonly VITE_BUILD_SHA?: string
  readonly VITE_E2E?: string
}

interface Window {
  __installPrompt?: Event & { prompt: () => Promise<void> }
  phantom?: { solana?: unknown }
}

// The generated program client (src/program/client) reads process.env.NODE_ENV. vite.config.ts fills it in.
declare const process: { env: Record<string, string | undefined> }
