import {
  appendTransactionMessageInstructions, assertIsTransactionWithBlockhashLifetime, createClient, createDefaultRpcTransport,
  createSolanaRpcFromTransport, createSolanaRpcSubscriptions, createTransactionMessage, getSignatureFromTransaction,
  isSolanaError, pipe, sendAndConfirmTransactionFactory, setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash, signTransactionMessageWithSigners, SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR,
  type Instruction, type RpcTransport, type TransactionSigner,
} from '@solana/kit'
import { walletWithoutSigner } from '@solana/kit-plugin-wallet'
import {
  estimateComputeUnitLimitFactory, getSetComputeUnitPriceInstruction, updateOrAppendSetComputeUnitLimitInstruction,
} from '@solana-program/compute-budget'
import { getPriorityFee } from './fees'
import { NETWORK, RPC_URL } from './network'

// The connected wallet. It knows its address and can sign.
export type AppWallet = TransactionSigner
export type WriteOptions = { onSigned?: () => void }

// The public RPC answers 429 (too many requests) when a whole room shares one internet connection.
// Then we wait a moment and ask again, up to 4 times.
const http = createDefaultRpcTransport({ url: RPC_URL })
const patientHttp: RpcTransport = async (request) => {
  for (let attempt = 1; ; attempt++) {
    try {
      return await http(request)
    } catch (err) {
      const busy = isSolanaError(err, SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR) && err.context.statusCode === 429
      if (!busy || attempt === 4) throw err
      await new Promise((wait) => setTimeout(wait, 1000 * attempt))
    }
  }
}

// One client for the whole app: client.rpc talks to the network, client.wallet finds the wallets in the browser.
export const client = createClient()
  .use(() => ({
    rpc: createSolanaRpcFromTransport(patientHttp),
    rpcSubscriptions: createSolanaRpcSubscriptions(RPC_URL.replace(/^http/, 'ws')),
  }))
  .use(walletWithoutSigner({ chain: NETWORK === 'mainnet-beta' ? 'solana:mainnet' : 'solana:devnet' }))

const estimateUnits = estimateComputeUnitLimitFactory({ rpc: client.rpc })
const sendAndConfirm = sendAndConfirmTransactionFactory({ rpc: client.rpc, rpcSubscriptions: client.rpcSubscriptions })

// Puts the instructions in one transaction, asks the wallet to sign, then sends it through our own RPC.
export const sendTx = async (wallet: AppWallet, instructions: Instruction[], opts: WriteOptions = {}): Promise<string> => {
  const { value: blockhash } = await client.rpc.getLatestBlockhash().send()
  const fee = await getPriorityFee()
  const message = pipe(
    createTransactionMessage({ version: 0 }),
    (tx) => setTransactionMessageFeePayerSigner(wallet, tx),
    (tx) => setTransactionMessageLifetimeUsingBlockhash(blockhash, tx),
    (tx) => appendTransactionMessageInstructions([
      ...(fee ? [getSetComputeUnitPriceInstruction({ microLamports: fee })] : []),
      ...instructions,
    ], tx),
  )
  // A test run on the network: how much work (compute units) this takes. It also fails here if the transaction would fail.
  const used = await estimateUnits(message)
  // Ask for a little more than the test run used, then let the wallet sign.
  const signed = await signTransactionMessageWithSigners(updateOrAppendSetComputeUnitLimitInstruction(Math.ceil(used * 1.2) + 1000, message))
  opts.onSigned?.()
  assertIsTransactionWithBlockhashLifetime(signed)
  await sendAndConfirm(signed, { commitment: 'confirmed' })
  return getSignatureFromTransaction(signed)
}

// Test builds only: lets the test kit skip the checks the page makes before sending.
export const skipClientChecks = (): boolean =>
  import.meta.env.VITE_E2E === '1' && (globalThis as { __e2eSkipClientChecks?: boolean }).__e2eSkipClientChecks === true
