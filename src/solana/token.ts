import { address, generateKeyPairSigner } from '@solana/kit'
import { TokenStandard, createAndMint, fetchDigitalAsset } from '@metaplex-foundation/mpl-token-metadata-kit'
import { MY_TOKEN, MY_TOKEN_MINT } from '../config'
import { fromBaseUnits, toBaseUnits } from './amounts'
import { client, sendTx, type AppWallet, type WriteOptions } from './client'
import { NETWORK, SITE_URL } from './network'

// One transaction: make the token (mint + name, symbol, logo link) and mint the supply to you.
export const createMyToken = async (
  wallet: AppWallet,
  opts: { supply: string; decimals?: number } & WriteOptions,
): Promise<{ mint: string; signature: string }> => {
  const decimals = opts.decimals ?? MY_TOKEN.decimals
  const mint = await generateKeyPairSigner()
  const instructions = await createAndMint({
    mint,
    authority: wallet,
    payer: wallet,
    name: MY_TOKEN.name,
    symbol: MY_TOKEN.symbol,
    uri: SITE_URL + 'token/token.json',
    sellerFeeBasisPoints: 0,
    decimals,
    amount: toBaseUnits(opts.supply, decimals),
    tokenOwner: wallet.address,
    tokenStandard: TokenStandard.Fungible,
  })
  const signature = await sendTx(wallet, instructions, opts)
  rememberMyTokenMint(mint.address)
  return { mint: mint.address, signature }
}

export const getTokenInfo = async (mint: string): Promise<{
  mint: string; name: string; symbol: string; decimals: number; supply: string; uri: string; image: string | null
}> => {
  const asset = await fetchDigitalAsset(client.rpc, address(mint))
  const { name, symbol, uri } = asset.metadata
  const { decimals, supply } = asset.mint
  return { mint, name, symbol, decimals, supply: fromBaseUnits(supply, decimals), uri, image: await readImage(uri) }
}

// The metadata JSON (token.json or nft.json on your site) says where the picture is.
export const readImage = async (uri: string): Promise<string | null> => {
  try {
    const json = await (await fetch(uri)).json()
    return typeof json.image === 'string' ? json.image : null
  } catch {
    return null
  }
}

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
