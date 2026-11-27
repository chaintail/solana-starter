import { publicKey } from '@metaplex-foundation/umi'
import { fetchMint, findAssociatedTokenPda, safeFetchToken } from '@metaplex-foundation/mpl-toolbox'
import { fromBaseUnits } from './amounts'
import { getUmi } from './umi'

export const getMyBalance = async (address: string): Promise<number> => {
  const sol = await getUmi().rpc.getBalance(publicKey(address))
  return Number(sol.basisPoints) / 1e9
}

export const getMyTokenBalance = async (address: string, mint: string): Promise<string> => {
  const umi = getUmi()
  const [ata] = findAssociatedTokenPda(umi, { mint: publicKey(mint), owner: publicKey(address) })
  const [account, mintAccount] = await Promise.all([safeFetchToken(umi, ata), fetchMint(umi, publicKey(mint))])
  return fromBaseUnits(account?.amount ?? 0n, mintAccount.decimals)
}

// Account sizes in bytes: mint 82, token account 165, metadata 679, master edition 282.
export const estimateCost = async (kind: 'token' | 'nft'): Promise<number> => {
  const sizes = kind === 'token' ? [82, 165, 679] : [82, 165, 679, 282]
  const rents = await Promise.all(sizes.map((bytes) => getUmi().rpc.getRent(bytes)))
  const lamports = rents.reduce((sum, rent) => sum + Number(rent.basisPoints), 0)
  const metaplexFee = 0.01
  const txFees = 0.00002
  return lamports / 1e9 + metaplexFee + txFees
}
