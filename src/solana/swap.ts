import type { AppWallet, WriteOptions } from './umi'

export type SwapToken = 'SOL' | 'USDC'
export type SwapQuote = {
  from: SwapToken; to: SwapToken; inAmount: string; outAmount: string
  feeBps: number; requestId: string; transaction: string | null
}

export const getSwapQuote = async (
  opts: { from: SwapToken; to: SwapToken; amount: string; taker?: string },
): Promise<SwapQuote> => { throw new Error('not implemented') }

export const swapTokens = async (
  wallet: AppWallet,
  quote: SwapQuote,
  opts?: WriteOptions,
): Promise<string> => { throw new Error('not implemented') }
