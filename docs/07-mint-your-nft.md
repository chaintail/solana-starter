# Chapter 7: Mint your NFT, paid with your token

Time: about 20 minutes.

An **NFT** is a token with exactly one copy. Its **metadata** (name, symbol, a link to `nft/nft.json` on your site, which links the picture) lives on chain.

## 1. Prepare

1. Replace `public/nft/art.png` with your square picture.
2. In `src/config.ts` set `MY_NFT`: `name`, `symbol`, `description`, and `price` (how many of your tokens one NFT costs).
3. Commit, push, wait for the new build code.

## 2. Mint

![The NFT page](images/12-nft-page.png)

1. Open the **NFT** page. It shows the picture, the price and how many tokens you have.
2. Click **Mint my NFT** and approve in Phantom.
3. Wait for **Done!**. The NFT appears under **My NFTs**, and in Phantom under Collectibles.

It costs the price in your token plus about 0.019 SOL.

What happened, in one transaction:

1. **Burn**: the price in your token was destroyed. The total supply of your token went down.
2. **Create NFT**: a new mint with one copy, its metadata and a master edition, sent to your wallet.

Both happen or neither does, because they are in one transaction.

## 3. Your friend mints too

![After minting](images/13-nft-success.png)

A friend who got at least the price in your token (and the 0.025 SOL) in chapter 6 can open your site and mint the same NFT.

## The catch

Nothing on chain checks the payment. The website puts the burn in the transaction, but anyone could build the transaction without it and get the NFT for free. Chapter 9 shows that, and fixes it with your own program.

## If something is wrong

- "You need 10 MYT. Ask the token's creator to send you some.": you have fewer tokens than the price.
- "Not enough SOL...": get more devnet SOL (chapter 4).
- The NFT has no picture in Phantom: it was minted on `localhost`. Mint on your `github.io` site.

You are done when your NFT shows under **My NFTs** with its picture.
