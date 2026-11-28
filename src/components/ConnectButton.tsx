import { useState } from 'react'
import { useConnect, useConnectedWallet, useDisconnect, useWallets } from '@solana/kit-plugin-wallet/react'
import { client } from '../solana/client'
import { testIds } from '../testIds'

// "Select Wallet" lists the wallets this browser has (Wallet Standard). When connected it shows your address.
export default function ConnectButton() {
  const wallets = useWallets(client)
  const connected = useConnectedWallet(client)
  const connect = useConnect(client)
  const disconnect = useDisconnect(client)
  const [open, setOpen] = useState(false)
  const address = connected?.account.address
  const failed = !address && !!connect.error && (connect.error as Error).name !== 'AbortError'
  // The clipboard only works on https or localhost. On http://192.168... it is missing, so we just close the menu.
  const copy = () => navigator.clipboard?.writeText(address ?? '').catch(() => {})

  return (
    <span className="wallet">
      <button data-testid={testIds.walletButton} disabled={connect.isRunning} onClick={() => setOpen(!open)}>
        {address ? address.slice(0, 4) + '..' + address.slice(-4) : connect.isRunning ? 'Connecting...' : 'Select Wallet'}
      </button>
      {open && address && (
        <span className="wallet-menu">
          <button onClick={() => { copy(); setOpen(false) }}>Copy address</button>
          <button onClick={() => { disconnect.dispatch(); setOpen(false) }}>Disconnect</button>
        </span>
      )}
      {open && !address && (
        <span className="wallet-menu">
          {wallets.map((wallet) => (
            <button key={wallet.name} onClick={() => { connect.dispatch(wallet); setOpen(false) }}>
              <img src={wallet.icon} alt="" width={24} height={24} /> {wallet.name}
            </button>
          ))}
          {wallets.length === 0 && <span>No wallet found. Install Phantom, or open this page inside the Phantom app.</span>}
        </span>
      )}
      {failed && <small className="error"> Could not connect. Open your wallet and try again.</small>}
    </span>
  )
}
