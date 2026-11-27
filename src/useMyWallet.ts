import { useConnectedWallet } from '@solana/kit-plugin-wallet/react'
import { client, type AppWallet } from './solana/client'

// The connected wallet, or null. address is your public address; signer is what you pass to sendToken, mintMyNft, ...
export function useMyWallet(): { address: string; signer: AppWallet } | null {
  const connected = useConnectedWallet(client)
  if (!connected?.signer) return null
  return { address: connected.account.address, signer: connected.signer }
}
