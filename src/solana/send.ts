import type { AppWallet, WriteOptions } from './umi'

export const sendToken = async (
  wallet: AppWallet,
  opts: { to: string; mint: string; amount: string; solForFees?: boolean } & WriteOptions,
): Promise<string> => { throw new Error('not implemented') }

export const makePayLink = (
  opts: { to: string; mint?: string; amount?: string; label?: string; message?: string },
): string => { throw new Error('not implemented') }

export const readPayLink = (
  text: string,
): { to: string; mint: string | null; amount: string | null } | null => { throw new Error('not implemented') }
