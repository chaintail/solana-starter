import { useConnectedWallet } from '@solana/kit-plugin-wallet/react'
import { client } from '../solana/client'
import { NETWORK_LABEL } from '../solana/network'
import { testIds } from '../testIds'
import ConnectButton from './ConnectButton'

export default function NeedWallet() {
  // Connected, but this wallet cannot sign here (for example a watch-only wallet, or one without this network).
  const cannotSign = !!useConnectedWallet(client)
  return (
    <div className="card" data-testid={testIds.needWallet}>
      <p>{cannotSign ? `This wallet cannot sign on ${NETWORK_LABEL}. Disconnect and choose another wallet.` : 'Connect your wallet to continue.'}</p>
      <ConnectButton />
    </div>
  )
}
