import { address, generateKeyPairSigner, getProgramDerivedAddress, unwrapOption, type Instruction } from '@solana/kit'
import { fetchMint, findAssociatedTokenPda, getBurnCheckedInstruction, TOKEN_PROGRAM_ADDRESS } from '@solana-program/token'
import { createNft, fetchAllDigitalAsset } from '@metaplex-foundation/mpl-token-metadata-kit'
import { MY_NFT, MY_PROGRAM_ID, MY_TOKEN } from '../config'
import { toBaseUnits } from './amounts'
import { getMyTokenBalance } from './balance'
import { client, sendTx, skipClientChecks, type AppWallet, type WriteOptions } from './client'
import { NETWORK, SITE_URL } from './network'
import { readImage } from './token'

// One transaction: burn the price in your token, then create the NFT. Both happen or neither does.
export const mintMyNft = async (
  wallet: AppWallet,
  opts: { tokenMint: string } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => {
  const tokenMint = address(opts.tokenMint)
  const { decimals } = (await fetchMint(client.rpc, tokenMint)).data
  const price = toBaseUnits(String(MY_NFT.price), decimals)
  if (!skipClientChecks()) {
    const balance = await getMyTokenBalance(wallet.address, opts.tokenMint)
    if (toBaseUnits(balance, decimals) < price) throw new Error(`You need ${MY_NFT.price} ${MY_TOKEN.symbol}`)
  }
  const [myAta] = await findAssociatedTokenPda({ mint: tokenMint, owner: wallet.address, tokenProgram: TOKEN_PROGRAM_ADDRESS })
  const burn = getBurnCheckedInstruction({ account: myAta, mint: tokenMint, authority: wallet, amount: price, decimals })
  return makeNft(wallet, [burn], false, opts)
}

// For the chapter 9 lessons: the same NFT with no payment at all.
export const mintNftWithoutPaying = async (
  wallet: AppWallet,
  opts: { pretendShop?: boolean } & WriteOptions,
): Promise<{ nftMint: string; signature: string }> => {
  return makeNft(wallet, [], opts.pretendShop ?? false, opts)
}

const makeNft = async (wallet: AppWallet, before: Instruction[], pretendShop: boolean, opts: WriteOptions) => {
  const nftMint = await generateKeyPairSigner()
  const shop = await getShopAddress()
  const fake = pretendShop && shop
    ? { creators: [{ address: address(shop), verified: false, share: 100 }] }
    : {}
  const create = await createNft({
    mint: nftMint,
    authority: wallet,
    payer: wallet,
    name: MY_NFT.name,
    symbol: MY_NFT.symbol,
    uri: SITE_URL + 'nft/nft.json',
    sellerFeeBasisPoints: 0,
    tokenOwner: wallet.address,
    ...fake,
  })
  const signature = await sendTx(wallet, [...before, ...create], opts)
  return { nftMint: nftMint.address, signature }
}

// The shop address is found from the program id and the word "shop" (a PDA). Only the program can sign for it.
export const getShopAddress = async (): Promise<string | null> => {
  const programId = MY_PROGRAM_ID[NETWORK]
  if (!programId) return null
  const [shop] = await getProgramDerivedAddress({ programAddress: address(programId), seeds: ['shop'] })
  return shop
}

// NFTs in this wallet that were made by this app (their link points at this site).
export const getMyNfts = async (
  owner: string,
): Promise<Array<{ mint: string; name: string; image: string | null; verified: boolean }>> => {
  const { value: accounts } = await client.rpc
    .getTokenAccountsByOwner(address(owner), { programId: TOKEN_PROGRAM_ADDRESS }, { encoding: 'jsonParsed' })
    .send()
  const mints = accounts
    .map((account) => account.account.data.parsed.info)
    .filter((info) => info.tokenAmount.amount === '1' && info.tokenAmount.decimals === 0)
    .map((info) => info.mint)
  // The network answers at most 100 accounts per question, and each NFT needs 3. So ask 33 at a time.
  const assets = []
  for (let i = 0; i < mints.length; i += 33) assets.push(...await fetchAllDigitalAsset(client.rpc, mints.slice(i, i + 33)))
  const mine = assets.filter((asset) => asset.metadata.uri.startsWith(SITE_URL))
  const shop = await getShopAddress()
  const images = new Map<string, Promise<string | null>>()
  return Promise.all(mine.map(async (asset) => {
    const { uri, name } = asset.metadata
    if (!images.has(uri)) images.set(uri, readImage(uri))
    const first = unwrapOption(asset.metadata.creators)?.[0]
    return {
      mint: asset.address,
      name,
      image: await images.get(uri)!,
      verified: !!first && first.address === shop && first.verified,
    }
  }))
}
