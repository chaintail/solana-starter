import { getMyNfts } from '../solana/nft'
import { testIds } from '../testIds'
import { useAsync } from '../useAsync'

export default function NftGallery({ address, version = 0 }: { address: string; version?: number }) {
  const nfts = useAsync(() => getMyNfts(address), [address, version])
  return (
    <section data-testid={testIds.nftGallery}>
      <h3>My NFTs</h3>
      {nfts.loading && <p data-testid={testIds.loading}>Loading...</p>}
      {nfts.error && <p className="error">Could not load your NFTs.</p>}
      {nfts.data?.length === 0 && <p>You have no NFTs from this app yet.</p>}
      <div className="grid">
        {nfts.data?.map((nft) => (
          <div className="card" key={nft.mint} data-testid={testIds.nftItem}>
            {nft.image && <img src={nft.image} alt={nft.name} />}
            <p>{nft.name}</p>
            {nft.verified && <p className="badge" data-testid={testIds.nftVerified}>made by my program</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
