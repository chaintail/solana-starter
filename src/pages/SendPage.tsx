import { lazy, Suspense, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import NeedWallet from '../components/NeedWallet'
import { DevnetTokenElsewhere, NeedSol, writesBlocked } from '../components/Notices'
import QrCode from '../components/QrCode'
import TxStatus from '../components/TxStatus'
import { APP, MY_TOKEN } from '../config'
import { toBaseUnits } from '../solana/amounts'
import { getMyTokenBalance } from '../solana/balance'
import { NETWORK } from '../solana/network'
import { makePayLink, readPayLink, sendToken } from '../solana/send'
import { skipClientChecks } from '../solana/umi'
import { getMyTokenMint, getTokenInfo } from '../solana/token'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'
import { useTx } from '../useTx'

const QrScanner = lazy(() => import('../components/QrScanner'))

export default function SendPage() {
  const { publicKey } = useWallet()
  const mint = getMyTokenMint()?.mint
  return (
    <section>
      <h2>Send by QR</h2>
      <DevnetTokenElsewhere />
      {!publicKey && <NeedWallet />}
      {publicKey && !mint && (
        <p className="card" data-testid={testIds.needTokenMint}>You need a token first. <a href="#/token">Create it here</a>.</p>
      )}
      {publicKey && mint && <SendTabs address={publicKey.toBase58()} mint={mint} />}
    </section>
  )
}

function SendTabs({ address, mint }: { address: string; mint: string }) {
  const [tab, setTab] = useState<'receive' | 'send'>('receive')
  return (
    <>
      <NeedSol address={address} />
      <div className="tabs">
        <button data-testid={testIds.tabReceive} className={tab === 'receive' ? 'active' : ''} onClick={() => setTab('receive')}>Receive</button>
        <button data-testid={testIds.tabSend} className={tab === 'send' ? 'active' : ''} onClick={() => setTab('send')}>Send</button>
      </div>
      {tab === 'receive' ? <Receive address={address} mint={mint} /> : <Send address={address} mint={mint} />}
    </>
  )
}

function Receive({ address, mint }: { address: string; mint: string }) {
  const [amount, setAmount] = useState('')
  const link = makePayLink({ to: address, mint, amount, label: APP.name })
  return (
    <div className="card">
      <label>
        Amount (optional)
        <input data-testid={testIds.receiveAmount} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <p>Asking for {MY_TOKEN.symbol}</p>
      <QrCode value={link} testId={testIds.receiveQr} />
      <p><code data-testid={testIds.receiveLink}>{link}</code></p>
    </div>
  )
}

function Send({ address, mint }: { address: string; mint: string }) {
  const wallet = useWallet()
  const tx = useTx()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [solToo, setSolToo] = useState(true)
  const [scanning, setScanning] = useState(false)
  const [scanError, setScanError] = useState('')
  const balance = useAsync(() => getMyTokenBalance(address, mint), [address, mint])
  const info = useAsync(() => getTokenInfo(mint), [mint])

  const parsed = to ? readPayLink(to) : null
  const invalid = to !== '' && !parsed
  const amountProblem = amount ? checkAmount(amount, info.data?.decimals ?? MY_TOKEN.decimals) : ''
  const tooMuch = !skipClientChecks() && balance.data !== undefined && amount !== '' && !amountProblem && Number(amount) > Number(balance.data)
  const busy = tx.state.kind === 'waiting' || tx.state.kind === 'sending'

  const fill = (text: string) => {
    const link = readPayLink(text)
    setTo(link ? link.to : text)
    if (link?.amount && (!link.mint || link.mint === mint)) setAmount(link.amount)
  }
  const onScanError = (kind: string) => {
    setScanning(false)
    setScanError(kind === 'insecure-context' ? 'The camera needs https. ' : kind === 'permission-denied' ? 'The camera is blocked. ' : 'No camera found. ')
  }

  const send = async () => {
    if (!parsed) return
    await tx.run((onSigned) =>
      sendToken(wallet, { to: parsed.to, mint, amount, solForFees: NETWORK === 'devnet' && solToo, onSigned }),
    )
    balance.reload()
  }

  return (
    <div className="card">
      <button data-testid={testIds.scanButton} onClick={() => { setScanError(''); setScanning(!scanning) }}>Scan QR</button>
      {scanning && (
        <Suspense fallback={<p data-testid={testIds.loading}>Loading...</p>}>
          <QrScanner onText={(text) => { setScanning(false); fill(text) }} onError={onScanError} />
        </Suspense>
      )}
      {scanError && <p className="error" data-testid={testIds.scanError}>{scanError}Paste the address instead.</p>}
      <label>
        To (address or link)
        <input data-testid={testIds.sendTo} value={to} onChange={(e) => fill(e.target.value.trim())} />
      </label>
      {invalid && <p className="error" data-testid={testIds.sendInvalid}>That is not a Solana address.</p>}
      <label>
        Amount ({MY_TOKEN.symbol})
        <input data-testid={testIds.sendAmount} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      {amountProblem && <p className="error">{amountProblem}</p>}
      <p><small>You have {balance.data ?? '...'} {MY_TOKEN.symbol}</small></p>
      {tooMuch && <p className="error" data-testid={testIds.sendTooMuch}>You only have {balance.data} {MY_TOKEN.symbol}.</p>}
      {NETWORK === 'devnet' && (
        <label className="check">
          <input data-testid={testIds.sendSolToo} type="checkbox" checked={solToo} onChange={(e) => setSolToo(e.target.checked)} />
          Also send 0.025 SOL so they can pay fees
        </label>
      )}
      <button data-testid={testIds.sendToken} disabled={!parsed || !amount || !!amountProblem || tooMuch || busy || writesBlocked()} onClick={send}>
        Send
      </button>
      <TxStatus state={tx.state} />
    </div>
  )
}

const checkAmount = (amount: string, decimals: number) => {
  try {
    toBaseUnits(amount, decimals)
    return ''
  } catch (err) {
    return (err as Error).message
  }
}
