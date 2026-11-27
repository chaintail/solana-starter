import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { APP } from '../config'
import { testIds } from '../testIds'
import { goTo, type Page } from '../usePage'
import NetworkBadge from './NetworkBadge'
import OpenInPhantom from './OpenInPhantom'
import InstallButton from './InstallButton'

const links: { page: Page; label: string; optional?: boolean }[] = [
  { page: 'home', label: 'Home' },
  { page: 'wallet', label: 'Wallet' },
  { page: 'token', label: 'Token' },
  { page: 'send', label: 'Send' },
  { page: 'nft', label: 'NFT' },
  { page: 'swap', label: 'Swap', optional: true },
  { page: 'program', label: 'Program', optional: true },
]

export default function Header({ page }: { page: Page }) {
  return (
    <header>
      <div className="top">
        <h1 data-testid={testIds.appName}>{APP.name}</h1>
        <NetworkBadge />
      </div>
      <div className="top">
        <WalletMultiButton />
        <InstallButton />
        <OpenInPhantom />
      </div>
      <nav>
        {links.map((link) => (
          <a key={link.page} href={link.page === 'home' ? '#/' : '#/' + link.page}
            className={page === link.page ? 'active' : ''} onClick={() => goTo(link.page)}>
            {link.label}
            {link.optional && <small> (optional)</small>}
          </a>
        ))}
      </nav>
    </header>
  )
}
