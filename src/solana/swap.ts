import {
  getBase64EncodedWireTransaction, getBase64Encoder, getTransactionDecoder, isTransactionModifyingSigner,
} from '@solana/kit'
import { fromBaseUnits, toBaseUnits } from './amounts'
import type { AppWallet, WriteOptions } from './client'
import { NETWORK } from './network'

export type SwapToken = 'SOL' | 'USDC'
export type SwapQuote = {
  from: SwapToken; to: SwapToken; inAmount: string; outAmount: string
  feeBps: number; requestId: string; transaction: string | null
}

const JUPITER = 'https://api.jup.ag/swap/v2'
const TOKENS = {
  SOL: { mint: 'So11111111111111111111111111111111111111112', decimals: 9 },
  USDC: { mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', decimals: 6 },
}

const readJson = async (response: Response) => {
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error('Jupiter: ' + (body.error || body.message || `answered HTTP ${response.status}`))
  return body
}

export const getSwapQuote = async (
  opts: { from: SwapToken; to: SwapToken; amount: string; taker?: string },
): Promise<SwapQuote> => {
  const { from, to } = opts
  const params = new URLSearchParams({
    inputMint: TOKENS[from].mint,
    outputMint: TOKENS[to].mint,
    amount: toBaseUnits(opts.amount, TOKENS[from].decimals).toString(),
  })
  if (opts.taker) params.set('taker', opts.taker)
  const order = await readJson(await fetch(`${JUPITER}/order?${params}`))
  if (order.error || !order.outAmount) throw new Error('Jupiter: ' + (order.error || 'no route for this amount.'))
  return {
    from,
    to,
    inAmount: fromBaseUnits(BigInt(order.inAmount), TOKENS[from].decimals),
    outAmount: fromBaseUnits(BigInt(order.outAmount), TOKENS[to].decimals),
    feeBps: order.feeBps ?? 0,
    requestId: order.requestId,
    transaction: order.transaction ?? null,
  }
}

export const swapTokens = async (
  wallet: AppWallet,
  quote: SwapQuote,
  opts: WriteOptions = {},
): Promise<string> => {
  if (NETWORK !== 'mainnet-beta') throw new Error('Swap only works on mainnet.')
  if (!quote.transaction) throw new Error('Get a price with your wallet connected first.')
  if (!isTransactionModifyingSigner(wallet)) throw new Error('This wallet cannot sign here. Try Phantom or Solflare.')
  // Jupiter built the whole transaction. We turn its text (base64) back into a transaction and only sign it.
  const transaction = getTransactionDecoder().decode(getBase64Encoder().encode(quote.transaction))
  const [signed] = await wallet.modifyAndSignTransactions([transaction])
  opts.onSigned?.()
  const result = await readJson(await fetch(`${JUPITER}/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      signedTransaction: getBase64EncodedWireTransaction(signed),
      requestId: quote.requestId,
    }),
  }))
  if (result.status !== 'Success') throw new Error('Jupiter: ' + (result.error || 'the swap failed.'))
  return result.signature
}
