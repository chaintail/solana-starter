export type Network = 'devnet' | 'mainnet-beta'

const DEVNET_URL = 'https://api.devnet.solana.com'
const MAINNET_URL = 'https://api.mainnet-beta.solana.com'

export const NETWORK = (import.meta.env.VITE_NETWORK || 'devnet') as Network
export const RPC_URL: string = import.meta.env.VITE_RPC_URL || (NETWORK === 'mainnet-beta' ? MAINNET_URL : DEVNET_URL)
const site = import.meta.env.VITE_SITE_URL || location.origin + import.meta.env.BASE_URL
export const SITE_URL: string = site.endsWith('/') ? site : site + '/'
export const NETWORK_LABEL: string = NETWORK === 'mainnet-beta' ? 'Mainnet' : 'Devnet'
export const BUILD_SHA: string = (import.meta.env.VITE_BUILD_SHA || 'dev').slice(0, 7)
export const FAUCET_URL = 'https://faucet.solana.com'

export const editConfigUrl = (): string | null => {
  const repo = import.meta.env.VITE_REPO
  if (!repo) return null
  return `https://github.com/${repo}/edit/${import.meta.env.VITE_BRANCH || 'main'}/src/config.ts`
}

export const getConfigProblem = (): string | null => {
  if (NETWORK !== 'devnet' && NETWORK !== 'mainnet-beta') return `VITE_NETWORK is "${NETWORK}". Use devnet or mainnet-beta.`
  if (NETWORK === 'devnet' && !RPC_URL.includes('devnet')) return 'VITE_NETWORK is devnet but VITE_RPC_URL is not a devnet address.'
  if (NETWORK === 'mainnet-beta' && RPC_URL.includes('devnet')) return 'VITE_NETWORK is mainnet-beta but VITE_RPC_URL is a devnet address.'
  if (NETWORK === 'mainnet-beta' && RPC_URL.includes('api.mainnet-beta.solana.com')) {
    return 'The public mainnet RPC blocks websites. Add a Helius key, see .env.example.'
  }
  return null
}

const cluster = NETWORK === 'devnet' ? '?cluster=devnet' : ''
export const explorerTxUrl = (signature: string): string => `https://explorer.solana.com/tx/${signature}${cluster}`
export const explorerAddressUrl = (address: string): string => `https://explorer.solana.com/address/${address}${cluster}`
