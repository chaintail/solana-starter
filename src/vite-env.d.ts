/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_NETWORK?: string
  readonly VITE_RPC_URL?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_REPO?: string
  readonly VITE_BRANCH?: string
  readonly VITE_BUILD_SHA?: string
}
