import { lazy, Suspense } from 'react'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { RPC_URL, getConfigProblem } from './solana/network'
import { testIds } from './testIds'
import { usePage } from './usePage'
import Header from './components/Header'
import Footer from './components/Footer'
import UpdateBar from './components/UpdateBar'
import HomePage from './pages/HomePage'
import WalletPage from './pages/WalletPage'
import TokenPage from './pages/TokenPage'
import SendPage from './pages/SendPage'
import NftPage from './pages/NftPage'
import SwapPage from './pages/SwapPage'

const ProgramPage = lazy(() => import('./pages/ProgramPage'))

export default function App() {
  const page = usePage()
  const problem = getConfigProblem()
  return (
    <ConnectionProvider endpoint={RPC_URL}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <UpdateBar />
          <Header page={page} />
          {problem && <p className="banner error" data-testid={testIds.configError}>{problem}</p>}
          <main>
            {page === 'home' && <HomePage />}
            {page === 'wallet' && <WalletPage />}
            {page === 'token' && <TokenPage />}
            {page === 'send' && <SendPage />}
            {page === 'nft' && <NftPage />}
            {page === 'swap' && <SwapPage />}
            {page === 'program' && (
              <Suspense fallback={<p data-testid={testIds.loading}>Loading...</p>}>
                <ProgramPage />
              </Suspense>
            )}
          </main>
          <Footer />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}
