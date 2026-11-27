import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import NeedWallet from '../components/NeedWallet'
import { DevnetTokenElsewhere, LocalhostNote, NeedSol, writesBlocked } from '../components/Notices'
import QrCode from '../components/QrCode'
import TxStatus from '../components/TxStatus'
import { MY_TOKEN } from '../config'
import { checkNames, checkSupply } from '../configCheck'
import { estimateCost, getMyTokenBalance } from '../solana/balance'
import { NETWORK, editConfigUrl } from '../solana/network'
import { createMyToken, getMyTokenMint, getTokenInfo } from '../solana/token'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'
import { useTx } from '../useTx'

export default function TokenPage() {
  const { publicKey } = useWallet()
  return (
    <section>
      <h2>My token</h2>
      <DevnetTokenElsewhere />
      {publicKey ? <TokenCard address={publicKey.toBase58()} /> : <NeedWallet />}
    </section>
  )
}

function TokenCard({ address }: { address: string }) {
  const wallet = useWallet()
  const tx = useTx()
  const [known, setKnown] = useState(getMyTokenMint())
  const [supply, setSupply] = useState(String(MY_TOKEN.supply))
  const [decimals, setDecimals] = useState(String(MY_TOKEN.decimals))
  const cost = useAsync(() => estimateCost('token'), [])

  const decimalsValue = /^\d$/.test(decimals.trim()) ? Number(decimals) : NaN
  const problem = checkNames() || checkSupply(supply, decimalsValue)

  const create = () =>
    tx.run(async (onSigned) => {
      const made = await createMyToken(wallet, { supply, decimals: decimalsValue, onSigned })
      setKnown({ mint: made.mint, from: 'browser' })
      return made.signature
    })

  const form = (
    <div className="card">
      <NeedSol address={address} />
      <LocalhostNote />
      <p>Name: <b data-testid={testIds.tokenName}>{MY_TOKEN.name}</b></p>
      <p>Symbol: <b data-testid={testIds.tokenSymbol}>{MY_TOKEN.symbol}</b></p>
      <p><small>Change these in src/config.ts</small></p>
      <img className="logo" src={import.meta.env.BASE_URL + 'token/image.png'} alt="Token logo" />
      <label>
        Supply
        <input data-testid={testIds.tokenSupply} inputMode="numeric" value={supply} onChange={(e) => setSupply(e.target.value)} />
      </label>
      <details>
        <summary>Advanced</summary>
        <label>
          Decimals
          <input data-testid={testIds.tokenDecimals} inputMode="numeric" value={decimals} onChange={(e) => setDecimals(e.target.value)} />
        </label>
      </details>
      <p data-testid={testIds.tokenCost}>
        {cost.data !== undefined ? `Creating your token costs about ${cost.data.toFixed(3)} SOL.` : ''}
      </p>
      {problem && <p className="error">{problem}</p>}
      <button data-testid={testIds.createToken} disabled={!!problem || writesBlocked() || tx.state.kind === 'waiting' || tx.state.kind === 'sending'} onClick={create}>
        Create my token
      </button>
    </div>
  )

  return (
    <>
      {known ? <TokenDetails address={address} mint={known.mint} from={known.from} /> : form}
      <TxStatus state={tx.state} />
    </>
  )
}

function TokenDetails({ address, mint, from }: { address: string; mint: string; from: 'config' | 'browser' }) {
  const info = useAsync(() => getTokenInfo(mint), [mint])
  const balance = useAsync(() => getMyTokenBalance(address, mint), [address, mint])
  const snippet = NETWORK === 'devnet' ? `devnet: "${mint}",` : `"mainnet-beta": "${mint}",`
  const editUrl = editConfigUrl()

  return (
    <div className="card">
      {info.loading && <p data-testid={testIds.loading}>Loading...</p>}
      {info.error && <p className="error">Could not read your token from the network yet. Try again in a moment.</p>}
      {info.data?.image && <img className="logo" src={info.data.image} alt="Token logo" />}
      <p>{info.data?.name || MY_TOKEN.name} ({info.data?.symbol || MY_TOKEN.symbol})</p>
      {info.data && <p>Supply: {info.data.supply}</p>}
      <p>I have: <b data-testid={testIds.tokenBalance}>{balance.data ?? '...'}</b></p>
      <p>Mint address: <code data-testid={testIds.tokenMint}>{mint}</code></p>
      {from === 'config' ? (
        <p data-testid={testIds.tokenSaved}>Saved in config</p>
      ) : (
        <>
          <h3>Save your token in config</h3>
          <p>Paste this line into MY_TOKEN_MINT in src/config.ts:</p>
          <pre data-testid={testIds.configSnippet}>{snippet}</pre>
          <button onClick={() => navigator.clipboard.writeText(snippet)}>Copy</button>
          {editUrl && <p><a data-testid={testIds.editConfigLink} href={editUrl} target="_blank" rel="noreferrer">Edit config on GitHub</a></p>}
          <p>Until you paste it and push, only this browser remembers your token. Your friends will not see it.</p>
        </>
      )}
      <QrCode value={mint} caption="Mint address" testId={testIds.tokenMintQr} />
    </div>
  )
}
