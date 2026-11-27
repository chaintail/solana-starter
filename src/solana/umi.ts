import type { WalletContextState } from '@solana/wallet-adapter-react'
import type { Umi } from '@metaplex-foundation/umi'

export type AppWallet = Pick<WalletContextState,
  'publicKey' | 'signTransaction' | 'signAllTransactions' | 'signMessage'>
export type WriteOptions = { onSigned?: () => void }

export const getUmi = (wallet: AppWallet): Umi => { throw new Error('not implemented') }
export const toSignature = (sig: Uint8Array): string => { throw new Error('not implemented') }
