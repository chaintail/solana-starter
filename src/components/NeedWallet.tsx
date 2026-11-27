import { testIds } from '../testIds'
import ConnectButton from './ConnectButton'

export default function NeedWallet() {
  return (
    <div className="card" data-testid={testIds.needWallet}>
      <p>Connect your wallet to continue.</p>
      <ConnectButton />
    </div>
  )
}
