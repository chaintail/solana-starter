import { PublicKey } from '@solana/web3.js'
import { APP, MY_TOKEN, MY_NFT, MY_TOKEN_MINT, MY_PROGRAM_ID } from './config.ts'

const bytes = (text: string) => new TextEncoder().encode(text).length
const isColor = (text: string) => /^#[0-9a-fA-F]{6}$/.test(text)
const isAddress = (text: string) => {
  try {
    return new PublicKey(text).toBytes().length === 32
  } catch {
    return false
  }
}

export function checkNames(): string | null {
  if (bytes(MY_TOKEN.name) > 32) return `config.ts: MY_TOKEN.name is ${bytes(MY_TOKEN.name)} bytes, the limit is 32. Make it shorter.`
  if (bytes(MY_NFT.name) > 32) return `config.ts: MY_NFT.name is ${bytes(MY_NFT.name)} bytes, the limit is 32. Make it shorter.`
  if (bytes(MY_TOKEN.symbol) > 10) return `config.ts: MY_TOKEN.symbol is ${bytes(MY_TOKEN.symbol)} bytes, the limit is 10. Make it shorter.`
  if (bytes(MY_NFT.symbol) > 10) return `config.ts: MY_NFT.symbol is ${bytes(MY_NFT.symbol)} bytes, the limit is 10. Make it shorter.`
  return null
}

export function checkSupply(supply: number | string, decimals: number): string | null {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 9) return 'decimals must be a whole number from 0 to 9.'
  if (!/^\d+$/.test(String(supply))) return 'supply must be a whole number.'
  if (BigInt(supply) * 10n ** BigInt(decimals) >= 2n ** 64n) return 'supply is too big. Use a smaller supply or fewer decimals.'
  return null
}

export function checkConfig(): string | null {
  if (!isColor(APP.color)) return `config.ts: APP.color is "${APP.color}", it must look like #9945FF.`
  if (!isColor(APP.background)) return `config.ts: APP.background is "${APP.background}", it must look like #0E0E14.`
  const names = checkNames()
  if (names) return names
  const supply = checkSupply(MY_TOKEN.supply, MY_TOKEN.decimals)
  if (supply) return `config.ts: MY_TOKEN ${supply}`
  const lists = { MY_TOKEN_MINT, MY_PROGRAM_ID }
  for (const [name, list] of Object.entries(lists)) {
    for (const [network, value] of Object.entries(list)) {
      if (value && !isAddress(value)) return `config.ts: ${name}["${network}"] is not a valid address. Copy it again from the app.`
    }
  }
  return null
}
