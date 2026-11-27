import {
  appendTransactionMessageInstructions, assertIsTransactionWithBlockhashLifetime, createClient, createTransactionMessage, getSignatureFromTransaction, pipe,
  sendAndConfirmTransactionFactory, setTransactionMessageFeePayerSigner, setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners, type Instruction, type TransactionSigner,
} from '@solana/kit'
import { solanaRpcConnection } from '@solana/kit-plugin-rpc'
import { walletWithoutSigner } from '@solana/kit-plugin-wallet'
import {
  estimateComputeUnitLimitFactory, getSetComputeUnitLimitInstruction, getSetComputeUnitPriceInstruction,
} from '@solana-program/compute-budget'
import { getPriorityFee } from './fees'
import { NETWORK, RPC_URL } from './network'

// The connected wallet. It knows its address and can sign.
export type AppWallet = TransactionSigner
export type WriteOptions = { onSigned?: () => void }

// One client for the whole app: client.rpc talks to the network, client.wallet finds the wallets in the browser.
export const client = createClient()
  .use(solanaRpcConnection({ rpcUrl: RPC_URL }))
  .use(walletWithoutSigner({ chain: NETWORK === 'mainnet-beta' ? 'solana:mainnet' : 'solana:devnet' }))

const estimateUnits = estimateComputeUnitLimitFactory({ rpc: client.rpc })
const sendAndConfirm = sendAndConfirmTransactionFactory({ rpc: client.rpc, rpcSubscriptions: client.rpcSubscriptions })

// Puts the instructions in one transaction, asks the wallet to sign, then sends it through our own RPC.
export const sendTx = async (wallet: AppWallet, instructions: Instruction[], opts: WriteOptions = {}): Promise<string> => {
  const { value: blockhash } = await client.rpc.getLatestBlockhash().send()
  const fee = await getPriorityFee()
  const build = (units: number) => pipe(
    createTransactionMessage({ version: 0 }),
    (tx) => setTransactionMessageFeePayerSigner(wallet, tx),
    (tx) => setTransactionMessageLifetimeUsingBlockhash(blockhash, tx),
    (tx) => appendTransactionMessageInstructions([
      getSetComputeUnitLimitInstruction({ units }),
      ...(fee ? [getSetComputeUnitPriceInstruction({ microLamports: fee })] : []),
      ...instructions,
    ], tx),
  )
  // A test run on the network: how much work (compute units) this takes. It also fails here if the transaction would fail.
  const used = await estimateUnits(build(1_400_000))
  const signed = await signTransactionMessageWithSigners(build(Math.ceil(used * 1.2) + 1000))
  opts.onSigned?.()
  assertIsTransactionWithBlockhashLifetime(signed)
  await sendAndConfirm(signed, { commitment: 'confirmed' })
  return getSignatureFromTransaction(signed)
}

// Test builds only: lets the test kit skip the checks the page makes before sending.
export const skipClientChecks = (): boolean =>
  import.meta.env.VITE_E2E === '1' && (globalThis as { __e2eSkipClientChecks?: boolean }).__e2eSkipClientChecks === true
