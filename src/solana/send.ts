import { address, isAddress, type Instruction } from '@solana/kit'
import { getTransferSolInstruction } from '@solana-program/system'
import {
  fetchMint, findAssociatedTokenPda, getCreateAssociatedTokenIdempotentInstruction, getTransferCheckedInstruction,
  TOKEN_PROGRAM_ADDRESS,
} from '@solana-program/token'
import { MY_TOKEN } from '../config'
import { toBaseUnits } from './amounts'
import { getMyTokenBalance } from './balance'
import { client, sendTx, skipClientChecks, type AppWallet, type WriteOptions } from './client'

export const FRIEND_SOL = 0.025

// One transaction: make their token account if needed, move the tokens, and maybe give them some SOL for fees.
export const sendToken = async (
  wallet: AppWallet,
  opts: { to: string; mint: string; amount: string; solForFees?: boolean } & WriteOptions,
): Promise<string> => {
  if (!isAddress(opts.to)) throw new Error('That is not a Solana address.')
  const mint = address(opts.mint)
  const to = address(opts.to)
  const { decimals } = (await fetchMint(client.rpc, mint)).data
  const amount = toBaseUnits(opts.amount, decimals)
  if (!skipClientChecks()) {
    const balance = await getMyTokenBalance(wallet.address, opts.mint)
    if (amount > toBaseUnits(balance, decimals)) throw new Error(`You only have ${balance} ${MY_TOKEN.symbol}`)
  }
  const tokenProgram = TOKEN_PROGRAM_ADDRESS
  const [myAta] = await findAssociatedTokenPda({ mint, owner: wallet.address, tokenProgram })
  const [theirAta] = await findAssociatedTokenPda({ mint, owner: to, tokenProgram })
  const instructions: Instruction[] = [
    getCreateAssociatedTokenIdempotentInstruction({ payer: wallet, ata: theirAta, owner: to, mint }),
    getTransferCheckedInstruction({ source: myAta, mint, destination: theirAta, authority: wallet, amount, decimals }),
  ]
  if (opts.solForFees) {
    instructions.push(getTransferSolInstruction({ source: wallet, destination: to, amount: BigInt(FRIEND_SOL * 1e9) }))
  }
  return sendTx(wallet, instructions, opts)
}

// A Solana Pay link: solana:<address>?amount=5&spl-token=<mint>&label=...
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

// Reads a plain address or a solana: link. Returns null if it is neither.
export const readPayLink = (
  text: string,
): { to: string; mint: string | null; amount: string | null } | null => {
  const [path, query = ''] = text.trim().replace(/^solana:/i, '').split('?')
  let to: string
  try {
    to = decodeURIComponent(path)
  } catch {
    return null
  }
  if (!isAddress(to)) return null
  const params = new URLSearchParams(query)
  return { to, mint: params.get('spl-token'), amount: params.get('amount') }
}
