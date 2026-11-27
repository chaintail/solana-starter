import type { AppWallet, WriteOptions } from './umi'

export const createMyToken = async (
  wallet: AppWallet,
  opts: { supply: string; decimals?: number } & WriteOptions,
): Promise<{ mint: string; signature: string }> => { throw new Error('not implemented') }

export const getTokenInfo = async (mint: string): Promise<{
  mint: string; name: string; symbol: string; decimals: number; supply: string; uri: string; image: string | null
}> => { throw new Error('not implemented') }

export const getMyTokenMint = (): { mint: string; from: 'config' | 'browser' } | null => { throw new Error('not implemented') }
export const rememberMyTokenMint = (mint: string): void => { throw new Error('not implemented') }
