import type { AppWallet, WriteOptions } from './umi'

export const sendToken = async (
  wallet: AppWallet,
  opts: { to: string; mint: string; amount: string; solForFees?: boolean } & WriteOptions,
): Promise<string> => { throw new Error('not implemented') }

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

export const readPayLink = (
  text: string,
): { to: string; mint: string | null; amount: string | null } | null => { throw new Error('not implemented') }
