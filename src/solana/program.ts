import { address, generateKeyPairSigner } from '@solana/kit'
import { fetchMaybeToken, findAssociatedTokenPda, TOKEN_PROGRAM_ADDRESS } from '@solana-program/token'
import { MY_NFT, MY_PROGRAM_ID, MY_TOKEN } from '../config'
import { getMintNftInstructionAsync } from '../program/client'
import { getMyTokenBalance } from './balance'
import { client, sendTx, skipClientChecks, type AppWallet, type WriteOptions } from './client'
import { NETWORK } from './network'
import { getMyTokenMint } from './token'

// Asks YOUR program to mint the NFT. The program takes the payment and signs as the shop.
export const mintNftWithProgram = async (
  wallet: AppWallet,
  opts: WriteOptions = {},
): Promise<{ nftMint: string; signature: string }> => {
  const programId = MY_PROGRAM_ID[NETWORK]
  const tokenMint = getMyTokenMint()?.mint
  if (!programId) throw new Error('You have no program yet. Follow docs/09-your-first-program.md.')
  if (!tokenMint) throw new Error('You need to create your token first.')

  // The program checks all of this on chain too. We check first only to give a short, clear message.
  const paymentMint = address(tokenMint)
  const [payerTokens] = await findAssociatedTokenPda({ mint: paymentMint, owner: wallet.address, tokenProgram: TOKEN_PROGRAM_ADDRESS })
  if (!skipClientChecks()) {
    if (!(await fetchMaybeToken(client.rpc, payerTokens)).exists) throw new Error(`You don't have any ${MY_TOKEN.symbol} yet.`)
    if (Number(await getMyTokenBalance(wallet.address, tokenMint)) < MY_NFT.price) {
      throw new Error(`You need ${MY_NFT.price} ${MY_TOKEN.symbol}`)
    }
  }

  // src/program/client was made from the program's IDL (nft_shop.json). It knows every account the program needs.
  const nftMint = await generateKeyPairSigner()
  const instruction = await getMintNftInstructionAsync(
    { payer: wallet, paymentMint, payerTokens, nftMint },
    { programAddress: address(programId) },
  )
  const signature = await sendTx(wallet, [instruction], opts)
  return { nftMint: nftMint.address, signature }
}
