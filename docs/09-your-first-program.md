# Chapter 9: Your first program (optional, advanced)

Time: about 60 minutes. You need a mentor or the organiser for the SOL at step 4. This chapter stays on **Devnet**.

## What you will learn

- Why a rule that lives only in your website is not a rule.
- What a **program** is: code that runs on the blockchain and that nobody can change after you deploy it (unless you keep the upgrade key).
- How a program can make "pay first, then get the NFT" impossible to skip.

## 1. Try to cheat

In your app open **Program** (it is tagged optional). The first card has a button **Mint without paying**.

![The Program page before your program is set](images/17-program-not-set.png)

Tap it. It works: you get an NFT and no tokens leave your wallet. The website asked nicely in chapter 7 (it burns your tokens and mints in one transaction), but nothing on the blockchain forces anyone to do both. Someone who writes their own code can do only the second half.

Open the new NFT in the gallery. It has no badge. After step 6 your gallery shows a badge **made by my program** only on NFTs the program made.

## 2. What the program does

The file `program/nft_shop.rs` is the whole program. In one instruction, `mint_nft`, it:

1. checks that the payer has enough of **your token**,
2. burns `PRICE` of them from the payer,
3. only then signs as the **shop**, a special address that only this program can sign for (a PDA, "program derived address"),
4. mints the NFT with the shop as its creator and marks that creator as **verified**.

Token Metadata, the program that stores NFT names, accepts "verified" for a creator only when that creator signs. Only your program can sign for the shop, and it signs only after the burn. So every NFT that lists the shop as a verified creator was paid for. The name, symbol and picture address are written by the program from constants, so the caller cannot choose them.

## 3. Open Solana Playground

1. Open https://beta.solpg.io.
2. Click **Create a new project**. Name it `nft_shop`, pick **Anchor (Rust)**, click **Create**.
3. Click the file `src/lib.rs`. Select everything (Ctrl+A) and delete it.
4. Open `program/nft_shop.rs` from your repository on GitHub, copy all of it, and paste it into `lib.rs`.
5. Near the top, replace the five lines `MY_TOKEN_MINT`, `PRICE`, `NFT_URI`, `NFT_NAME` and `NFT_SYMBOL` with the five lines shown on the **Program** page of your app. Keep the semicolons.

The Program page shows the lines for the token you made in chapter 5. Make sure you pasted your token into `src/config.ts` and pushed (chapter 5), or the page says "create your token first".

## 4. Put SOL in the Playground wallet

Playground has its own wallet that signs for you without asking. The first deployment costs **1.55 devnet SOL**, plus a little for fees. That is more than the faucet gives, so ask for 2 SOL.

1. Click **Not connected** at the bottom left, then **Continue**. The wallet address appears at the bottom of the screen. Copy it.
2. Show that address to the organiser, who sends you the SOL at the organiser station. Do not type `airdrop`: it does not work on the public Devnet server.

![Playground wallet: the address at the bottom, and the airdrop error](images/pg-00-wallet.png)

The red 410 line is expected: Playground tries an airdrop on its own and the public Devnet server refuses it. Ignore it.

## 5. Build and deploy

1. Click **Build**. The last line says `Build successful`. Playground writes your own program address into `declare_id!` by itself.

![Playground after Build](images/pg-build.png)

2. Click **Deploy**. Playground sends about 300 small transactions to the public Devnet server, which often answers "Reached rate-limits, waiting". That is normal. The first deployment took about 10 minutes in our test. Do not close the tab. Wait for `Deployment successful`.
3. Open **Build & Deploy** (the hammer icon on the left). **Program ID** shows your program address, with a copy button. Copy it.

![The Build & Deploy panel with the Program ID](images/pg-panel.png)

## 6. Use it from your app

1. Open `src/config.ts` and put the program address in `MY_PROGRAM_ID`, on the `devnet` line, between the quotes.
2. Commit and push (chapter 3). Wait for the new build code in the footer.
3. Open **Program**. You see your program address, the shop address and your token balance.

![The Program page once the program is set](images/program-page.png)

4. Tap **Mint through my program**. Approve in Phantom. Your tokens are burned and the NFT appears in the gallery with the badge **made by my program**.

You do not need to export anything from Playground. The app ships with a description of the program (an IDL, `src/program/nft_shop.json`) that matches `nft_shop.rs`. Do not rename the instruction or the accounts, or the app will not match your program.

## 7. Try the second cheat

Now **Try to fake the badge** is shown. It mints an NFT that lists the shop as its creator. That works, because anyone can write any address into the creator list. The NFT shows no badge: the shop is listed but **not verified**, and only your program can verify it. This is why the badge reads the **verified creator**.

We also tried to name the shop as the NFT's *update authority* (the address allowed to change the NFT later). Token Metadata refuses that: the log says `Update Authority needs to be signer`. It is the same rule again: you cannot claim an address you cannot sign for.

## If something goes wrong

| What you see | What it means |
|---|---|
| "You don't have enough MYT." | Your balance is below the price. Ask for tokens. |
| "You don't have any MYT yet." | Your wallet has no account for this token. Receive some first. |
| "This NFT shop only takes MYT. Check MY_TOKEN_MINT in the program and in config.ts." | The mint you pasted in Playground is not the mint in `config.ts`. Fix one, redeploy (**Deploy** again is an upgrade, cheaper than the first time). |
| Playground build error | Read the first error line. Most often a missing semicolon or a quote from the pasted lines. |

If you change `NFT_URI`, `NFT_NAME` or `NFT_SYMBOL` later (for example after renaming your repository), change them in Playground and press **Deploy** again.

## On Mainnet

Deploying costs real SOL (1 to 3 SOL). This chapter stays on Devnet.

You are done when your gallery shows an NFT with the badge **made by my program**.
