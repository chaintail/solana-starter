import { useWallet } from '@solana/wallet-adapter-react'
import { APP } from '../config'
import { getMyNfts } from '../solana/nft'
import { SITE_URL } from '../solana/network'
import { getMyTokenMint } from '../solana/token'
import { chapterDoneId, chapterId } from '../testIds'
import { useAsync } from '../useAsync'

const repo = import.meta.env.VITE_REPO || 'chaintail/solana-starter'
const doc = (file: string) => `https://github.com/${repo}/blob/main/docs/${file}`

export default function HomePage() {
  const { publicKey } = useWallet()
  const address = publicKey?.toBase58()
  const nfts = useAsync(() => (address ? getMyNfts(address) : Promise.resolve([])), [address])

  const deployed = !SITE_URL.includes('localhost') && APP.name !== 'My Solana App'
  const chapters = [
    { title: 'Run locally', link: doc('01-run-locally.md'), done: deployed },
    { title: 'Change name, colours, icon', link: doc('02-make-it-yours.md'), done: deployed },
    { title: 'Deploy and install on your phone', link: doc('03-deploy-to-github-pages.md'), done: deployed },
    { title: 'Connect wallet, see balance', link: '#/wallet', done: !!publicKey },
    { title: 'Create your token', link: '#/token', done: !!getMyTokenMint() },
    { title: 'Send by QR', link: '#/send', done: false },
    { title: 'Mint your NFT with your token', link: '#/nft', done: (nfts.data?.length || 0) > 0 },
    { title: 'Jupiter swap (optional)', link: '#/swap', done: false },
    { title: 'Your first program (optional)', link: '#/program', done: false },
  ]

  return (
    <section>
      <h2>Welcome to {APP.name}</h2>
      <div className="grid">
        {chapters.map((chapter, index) => (
          <a className="card chapter" key={chapter.title} href={chapter.link} data-testid={chapterId(index + 1)}>
            <b>{index + 1}.</b> {chapter.title}
            {chapter.done && <span data-testid={chapterDoneId(index + 1)}> ✓</span>}
          </a>
        ))}
      </div>
    </section>
  )
}
