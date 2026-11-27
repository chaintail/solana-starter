import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import TxStatus from '../components/TxStatus'
import { writesBlocked } from '../components/Notices'
import { NETWORK } from '../solana/network'
import { getSwapQuote, swapTokens, type SwapQuote, type SwapToken } from '../solana/swap'
import { testIds } from '../testIds'
import { useTx } from '../useTx'

const LIMIT = { SOL: 0.1, USDC: 20 }

export default function SwapPage() {
  const wallet = useWallet()
  const tx = useTx()
  const [from, setFrom] = useState<SwapToken>('SOL')
  const [amount, setAmount] = useState('')
  const [quote, setQuote] = useState<SwapQuote | null>(null)
  const [error, setError] = useState('')
  const [cooling, setCooling] = useState(false)

  const to: SwapToken = from === 'SOL' ? 'USDC' : 'SOL'
  const tooBig = Number(amount) > LIMIT[from]

  const cooldown = () => {
    setCooling(true)
    setTimeout(() => setCooling(false), 2000)
  }
  const flip = () => {
    setFrom(to)
    setQuote(null)
  }
  const getQuote = async () => {
    setError('')
    cooldown()
    try {
      setQuote(await getSwapQuote({ from, to, amount }))
    } catch (err) {
      setQuote(null)
      setError(err instanceof Error ? err.message : String(err))
    }
  }
  const swap = async () => {
    if (!quote || !wallet.publicKey || tooBig) return
    cooldown()
    // A quote with your address expires within a minute, so ask again right before signing.
    await tx.run(async (onSigned) => {
      const order = await getSwapQuote({ from, to, amount, taker: wallet.publicKey!.toBase58() })
      return swapTokens(wallet, order, { onSigned })
    })
  }

  return (
    <section>
      <h2>Swap SOL and USDC</h2>
      {NETWORK === 'devnet' && (
        <p className="card warn" data-testid={testIds.swapMainnetOnly}>
          Jupiter trades real tokens, so swap only works on mainnet. The price below is the live mainnet price.
        </p>
      )}
      <div className="card">
        <p>{from} to {to} <button data-testid={testIds.swapFlip} onClick={flip}>Flip</button></p>
        <label>
          Amount ({from})
          <input data-testid={testIds.swapAmount} inputMode="decimal" value={amount} onChange={(e) => { setAmount(e.target.value); setQuote(null) }} />
        </label>
        {tooBig && <p className="error">For this lesson the limit is {LIMIT[from]} {from}.</p>}
        <button data-testid={testIds.swapQuote} disabled={!amount || tooBig || cooling} onClick={getQuote}>Get price</button>
        {quote && (
          <>
            <p>You get about <b data-testid={testIds.swapOut}>{quote.outAmount} {to}</b></p>
            <p><small>Jupiter fee: {quote.feeBps / 100}%</small></p>
          </>
        )}
        {error && <p className="error">{error}</p>}
        <button data-testid={testIds.swapGo} disabled={NETWORK !== 'mainnet-beta' || tooBig || !quote || !wallet.publicKey || cooling || writesBlocked()} onClick={swap}>
          Swap
        </button>
        <TxStatus state={tx.state} />
      </div>
    </section>
  )
}
