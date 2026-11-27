import { Buffer } from 'buffer'
import { PublicKey } from '@solana/web3.js'
import {
  generateSigner, percentAmount, publicKey, transactionBuilder, unwrapOption, type TransactionBuilder,
} from '@metaplex-foundation/umi'
import { burnTokenChecked, fetchMint, findAssociatedTokenPda } from '@metaplex-foundation/mpl-toolbox'
import { createNft, fetchAllDigitalAssetByOwner } from '@metaplex-foundation/mpl-token-metadata'
import { MY_NFT, MY_PROGRAM_ID, MY_TOKEN } from '../config'
import { toBaseUnits } from './amounts'
import { getMyTokenBalance } from './balance'
import { NETWORK, SITE_URL } from './network'
import { readImage } from './token'
import { getUmi, sendTx, skipClientChecks, type AppWallet, type WriteOptions } from './umi'

const NFT_CU = 194_000 // measured up to 161,396 on devnet, plus 20%

// One transaction: burn the price in your token, then create the NFT. Both happen or neither does.
export const mintMyNft = async (
  wallet: AppWallet,
  opts: { tokenMint: string } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => {
  const umi = getUmi(wallet)
  const me = umi.identity.publicKey
  const tokenMint = publicKey(opts.tokenMint)
  const { decimals } = await fetchMint(umi, tokenMint)
  const price = toBaseUnits(String(MY_NFT.price), decimals)
  if (!skipClientChecks()) {
    const balance = await getMyTokenBalance(me, opts.tokenMint)
    if (toBaseUnits(balance, decimals) < price) throw new Error(`You need ${MY_NFT.price} ${MY_TOKEN.symbol}`)
  }
  const [myAta] = findAssociatedTokenPda(umi, { mint: tokenMint, owner: me })
  const burn = burnTokenChecked(umi, { account: myAta, mint: tokenMint, amount: price, decimals })
  return makeNft(wallet, burn, false, opts)
}

// For the chapter 9 lessons: the same NFT with no payment at all.
export const mintNftWithoutPaying = async (
  wallet: AppWallet,
  opts: { pretendShop?: boolean } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => {
  return makeNft(wallet, transactionBuilder(), opts.pretendShop ?? false, opts)
}

const makeNft = async (wallet: AppWallet, before: TransactionBuilder, pretendShop: boolean, opts: WriteOptions) => {
  const umi = getUmi(wallet)
  const nftMint = generateSigner(umi)
  const shop = getShopAddress()
  const fake = pretendShop && shop
    ? { updateAuthority: publicKey(shop), creators: [{ address: publicKey(shop), verified: false, share: 100 }] }
    : {}
  const builder = before.add(createNft(umi, {
    mint: nftMint,
    name: MY_NFT.name,
    symbol: MY_NFT.symbol,
    uri: SITE_URL + 'nft/nft.json',
    sellerFeeBasisPoints: percentAmount(0),
    ...fake,
  }))
  const signature = await sendTx(umi, builder, NFT_CU, opts)
  return { nftMint: nftMint.publicKey, signature }
}

export const getShopAddress = (): string | null => {
  const programId = MY_PROGRAM_ID[NETWORK]
  if (!programId) return null
  return PublicKey.findProgramAddressSync([Buffer.from('shop')], new PublicKey(programId))[0].toBase58()
}

// NFTs in this wallet that were made by this app (their link points at this site).
export const getMyNfts = async (
  address: string,
): Promise<Array<{ mint: string; name: string; image: string | null; verified: boolean }>> => {
  const assets = await fetchAllDigitalAssetByOwner(getUmi(), publicKey(address), {
    tokenStrategy: 'getTokenAccountsByOwner',
    tokenAmountFilter: (amount) => amount === 1n,
  })
  const mine = assets.filter((asset) => asset.mint.decimals === 0 && asset.metadata.uri.startsWith(SITE_URL))
  const shop = getShopAddress()
  const images = new Map<string, Promise<string | null>>()
  return Promise.all(mine.map(async (asset) => {
    const { uri, name } = asset.metadata
    if (!images.has(uri)) images.set(uri, readImage(uri))
    const first = unwrapOption(asset.metadata.creators)?.[0]
    return {
      mint: asset.publicKey,
      name,
      image: await images.get(uri)!,
      verified: !!first && first.address === shop && first.verified,
    }
  }))
}
