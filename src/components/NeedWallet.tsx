import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { testIds } from '../testIds'

export default function NeedWallet() {
  return (
    <div className="card" data-testid={testIds.needWallet}>
      <p>Connect your wallet to continue.</p>
      <WalletMultiButton />
    </div>
  )
}
