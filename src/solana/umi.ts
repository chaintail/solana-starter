import type { WalletContextState } from '@solana/wallet-adapter-react'
import type { TransactionBuilder, Umi } from '@metaplex-foundation/umi'
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { base58 } from '@metaplex-foundation/umi/serializers'
import { walletAdapterIdentity } from '@metaplex-foundation/umi-signer-wallet-adapters'
import { mplTokenMetadata } from '@metaplex-foundation/mpl-token-metadata'
import { mplToolbox, setComputeUnitLimit, setComputeUnitPrice } from '@metaplex-foundation/mpl-toolbox'
import { getPriorityFee } from './fees'
import { NETWORK, RPC_URL } from './network'

export type AppWallet = Pick<WalletContextState,
  'publicKey' | 'signTransaction' | 'signAllTransactions' | 'signMessage'>
export type WriteOptions = { onSigned?: () => void }

const cache = new Map<string, Umi>()

// Umi is the Metaplex toolkit. With a wallet it can sign; without one it can only read.
export const getUmi = (wallet?: AppWallet): Umi => {
  const key = wallet?.publicKey?.toBase58() ?? 'read-only'
  let umi = cache.get(key)
  if (!umi) {
    umi = createUmi(RPC_URL, 'confirmed').use(mplTokenMetadata()).use(mplToolbox())
    if (wallet?.publicKey) umi = umi.use(walletAdapterIdentity(wallet))
    cache.set(key, umi)
  }
  return umi
}

export const toSignature = (sig: Uint8Array): string => base58.deserialize(sig)[0]

// Adds the compute budget, asks the wallet to sign, then sends through our own RPC.
export const sendTx = async (umi: Umi, builder: TransactionBuilder, units: number, opts: WriteOptions): Promise<string> => {
  let tx = setComputeUnitLimit(umi, { units }).add(builder)
  if (NETWORK === 'mainnet-beta') {
    tx = setComputeUnitPrice(umi, { microLamports: await getPriorityFee() }).add(tx)
  }
  tx = await tx.useLegacyVersion().setLatestBlockhash(umi)
  const signed = await tx.buildAndSign(umi)
  opts.onSigned?.()
  const signature = await umi.rpc.sendTransaction(signed)
  const result = await tx.confirm(umi, signature)
  if (result.value.err) throw new Error('Transaction failed: ' + JSON.stringify(result.value.err))
  return toSignature(signature)
}

// Test builds only: lets the test kit skip the checks the page makes before sending.
export const skipClientChecks = (): boolean =>
  import.meta.env.VITE_E2E === '1' && (globalThis as { __e2eSkipClientChecks?: boolean }).__e2eSkipClientChecks === true
