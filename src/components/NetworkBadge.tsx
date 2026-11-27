import { NETWORK_LABEL } from '../solana/network'
import { testIds } from '../testIds'

export default function NetworkBadge() {
  return <span className="badge" data-testid={testIds.networkBadge}>{NETWORK_LABEL}</span>
}
