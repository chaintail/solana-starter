import {
  SOLANA_ERROR__ACCOUNTS__ACCOUNT_NOT_FOUND, SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_NOT_FOUND,
  SOLANA_ERROR__TRANSACTION_ERROR__BLOCKHASH_NOT_FOUND, SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE,
  SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_RENT, SOLANA_ERROR__WALLET__NO_SIGNER_CONNECTED,
  SOLANA_ERROR__WALLET__NOT_CONNECTED,
} from '@solana/kit'
import { MY_TOKEN } from '../config'
import { NETWORK, NETWORK_LABEL } from './network'

const SYSTEM_PROGRAM = '11111111111111111111111111111111'
const TOKEN_PROGRAM = 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'

type Found = { text: string; logs: string[]; codes: unknown[] }
// Errors hide their text in different places. A Kit SolanaError keeps its facts in .context and the real reason in .cause.
// Collect the message, the program logs and the error codes from all of them.
const collect = (err: unknown, depth = 0): Found => {
  if (!err || typeof err !== 'object' || depth > 5) return { text: String(err ?? ''), logs: [], codes: [] }
  const e = err as {
    name?: string; message?: string; logs?: unknown; code?: unknown; cause?: unknown; error?: unknown
    context?: { __code?: unknown; __serverMessage?: string; logs?: unknown; statusCode?: unknown }
  }
  const logs = [e.logs, e.context?.logs].flatMap((l) => (Array.isArray(l) ? l.map(String) : []))
  const inner = [e.cause, e.error].map((x) => collect(x, depth + 1))
  return {
    text: [e.name, e.message, e.context?.__serverMessage, ...inner.map((i) => i.text)].filter(Boolean).join('\n'),
    logs: [...logs, ...inner.flatMap((i) => i.logs)],
    codes: [e.code, e.context?.__code, e.context?.statusCode, ...inner.flatMap((i) => i.codes)],
  }
}
const NO_SOL = [SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_NOT_FOUND, SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE, SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_RENT]
const WRONG_NETWORK = [SOLANA_ERROR__TRANSACTION_ERROR__BLOCKHASH_NOT_FOUND, SOLANA_ERROR__ACCOUNTS__ACCOUNT_NOT_FOUND]
const NOT_CONNECTED = [SOLANA_ERROR__WALLET__NOT_CONNECTED, SOLANA_ERROR__WALLET__NO_SIGNER_CONNECTED]

// Errors this app throws itself before anything is sent. Their text is already plain.
const OWN_ERRORS = /^(You only have|You need|You don't have any|Too many decimal places|Not a number|Too big|That is not a Solana address|Jupiter: |Swap only works|Get a price|Connect your wallet first|This wallet cannot sign here|You have no program yet)/

export const explainError = (err: unknown): string => {
  const { text, logs, codes } = collect(err)
  const all = text + '\n' + logs.join('\n')
  const has = (list: number[]) => codes.some((code) => list.includes(code as number))
  const symbol = MY_TOKEN.symbol
  const failed = [...all.matchAll(/Program (\w+) failed: custom program error: 0x([0-9a-f]+)/gi)].pop()
  const program = failed?.[1]
  const code = failed ? parseInt(failed[2], 16) : null
  const anchor = /Error Code: (\w+)\. Error Number: (\d+)/.exec(all)
  const anchorCode = anchor ? Number(anchor[2]) : code

  if (has(NOT_CONNECTED) || /WalletNotConnectedError|not connected/i.test(all)) return 'Connect your wallet first.'
  if (/User rejected/i.test(all) || codes.includes(4001)) return 'You cancelled in your wallet.'
  if (err instanceof Error && OWN_ERRORS.test(err.message)) return err.message
  if ((program === SYSTEM_PROGRAM && code === 1) || has(NO_SOL) || /insufficient lamports|no record of a prior credit/i.test(all)) {
    return NETWORK === 'devnet' ? 'Not enough SOL. On Devnet, ask the organiser or use faucet.solana.com.' : 'Not enough SOL.'
  }
  if (program === TOKEN_PROGRAM && code === 1) return `You don't have enough ${symbol}.`
  if (anchor || (program && program !== SYSTEM_PROGRAM && program !== TOKEN_PROGRAM)) {
    if (anchorCode === 6000 || /NotEnoughTokens/.test(all)) return `You don't have enough ${symbol}.`
    if (anchorCode === 3012) return `You don't have any ${symbol} yet.`
    if (anchorCode === 2012) return `This NFT shop only takes ${symbol}. Check MY_TOKEN_MINT in the program and in config.ts.`
  }
  if (has(WRONG_NETWORK) || /Blockhash not found|could not find account|AccountNotFound/i.test(all)) {
    return `Something on the network did not match. Check that Phantom is set to ${NETWORK_LABEL}.`
  }
  if (codes.includes(429) || /\b429\b|Too many requests/i.test(all)) return 'The server is busy. Wait a few seconds and try again.'
  if (codes.includes(403) || /\b403\b/.test(all)) {
    return 'Your RPC refused the request. If you use a Helius key, add your site and localhost to Allowed Domains.'
  }
  if (/Transaction too large/i.test(all)) return 'The transaction is too big. This is a bug in the app, please report it.'
  // Otherwise the program's own words: its last log line before it failed (for example "Name too long").
  const failedAt = logs.map((line) => / failed: /.test(line)).lastIndexOf(true)
  const lastWords = failedAt > 0 ? logs.slice(0, failedAt).reverse().find((line) => line.startsWith('Program log: ')) : undefined
  const refused = logs.find((line) => /Error Message:|Program log: Error/.test(line)) ?? lastWords
  if (refused) return 'The network refused this transaction: ' + refused.replace(/^Program log: /, '')
  return 'Something went wrong. Open Details and show it to a mentor.'
}
