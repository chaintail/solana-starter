import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import NeedWallet from '../components/NeedWallet'
import NftGallery from '../components/NftGallery'
import { DevnetTokenElsewhere, LocalhostNote, NeedSol, writesBlocked } from '../components/Notices'
import TxStatus from '../components/TxStatus'
import { MY_NFT, MY_TOKEN } from '../config'
import { getMyTokenBalance } from '../solana/balance'
import { mintMyNft } from '../solana/nft'
import { getMyTokenMint } from '../solana/token'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'
import { useTx } from '../useTx'

export default function NftPage() {
  const { publicKey } = useWallet()
  const mint = getMyTokenMint()?.mint
  return (
    <section>
      <h2>My NFT</h2>
      <DevnetTokenElsewhere />
      {!publicKey && <NeedWallet />}
      {publicKey && !mint && (
        <p className="card" data-testid={testIds.needTokenMint}>You need a token first. <a href="#/token">Create it here</a>.</p>
      )}
      {publicKey && mint && <NftShop address={publicKey.toBase58()} mint={mint} />}
    </section>
  )
}

function NftShop({ address, mint }: { address: string; mint: string }) {
  const wallet = useWallet()
  const tx = useTx()
  const [version, setVersion] = useState(0)
  const balance = useAsync(() => getMyTokenBalance(address, mint), [address, mint, version])
  const tooPoor = balance.data !== undefined && Number(balance.data) < MY_NFT.price
  const busy = tx.state.kind === 'waiting' || tx.state.kind === 'sending'

  const mintNft = async () => {
    await tx.run(async (onSigned) => (await mintMyNft(wallet, { tokenMint: mint, onSigned })).signature)
    setVersion(version + 1)
  }

  return (
    <>
      <NeedSol address={address} />
      <LocalhostNote />
      <div className="card">
        <img className="art" data-testid={testIds.nftArt} src={import.meta.env.BASE_URL + 'nft/image.png'} alt={MY_NFT.name} />
        <p>{MY_NFT.name}</p>
        <p>Price: <b data-testid={testIds.nftPrice}>{MY_NFT.price} {MY_TOKEN.symbol}</b></p>
        <p>I have: <b data-testid={testIds.tokenBalance}>{balance.data ?? '...'}</b> {MY_TOKEN.symbol}</p>
        {tooPoor && (
          <p className="warn" data-testid={testIds.needTokens}>
            You need {MY_NFT.price} {MY_TOKEN.symbol}. Ask the token's creator to send you some.
          </p>
        )}
        <button data-testid={testIds.mintNft} disabled={tooPoor || busy || writesBlocked()} onClick={mintNft}>
          Mint my NFT
        </button>
        <TxStatus state={tx.state} />
      </div>
      <NftGallery address={address} version={version} />
    </>
  )
}
