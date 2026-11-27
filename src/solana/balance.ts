import { address } from '@solana/kit'
import { fetchMaybeToken, fetchMint, findAssociatedTokenPda, TOKEN_PROGRAM_ADDRESS } from '@solana-program/token'
import { fromBaseUnits } from './amounts'
import { client } from './client'

export const getMyBalance = async (owner: string): Promise<number> => {
  const { value: lamports } = await client.rpc.getBalance(address(owner)).send()
  return Number(lamports) / 1e9
}

export const getMyTokenBalance = async (owner: string, mint: string): Promise<string> => {
  const [ata] = await findAssociatedTokenPda({ mint: address(mint), owner: address(owner), tokenProgram: TOKEN_PROGRAM_ADDRESS })
  const [account, mintAccount] = await Promise.all([fetchMaybeToken(client.rpc, ata), fetchMint(client.rpc, address(mint))])
  return fromBaseUnits(account.exists ? account.data.amount : 0n, mintAccount.data.decimals)
}

// Account sizes in bytes: mint 82, token account 165, metadata 679, master edition 282.
export const estimateCost = async (kind: 'token' | 'nft'): Promise<number> => {
  const sizes = kind === 'token' ? [82, 165, 679] : [82, 165, 679, 282]
  const rents = await Promise.all(sizes.map((bytes) => client.rpc.getMinimumBalanceForRentExemption(BigInt(bytes)).send()))
  const lamports = rents.reduce((sum, rent) => sum + Number(rent), 0)
  const metaplexFee = 0.01
  const txFees = 0.00002
  return lamports / 1e9 + metaplexFee + txFees
}
