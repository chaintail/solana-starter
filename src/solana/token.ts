import { MY_TOKEN_MINT } from '../config'
import { NETWORK } from './network'
import type { AppWallet, WriteOptions } from './umi'

export const createMyToken = async (
  wallet: AppWallet,
  opts: { supply: string; decimals?: number } & WriteOptions,
): Promise<{ mint: string; signature: string }> => { throw new Error('not implemented') }

export const getTokenInfo = async (mint: string): Promise<{
  mint: string; name: string; symbol: string; decimals: number; supply: string; uri: string; image: string | null
}> => { throw new Error('not implemented') }

const mintKey = () => 'myTokenMint:' + import.meta.env.BASE_URL + ':' + NETWORK

export const getMyTokenMint = (): { mint: string; from: 'config' | 'browser' } | null => {
  if (MY_TOKEN_MINT[NETWORK]) return { mint: MY_TOKEN_MINT[NETWORK], from: 'config' }
  try {
    const saved = localStorage.getItem(mintKey())
    if (saved) return { mint: saved, from: 'browser' }
  } catch {}
  return null
}

export const rememberMyTokenMint = (mint: string): void => {
  try {
    localStorage.setItem(mintKey(), mint)
  } catch {}
}
