import type { AppWallet, WriteOptions } from './umi'

export const mintMyNft = async (
  wallet: AppWallet,
  opts: { tokenMint: string } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => { throw new Error('not implemented') }

export const mintNftWithoutPaying = async (
  wallet: AppWallet,
  opts: { pretendShop?: boolean } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => { throw new Error('not implemented') }

export const getShopAddress = (): string | null => { throw new Error('not implemented') }

export const getMyNfts = async (
  address: string,
): Promise<Array<{ mint: string; name: string; image: string | null; verified: boolean }>> => { throw new Error('not implemented') }
