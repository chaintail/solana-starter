import {
  createDefaultAuthorizationCache, createDefaultChainSelector, createDefaultWalletNotFoundHandler, registerMwa,
} from '@solana-mobile/wallet-standard-mobile'
import { APP } from '../config'
import { NETWORK, SITE_URL } from './network'

// Android only: adds "Mobile Wallet Adapter" to the wallet list, so Chrome can open the Phantom or Solflare app to sign.
export const addMobileWallet = (): void =>
  registerMwa({
    appIdentity: { name: APP.name, uri: SITE_URL, icon: 'icon-192.png' },
    authorizationCache: createDefaultAuthorizationCache(),
    chains: [NETWORK === 'mainnet-beta' ? 'solana:mainnet' : 'solana:devnet'],
    chainSelector: createDefaultChainSelector(),
    onWalletNotFound: createDefaultWalletNotFoundHandler(),
  })
