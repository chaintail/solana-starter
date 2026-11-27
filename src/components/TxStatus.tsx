import { NETWORK_LABEL, explorerTxUrl } from '../solana/network'
import { testIds } from '../testIds'
import type { TxState } from '../useTx'

export default function TxStatus({ state }: { state: TxState }) {
  if (state.kind === 'waiting') return <p data-testid={testIds.txWaiting}>Approve in your wallet</p>
  if (state.kind === 'sending') return <p data-testid={testIds.txSending}>Sending to {NETWORK_LABEL}...</p>
  if (state.kind === 'success') {
    return (
      <p data-testid={testIds.txSuccess}>
        Done!{' '}
        <a data-testid={testIds.explorerLink} href={explorerTxUrl(state.signature)} target="_blank" rel="noreferrer">
          View on Solana Explorer
        </a>
      </p>
    )
  }
  if (state.kind === 'error') {
    return (
      <div className="error" data-testid={testIds.txError}>
        <p>{state.text}</p>
        <details data-testid={testIds.txErrorDetails}>
          <summary>Details</summary>
          <pre>{state.details}</pre>
        </details>
      </div>
    )
  }
  return null
}
