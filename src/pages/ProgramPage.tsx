import { useState } from 'react'
import NeedWallet from '../components/NeedWallet'
import NftGallery from '../components/NftGallery'
import { NeedSol, writesBlocked } from '../components/Notices'
import TxStatus from '../components/TxStatus'
import { MY_NFT, MY_PROGRAM_ID, MY_TOKEN } from '../config'
import { getMyTokenBalance } from '../solana/balance'
import { getShopAddress, mintNftWithoutPaying } from '../solana/nft'
import { NETWORK, SITE_URL } from '../solana/network'
import { mintNftWithProgram } from '../solana/program'
import { getMyTokenMint } from '../solana/token'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'
import { useTx } from '../useTx'
import { useMyWallet } from '../useMyWallet'

const repo = import.meta.env.VITE_REPO || 'chaintail/solana-starter'

export default function ProgramPage() {
  const wallet = useMyWallet()
  const [version, setVersion] = useState(0)
  const onMinted = () => setVersion((v) => v + 1)
  const programId = MY_PROGRAM_ID[NETWORK]
  const mint = getMyTokenMint()?.mint
  const snippet = [
    `const MY_TOKEN_MINT: Pubkey = pubkey!("${mint || 'create your token first'}");`,
    `const PRICE: u64 = ${MY_NFT.price};`,
    `const NFT_URI: &str = "${SITE_URL}nft/nft.json";`,
    `const NFT_NAME: &str = "${MY_NFT.name}";`,
    `const NFT_SYMBOL: &str = "${MY_NFT.symbol}";`,
  ].join('\n')

  return (
    <section>
      <h2>My first program <small>(optional)</small></h2>
      {!wallet && <NeedWallet />}
      {wallet && <NeedSol address={wallet.address} />}
      {wallet && <Cheats forge={!!programId} onMinted={onMinted} />}
      {!programId ? (
        <div className="card" data-testid={testIds.programNotSet}>
          <p>You have no program yet. Follow the steps in{' '}
            <a href={`https://github.com/${repo}/blob/main/docs/09-your-first-program.md`} target="_blank" rel="noreferrer">docs/09-your-first-program.md</a>,
            then paste these lines into nft_shop.rs:</p>
          <pre data-testid={testIds.programSnippet}>{snippet}</pre>
        </div>
      ) : (
        wallet && mint && <Shop address={wallet.address} mint={mint} programId={programId} onMinted={onMinted} />
      )}
      {wallet && <NftGallery address={wallet.address} version={version} />}
    </section>
  )
}

function Cheats({ forge, onMinted }: { forge: boolean; onMinted: () => void }) {
  const wallet = useMyWallet()!
  const tx = useTx()
  const busy = tx.state.kind === 'waiting' || tx.state.kind === 'sending'
  const [message, setMessage] = useState('')
  const cheat = async (pretendShop: boolean) => {
    setMessage('')
    await tx.run(async (onSigned) => (await mintNftWithoutPaying(wallet.signer, { pretendShop, onSigned })).signature)
    onMinted()
    setMessage(pretendShop
      ? 'Only the program can sign as the shop, so the badge cannot be faked.'
      : 'It worked. The website asked nicely, but nothing on chain checked. That is why we need a program.')
  }
  return (
    <div className="card">
      <h3>Try to cheat</h3>
      <button data-testid={testIds.cheatMint} disabled={busy || writesBlocked()} onClick={() => cheat(false)}>Mint without paying</button>
      {forge && (
        <>
          <h3>Try to fake the badge</h3>
          <button data-testid={testIds.cheatForge} disabled={busy || writesBlocked()} onClick={() => cheat(true)}>Mint and pretend to be the shop</button>
        </>
      )}
      <TxStatus state={tx.state} />
      {tx.state.kind === 'success' && <p>{message}</p>}
    </div>
  )
}

function Shop({ address, mint, programId, onMinted }: { address: string; mint: string; programId: string; onMinted: () => void }) {
  const wallet = useMyWallet()!
  const tx = useTx()
  const busy = tx.state.kind === 'waiting' || tx.state.kind === 'sending'
  const shop = useAsync(() => getShopAddress(), [programId])
  const balance = useAsync(() => getMyTokenBalance(address, mint), [address, mint, tx.state.kind])
  return (
    <div className="card">
      <p>Program: <code data-testid={testIds.programId}>{programId}</code></p>
      <p>Shop: <code>{shop.data ?? '...'}</code></p>
      <p>Price: {MY_NFT.price} {MY_TOKEN.symbol}. I have: {balance.data ?? '...'}</p>
      <button data-testid={testIds.programMint} disabled={busy || writesBlocked()}
        onClick={async () => {
          await tx.run(async (onSigned) => (await mintNftWithProgram(wallet.signer, { onSigned })).signature)
          onMinted()
        }}>
        Mint through my program
      </button>
      <TxStatus state={tx.state} />
    </div>
  )
}
