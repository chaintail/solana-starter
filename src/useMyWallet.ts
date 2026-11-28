import { useConnectedWallet } from '@solana/kit-plugin-wallet/react'
import { client, type AppWallet } from './solana/client'

// The connected wallet, or null. wallet.address is your public address; pass wallet to sendToken, mintMyNft, ...
export function useMyWallet(): AppWallet | null {
  return useConnectedWallet(client)?.signer ?? null
}
