import { useState } from 'react'
import { explainError } from './solana/errors'

export type TxState =
  | { kind: 'idle' }
  | { kind: 'waiting' }
  | { kind: 'sending' }
  | { kind: 'success'; signature: string }
  | { kind: 'error'; text: string; details: string }

let busy = false
export const isBusy = () => busy

// The text behind "Details": each error message, its cause, and the program logs if there are any.
const describe = (err: unknown, depth = 0): string => {
  const message = err instanceof Error ? err.message : String(err)
  const e = err as { logs?: string[]; context?: { logs?: string[] }; cause?: unknown }
  const logs = e?.logs ?? e?.context?.logs
  const cause = e?.cause && depth < 5 ? '\n' + describe(e.cause, depth + 1) : ''
  return (logs ? message + '\n' + logs.join('\n') : message) + cause
}

// run() takes a function that returns a signature. Call onSigned() when the wallet has signed.
export function useTx() {
  const [state, setState] = useState<TxState>({ kind: 'idle' })
  const run = async (fn: (onSigned: () => void) => Promise<string>) => {
    busy = true
    setState({ kind: 'waiting' })
    try {
      const signature = await fn(() => setState({ kind: 'sending' }))
      setState({ kind: 'success', signature })
    } catch (err) {
      setState({ kind: 'error', text: explainError(err), details: describe(err) })
    } finally {
      busy = false
    }
  }
  return { state, run }
}
