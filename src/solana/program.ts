import { ComputeBudgetProgram, Connection, Keypair, PublicKey } from '@solana/web3.js'
import { MY_NFT, MY_PROGRAM_ID, MY_TOKEN } from '../config'
import { getMyTokenBalance } from './balance'
import { getPriorityFee } from './fees'
import { NETWORK, RPC_URL } from './network'
import { getMyTokenMint } from './token'
import { skipClientChecks, type AppWallet, type WriteOptions } from './umi'

const PROGRAM_CU = 196_000 // measured up to 162,619 on devnet, plus 20%
const TOKEN_PROGRAM = new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA')
const ASSOCIATED_TOKEN_PROGRAM = new PublicKey('ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL')

export const mintNftWithProgram = async (
  wallet: AppWallet,
  opts: WriteOptions = {},
): Promise<{ nftMint: string; signature: string }> => {
  const { publicKey, signTransaction, signAllTransactions } = wallet
  if (!publicKey || !signTransaction || !signAllTransactions) throw new Error('Connect your wallet first.')
  const programId = MY_PROGRAM_ID[NETWORK]
  const tokenMint = getMyTokenMint()?.mint
  if (!programId) throw new Error('You have no program yet. Follow docs/09-your-first-program.md.')
  if (!tokenMint) throw new Error('You need to create your token first.')

  // The program checks all of this on chain too. We check first only to give a short, clear message.
  const connection = new Connection(RPC_URL, 'confirmed')
  const paymentMint = new PublicKey(tokenMint)
  const [payerTokens] = PublicKey.findProgramAddressSync(
    [publicKey.toBuffer(), TOKEN_PROGRAM.toBuffer(), paymentMint.toBuffer()],
    ASSOCIATED_TOKEN_PROGRAM,
  )
  if (!skipClientChecks()) {
    if (!(await connection.getAccountInfo(payerTokens))) throw new Error(`You don't have any ${MY_TOKEN.symbol} yet.`)
    if (Number(await getMyTokenBalance(publicKey.toBase58(), tokenMint)) < MY_NFT.price) {
      throw new Error(`You need ${MY_NFT.price} ${MY_TOKEN.symbol}`)
    }
  }

  const { AnchorProvider, Program } = await import('@anchor-lang/core')
  const idl = (await import('../program/nft_shop.json')).default
  const provider = new AnchorProvider(
    connection,
    {
      publicKey,
      signAllTransactions,
      signTransaction: async (tx) => {
        const signed = await signTransaction(tx)
        opts.onSigned?.()
        return signed
      },
    },
    { commitment: 'confirmed' },
  )
  const program = new Program({ ...idl, address: programId }, provider)

  const nftMint = Keypair.generate()
  const budget = [ComputeBudgetProgram.setComputeUnitLimit({ units: PROGRAM_CU })]
  if (NETWORK === 'mainnet-beta') {
    budget.push(ComputeBudgetProgram.setComputeUnitPrice({ microLamports: await getPriorityFee() }))
  }
  const request = program.methods
    .mintNft()
    .accountsPartial({ payer: publicKey, paymentMint, payerTokens, nftMint: nftMint.publicKey })
    .signers([nftMint])
    .preInstructions(budget)
  const signature = await request.rpc()
  return { nftMint: nftMint.publicKey.toBase58(), signature }
}
