import { Buffer } from 'buffer'
import { PublicKey } from '@solana/web3.js'
import { MY_PROGRAM_ID } from '../config'
import { NETWORK } from './network'
import type { AppWallet, WriteOptions } from './umi'

export const mintMyNft = async (
  wallet: AppWallet,
  opts: { tokenMint: string } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => { throw new Error('not implemented') }

export const mintNftWithoutPaying = async (
  wallet: AppWallet,
  opts: { pretendShop?: boolean } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => { throw new Error('not implemented') }

export const getShopAddress = (): string | null => {
  const programId = MY_PROGRAM_ID[NETWORK]
  if (!programId) return null
  return PublicKey.findProgramAddressSync([Buffer.from('shop')], new PublicKey(programId))[0].toBase58()
}

export const getMyNfts = async (
  address: string,
): Promise<Array<{ mint: string; name: string; image: string | null; verified: boolean }>> => { throw new Error('not implemented') }
