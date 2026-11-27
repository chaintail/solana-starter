# Chapter 8: Swap SOL and USDC with Jupiter (optional)

Time: about 20 minutes. This chapter uses real money on **Mainnet**, so it is optional. Read the whole page before you touch anything.

## What you will learn

- What a swap is: you give one token and get another at the price of the market.
- That Devnet and Mainnet are two separate networks.
- How your app asks a service (Jupiter) for a price and sends a swap for your wallet to sign.

## 1. Read this warning first

**Your Devnet token and NFTs will not show on Mainnet. They are not gone. Switch back to see them.**

Devnet and Mainnet are separate networks. Your token lives on one network only. A token you made on Devnet has no pool on Mainnet, so Jupiter cannot swap it. This chapter swaps **SOL and USDC**, two tokens that exist on Mainnet.

## 2. See the price without spending anything

![The Swap page showing the live mainnet price](images/16-swap-devnet.png)

Open the **Swap** page in your app while it still runs on Devnet. A yellow banner says swap only works on Mainnet. You can still type `0.01` and tap **Get price**. The price is the live Mainnet price, and no wallet is needed to read it. The **Swap** button stays grey.

![Get price with 0.01 SOL](images/swap-price.png)

The app asks Jupiter's free Swap API (`https://api.jup.ag/swap/v2/order`). It needs no key. Without a key Jupiter allows about 30 requests per minute, so the buttons pause for 2 seconds after each tap.

## 3. Swap for real (a small amount)

For this lesson the app refuses more than **0.1 SOL** or **20 USDC**, so a mistake stays cheap.

1. Use a Phantom wallet you made only for this. Never use the one that holds your savings.
2. Put a little SOL on it (about 0.05 SOL is enough for one swap and the fees).
3. Get a free key at https://dashboard.helius.dev. In Helius, set **Allowed Domains** to both `YOUR-NAME.github.io` and `localhost`. Mainnet needs a key because the public Mainnet server blocks websites.
4. In your repository, open **Settings**, **Secrets and variables**, **Actions**, **Variables**. Add `VITE_NETWORK` = `mainnet-beta` and `VITE_RPC_URL` = `https://mainnet.helius-rpc.com/?api-key=YOUR_KEY`. On your laptop put the same two lines in a `.env` file (see `.env.example`).
5. Push a small change so the site rebuilds. When the build code at the bottom matches, open the site, set Phantom to **Solana Mainnet**, and connect.
6. Open **Swap**, type `0.01`, tap **Get price**, then **Swap**, and approve in Phantom.
7. Tap **View on Solana Explorer**. You see your swap.
8. Flip the direction with **Flip** and swap the USDC back.

Remember: the Helius key ends up in your site's JavaScript, so it is public. That is why you restrict it to your domain in Helius.

When you are done, set `VITE_NETWORK` back to `devnet` to see your token and NFTs again.

## How the swap works in your code

All of it is in `src/solana/swap.ts`:

1. `getSwapQuote` asks `GET /swap/v2/order` with the two token addresses and the amount in the smallest unit (1 SOL is 1,000,000,000 lamports, 1 USDC is 1,000,000). Without your address you get only a price. With your address (`taker`) you also get a ready transaction.
2. `swapTokens` turns that transaction into bytes, asks your wallet to sign it, and sends it to `POST /swap/v2/execute`. Jupiter sends it to the network for you, so this step does not use your RPC.
3. The app asks for a fresh quote with your address right before you sign, because a quote with an address goes stale after about a minute.

`feeBps` is Jupiter's fee in basis points (100 basis points is 1 percent), usually 0 to 10.

## If something goes wrong

| What you see | What it means |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Too many requests to Jupiter. Wait. |
| "Your RPC refused the request." | The Helius key is missing or Allowed Domains does not list your site and `localhost`. |
| An error text from Jupiter in **Details** | Jupiter refused the swap. Read the text. A common reason is too little SOL for the amount plus fees. |
| Swap button grey | You are on Devnet, not connected, or you have not tapped **Get price**. |

You are done when the Explorer link shows a swap that came out of your wallet.
