import { useWallet } from '@solana/wallet-adapter-react'
import Address from '../components/Address'
import NeedWallet from '../components/NeedWallet'
import { NeedSol } from '../components/Notices'
import QrCode from '../components/QrCode'
import { getMyBalance, getMyTokenBalance } from '../solana/balance'
import { FAUCET_URL, NETWORK } from '../solana/network'
import { getMyTokenMint } from '../solana/token'
import { makePayLink } from '../solana/send'
import { MY_TOKEN } from '../config'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'

export default function WalletPage() {
  const { publicKey } = useWallet()
  return publicKey ? <WalletCard address={publicKey.toBase58()} /> : <NeedWallet />
}

function WalletCard({ address }: { address: string }) {
  const mint = getMyTokenMint()?.mint
  const sol = useAsync(() => getMyBalance(address), [address])
  const token = useAsync(() => (mint ? getMyTokenBalance(address, mint) : Promise.resolve('0')), [address, mint])
  const refresh = () => {
    sol.reload()
    token.reload()
  }

  return (
    <section>
      <h2>My wallet</h2>
      <NeedSol address={address} />
      <div className="card">
        <p>Address: <Address address={address} testId={testIds.myAddress} /></p>
        <p>SOL: <b data-testid={testIds.solBalance}>{sol.data !== undefined ? sol.data.toFixed(4) : sol.error ? 'could not load' : '...'}</b></p>
        {mint && <p>{MY_TOKEN.symbol}: <b data-testid={testIds.tokenBalance}>{token.data ?? '...'}</b></p>}
        <button data-testid={testIds.refreshBalance} onClick={refresh}>Refresh</button>
      </div>
      {NETWORK === 'devnet' && (
        <>
          <div className="card">
            <h3>Ask the organiser for SOL</h3>
            <p>Show this QR to the organiser. Devnet SOL is free test money.</p>
            <QrCode value={makePayLink({ to: address })} caption={address} testId={testIds.organiserQr} />
          </div>
          <div className="card">
            <h3>Or get it yourself</h3>
            <a data-testid={testIds.faucetLink} href={FAUCET_URL} target="_blank" rel="noreferrer"
              onClick={() => navigator.clipboard.writeText(address)}>
              Copy my address and open the faucet
            </a>
          </div>
        </>
      )}
    </section>
  )
}
