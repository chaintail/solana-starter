export type Network = 'devnet' | 'mainnet-beta'

export const NETWORK: Network = (import.meta.env.VITE_NETWORK || 'devnet') as Network
export const RPC_URL: string = import.meta.env.VITE_RPC_URL || ''
export const SITE_URL: string = ''
export const NETWORK_LABEL: string = ''
export const BUILD_SHA: string = ''
export const FAUCET_URL = 'https://faucet.solana.com'

export const editConfigUrl = (): string | null => { throw new Error('not implemented') }
export const getConfigProblem = (): string | null => { throw new Error('not implemented') }
export const explorerTxUrl = (signature: string): string => { throw new Error('not implemented') }
export const explorerAddressUrl = (address: string): string => { throw new Error('not implemented') }
