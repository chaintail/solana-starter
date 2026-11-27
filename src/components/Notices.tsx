import { MY_TOKEN_MINT } from '../config'
import { getMyBalance } from '../solana/balance'
import { NETWORK, getConfigProblem } from '../solana/network'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'

export function NeedSol({ address }: { address: string }) {
  const balance = useAsync(() => getMyBalance(address), [address])
  if (NETWORK !== 'devnet' || balance.data !== 0) return null
  return (
    <div className="card warn" data-testid={testIds.needSol}>
      <p>You need devnet SOL first.</p>
      <p><a href="#/wallet">Get it on the Wallet page</a>. Is Phantom set to Solana Devnet?</p>
    </div>
  )
}

export function DevnetTokenElsewhere() {
  if (NETWORK !== 'mainnet-beta' || MY_TOKEN_MINT['mainnet-beta'] || !MY_TOKEN_MINT.devnet) return null
  return (
    <p className="card warn" data-testid={testIds.devnetTokenElsewhere}>
      Your token lives on Devnet. Devnet and Mainnet are separate networks, so it does not show here.
      To go back, set VITE_NETWORK to devnet.
    </p>
  )
}

export function LocalhostNote() {
  if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return null
  return (
    <p className="card warn" data-testid={testIds.localhostUriNote}>
      Create your real token on your GitHub Pages site so Phantom can show its logo.
    </p>
  )
}

export const writesBlocked = () => getConfigProblem() !== null
