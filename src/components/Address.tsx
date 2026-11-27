import { explorerAddressUrl } from '../solana/network'

export default function Address({ address, testId }: { address: string; testId?: string }) {
  const short = address.slice(0, 4) + '...' + address.slice(-4)
  return (
    <span className="address">
      <code data-testid={testId} title={address}>{short}</code>{' '}
      <button onClick={() => navigator.clipboard.writeText(address)}>Copy</button>{' '}
      <a href={explorerAddressUrl(address)} target="_blank" rel="noreferrer">Explorer</a>
    </span>
  )
}
