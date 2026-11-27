import { useWallets } from '@solana/kit-plugin-wallet/react'
import { client } from '../solana/client'
import { testIds } from '../testIds'

const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export default function OpenInPhantom() {
  const wallets = useWallets(client)
  if (!isIos() || window.phantom?.solana || wallets.length > 0) return null
  const url = `https://phantom.com/ul/browse/${encodeURIComponent(location.href)}?ref=${encodeURIComponent(location.origin)}`
  return <a className="button" href={url} data-testid={testIds.openInPhantom}>Open in Phantom</a>
}
