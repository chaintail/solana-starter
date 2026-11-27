import { isPublicKey, publicKey, sol } from '@metaplex-foundation/umi'
import {
  createIdempotentAssociatedToken, fetchMint, findAssociatedTokenPda, transferSol, transferTokens,
} from '@metaplex-foundation/mpl-toolbox'
import { MY_TOKEN } from '../config'
import { toBaseUnits } from './amounts'
import { getMyTokenBalance } from './balance'
import { getUmi, sendTx, skipClientChecks, type AppWallet, type WriteOptions } from './umi'

const SEND_CU = 30_000 // measured up to 19,892 on devnet; the ATA address search varies, so more than 20% room
export const FRIEND_SOL = 0.025

// One transaction: make their token account if needed, move the tokens, and maybe give them some SOL for fees.
export const sendToken = async (
  wallet: AppWallet,
  opts: { to: string; mint: string; amount: string; solForFees?: boolean } & WriteOptions,
): Promise<string> => {
  if (!isPublicKey(opts.to)) throw new Error('That is not a Solana address.')
  const umi = getUmi(wallet)
  const me = umi.identity.publicKey
  const mint = publicKey(opts.mint)
  const to = publicKey(opts.to)
  const { decimals } = await fetchMint(umi, mint)
  const amount = toBaseUnits(opts.amount, decimals)
  if (!skipClientChecks()) {
    const balance = await getMyTokenBalance(me, opts.mint)
    if (amount > toBaseUnits(balance, decimals)) throw new Error(`You only have ${balance} ${MY_TOKEN.symbol}`)
  }
  const [myAta] = findAssociatedTokenPda(umi, { mint, owner: me })
  const [theirAta] = findAssociatedTokenPda(umi, { mint, owner: to })
  let builder = createIdempotentAssociatedToken(umi, { mint, owner: to, ata: theirAta })
    .add(transferTokens(umi, { source: myAta, destination: theirAta, amount }))
  if (opts.solForFees) builder = builder.add(transferSol(umi, { destination: to, amount: sol(FRIEND_SOL) }))
  return sendTx(umi, builder, SEND_CU, opts)
}

// A Solana Pay link: solana:<address>?amount=5&spl-token=<mint>&label=...
export const makePayLink = (
  opts: { to: string; mint?: string; amount?: string; label?: string; message?: string },
): string => {
  const params = new URLSearchParams()
  if (opts.amount) params.set('amount', opts.amount)
  if (opts.mint) params.set('spl-token', opts.mint)
  if (opts.label) params.set('label', opts.label)
  if (opts.message) params.set('message', opts.message)
  const query = params.toString()
  return `solana:${opts.to}${query ? '?' + query : ''}`
}

// Reads a plain address or a solana: link. Returns null if it is neither.
export const readPayLink = (
  text: string,
): { to: string; mint: string | null; amount: string | null } | null => {
  const [path, query = ''] = text.trim().replace(/^solana:/i, '').split('?')
  let to: string
  try {
    to = decodeURIComponent(path)
  } catch {
    return null
  }
  if (!isPublicKey(to)) return null
  const params = new URLSearchParams(query)
  return { to, mint: params.get('spl-token'), amount: params.get('amount') }
}
